import { createClient } from 'npm:@supabase/supabase-js@2';

// Transcrição de voz para o Melquisedeque quando o navegador não tem
// reconhecimento de fala próprio (ex.: app desktop do Shema).
const ALLOWED = /^https:\/\/shema-app-shema-project(-git-[a-z0-9-]+-araujocrtv)?\.vercel\.app$/;
function cors(origin: string | null): Record<string, string> {
  const h: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
  if (origin && (ALLOWED.test(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) h['Access-Control-Allow-Origin'] = origin;
  return h;
}
function respond(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(origin), 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('Origin');
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) });
  if (req.method !== 'POST') return respond(405, { error: 'Método não permitido.' }, origin);
  try {
    const authHeader = req.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) return respond(401, { error: 'Entre na sua conta para falar com o Melquisedeque.' }, origin);
    const url = Deno.env.get('SUPABASE_URL') || '';
    const key = Deno.env.get('SUPABASE_ANON_KEY') || Deno.env.get('SUPABASE_PUBLISHABLE_KEY') || '';
    if (!url || !key) return respond(503, { error: 'Configuração de autenticação indisponível.' }, origin);
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: authHeader } } });
    const { data: userData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !userData.user) return respond(401, { error: 'Sua sessão expirou. Entre novamente.' }, origin);

    const body = await req.json().catch(() => ({}));
    const mimeType = typeof body?.mimeType === 'string' ? body.mimeType : '';
    const data = typeof body?.audio === 'string' ? body.audio : '';
    if (!data || !['audio/wav', 'audio/x-wav', 'audio/webm', 'audio/ogg', 'audio/mpeg'].includes(mimeType)) return respond(400, { error: 'Áudio inválido.' }, origin);
    if (data.length * 0.75 > 3 * 1024 * 1024) return respond(413, { error: 'O áudio ficou longo demais. Fale por até 30 segundos.' }, origin);

    const apiKey = (Deno.env.get('GEMINI_API_KEY') || '').trim();
    if (!apiKey) return respond(503, { error: 'A chave do Gemini não está configurada no servidor.' }, origin);
    const configured = (Deno.env.get('GEMINI_TRANSCRIBE_MODEL') || '').trim();
    const models = [...new Set([configured, 'gemini-3.5-flash-lite', 'gemini-3.8-flash', (Deno.env.get('GEMINI_VISION_MODEL') || '').trim(), 'gemini-2.5-flash'].filter(Boolean))];
    const instruction = 'Transcreva exatamente o que a pessoa disse neste áudio, em português do Brasil. Escreva nomes de livros bíblicos com acentos corretos (ex.: Gênesis, Êxodo, João) e números como algarismos. Responda somente com o texto falado, sem aspas, comentários ou pontuação extra. Nunca invente palavras: se o áudio tiver apenas silêncio, ruído, música, tom ou fala incompreensível, responda exatamente: [SILENCIO]';
    let lastStatus = 0, lastMessage = '';
    for (const model of models) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ inlineData: { mimeType, data } }, { text: instruction }] }], generationConfig: { temperature: 0, maxOutputTokens: 400 } }),
        signal: AbortSignal.timeout(20000),
      }).catch((e) => { lastMessage = e instanceof Error ? e.message : 'network'; return null; });
      if (!response) continue;
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        lastStatus = response.status; lastMessage = payload?.error?.message || '';
        console.warn('Transcription model failed', { model, status: response.status, message: String(lastMessage).slice(0, 200) });
        if ([404, 429, 500, 503].includes(response.status)) continue;
        break;
      }
      let text = (payload?.candidates?.[0]?.content?.parts || []).filter((p: any) => typeof p.text === 'string').map((p: any) => p.text).join(' ').trim();
      if (/^\[?SIL[EÊ]NCIO\]?$/i.test(text)) text = '';
      return respond(200, { text, model }, origin);
    }
    console.error('All transcription models failed', { lastStatus, lastMessage: String(lastMessage).slice(0, 200) });
    return respond(lastStatus === 429 ? 429 : 502, { error: lastStatus === 429 ? 'Limite de uso do Gemini atingido. Tente em instantes.' : 'Não consegui entender o áudio agora. Tente de novo.' }, origin);
  } catch (error) {
    console.error('Transcription error', error instanceof Error ? error.message : 'unknown');
    return respond(500, { error: 'Erro inesperado ao transcrever.' }, origin);
  }
});
