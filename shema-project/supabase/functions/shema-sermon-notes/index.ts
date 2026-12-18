import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return respond(405, { error: 'Método não permitido.' });
  try {
    const authHeader = req.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) return respond(401, { error: 'Entre na sua conta para processar suas anotações.' });
    const url = Deno.env.get('SUPABASE_URL') || '';
    const key = Deno.env.get('SUPABASE_ANON_KEY') || Deno.env.get('SUPABASE_PUBLISHABLE_KEY') || '';
    if (!url || !key) return respond(503, { error: 'Configuração de autenticação indisponível.' });
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: authHeader } } });
    const { data: userData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !userData.user) return respond(401, { error: 'Sua sessão expirou. Entre novamente.' });

    const body = await req.json().catch(() => ({}));
    const files = Array.isArray(body.files) ? body.files : [];
    if (!files.length || files.length > 6) return respond(400, { error: 'Envie de 1 a 6 arquivos por vez.' });
    let totalBytes = 0;
    const parts: Array<Record<string, unknown>> = [];
    for (const file of files) {
      const mimeType = typeof file?.mimeType === 'string' ? file.mimeType : '';
      const data = typeof file?.data === 'string' ? file.data : '';
      if (!data || !['image/jpeg','image/png','image/webp','application/pdf'].includes(mimeType)) return respond(400, { error: 'Formato não suportado. Use imagens JPG, PNG, WEBP ou PDF.' });
      const bytes = Math.floor(data.length * 0.75);
      totalBytes += bytes;
      if (bytes > 4 * 1024 * 1024) return respond(413, { error: 'Cada arquivo deve ter no máximo 4 MB após a preparação.' });
      parts.push({ inlineData: { mimeType, data } });
    }
    if (totalBytes > 4 * 1024 * 1024) return respond(413, { error: 'O conjunto de arquivos ficou muito grande. Envie menos páginas ou reduza o PDF por vez.' });

    const apiKey = (Deno.env.get('GEMINI_API_KEY') || '').trim();
    if (!apiKey) return respond(503, { error: 'A chave do Gemini não está configurada no servidor.' });
    const instruction = `Leia cuidadosamente este material de preparação de sermão, que pode conter escrita manual, páginas fotografadas, tópicos, setas, abreviações e referências bíblicas. Transcreva fielmente o que for legível, respeitando a ordem dos arquivos. Preserve títulos, tópicos, citações, referências, observações e a sequência lógica. Não complete frases por suposição, não corrija silenciosamente ideias teológicas e não acrescente conteúdo. Marque trechos incertos como [DÚVIDA: possível leitura ...] e partes ilegíveis como [ILEGÍVEL]. Se identificar uma referência bíblica, transcreva-a como aparece, sem presumir que esteja correta. Organize apenas a apresentação da transcrição com títulos e listas, sem transformar ainda em sermão. Ao final, inclua uma seção "PONTOS A CONFIRMAR" com dúvidas de leitura e referências incompletas. Responda em português brasileiro.`;
    // Modelos em ordem de preferência. O gemini-2.5-flash foi desativado pelo Google para novos usuários,
    // então tentamos o modelo configurado e, se ele não existir ou estiver sobrecarregado, os modelos atuais.
    const configured = (Deno.env.get('GEMINI_VISION_MODEL') || '').trim();
    const models = [...new Set([configured, 'gemini-3.8-flash', 'gemini-3.5-flash-lite'].filter(Boolean))];
    const retryable = new Set([400, 404, 408, 429, 500, 502, 503, 504]);
    const requestBody = JSON.stringify({ contents: [{ role: 'user', parts: [...parts, { text: instruction }] }], generationConfig: { temperature: 0.1, maxOutputTokens: 10000 } });
    // Orçamento total abaixo do limite de 150 s da função. Uma leitura de PDF com várias páginas
    // costuma levar perto de 1 minuto, então o primeiro modelo recebe a maior parte do tempo.
    const deadline = Date.now() + 140000;
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    let model = '';
    let payload: any = null;
    let lastStatus = 0;
    for (let m = 0; m < models.length && !payload; m++) {
      const candidate = models[m];
      for (let attempt = 1; attempt <= 2 && !payload; attempt++) {
        const remaining = deadline - Date.now();
        if (remaining < 15000) break;
        const isLastModel = m === models.length - 1;
        const timeout = isLastModel ? remaining - 1000 : Math.min(95000, remaining - 1000);
        let retrySameModel = false;
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate)}:generateContent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: requestBody,
            signal: AbortSignal.timeout(timeout),
          });
          const data = await response.json().catch(() => ({}));
          if (response.ok) { model = candidate; payload = data; break; }
          lastStatus = response.status;
          console.error('Sermon notes transcription failed', { model: candidate, attempt, status: response.status, message: String(data?.error?.message || 'unknown').slice(0, 300) });
          // 400 só é tentado em outro modelo quando o erro fala do modelo; outros 400 são problema do arquivo.
          const modelProblem = /model/i.test(String(data?.error?.message || ''));
          if (!retryable.has(response.status) || (response.status === 400 && !modelProblem)) { m = models.length; break; }
          // Sobrecarga momentânea: vale esperar um pouco e tentar o mesmo modelo mais uma vez.
          retrySameModel = response.status === 503 || response.status === 429;
        } catch (error) {
          lastStatus = error instanceof Error && error.name === 'TimeoutError' ? 504 : 500;
          console.error('Sermon notes transcription request error', { model: candidate, attempt, error: error instanceof Error ? error.message : 'unknown' });
        }
        if (!retrySameModel) break;
        await sleep(3000);
      }
    }
    if (!payload) {
      const overloaded = lastStatus === 503 || lastStatus === 504 || lastStatus === 500;
      const message = lastStatus === 429 ? 'O limite de uso do Gemini foi atingido. Aguarde e tente novamente.'
        : overloaded ? 'O serviço de leitura do Google está sobrecarregado no momento. Tente novamente em alguns minutos.'
        : 'Não foi possível ler os arquivos. Verifique o tamanho e tente novamente.';
      return respond(lastStatus === 429 ? 429 : overloaded ? 503 : 502, { error: message, code: lastStatus === 429 ? 'RATE_LIMITED' : overloaded ? 'OVERLOADED' : 'READ_FAILED', retryable: lastStatus === 429 || overloaded });
    }
    const answer = (payload?.candidates?.[0]?.content?.parts || []).filter((part: any) => typeof part.text === 'string' && !part.thought).map((part: any) => part.text).join('\n').trim();
    if (!answer) return respond(502, { error: 'A IA não conseguiu reconhecer texto neste material. Tente uma foto mais nítida.' });
    return respond(200, { transcription: answer, model });
  } catch (error) {
    console.error('shema-sermon-notes error', error);
    const message = error instanceof Error && error.name === 'TimeoutError' ? 'A leitura demorou demais. Tente enviar menos páginas.' : 'Não foi possível processar suas anotações.';
    return respond(500, { error: message });
  }
});
