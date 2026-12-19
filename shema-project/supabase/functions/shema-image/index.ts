import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

// Formatos aceitos. 16:9 é usado nas capas cinematográficas dos sermões.
const ASPECT_RATIOS = new Set(['1:1', '4:5', '3:4', '4:3', '16:9', '9:16']);

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return jsonResponse(405, { error: 'Método não permitido.' });

  try {
    const authHeader = req.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) return jsonResponse(401, { error: 'Entre na sua conta para gerar ilustrações.' });

    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY') || Deno.env.get('SUPABASE_PUBLISHABLE_KEY') || '';
    if (!supabaseUrl || !supabaseKey) return jsonResponse(503, { error: 'Configuração de autenticação indisponível.' });

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) return jsonResponse(401, { error: 'Sua sessão expirou. Entre novamente.' });

    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { return jsonResponse(400, { error: 'Solicitação inválida.' }); }
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const aspectRatio = typeof body.aspectRatio === 'string' && ASPECT_RATIOS.has(body.aspectRatio) ? body.aspectRatio : '4:5';
    if (!prompt || prompt.length > 1400) return jsonResponse(400, { error: 'A descrição visual precisa ter entre 1 e 1.400 caracteres.' });

    const apiKey = (Deno.env.get('GEMINI_API_KEY') || '').trim();
    if (!apiKey) return jsonResponse(503, { error: 'A chave do Gemini não está configurada no servidor.' });

    const model = (Deno.env.get('GEMINI_IMAGE_MODEL') || 'gemini-3.1-flash-image').trim();
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt + '\n\nCrie somente a ilustração, sem texto, letras, números, tipografia, logotipos ou marcas d’água.' }] }],
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
          imageConfig: { aspectRatio },
        },
      }),
      signal: AbortSignal.timeout(90000),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Gemini image generation failed', response.status, payload?.error?.message || 'unknown');
      const providerMessage = String(payload?.error?.message || '');
      const zeroFreeTierQuota = /limit:\s*0/i.test(providerMessage) && /free.?tier/i.test(providerMessage);
      if (response.status === 429) {
        return jsonResponse(429, {
          code: zeroFreeTierQuota ? 'IMAGE_BILLING_REQUIRED' : 'IMAGE_QUOTA_EXCEEDED',
          error: zeroFreeTierQuota
            ? 'O Google Gemini está retornando cota gratuita igual a zero para geração de imagens neste projeto. Habilite o faturamento ou créditos no projeto da chave GEMINI_API_KEY e confirme que a chave pertence a esse projeto no Google AI Studio.'
            : 'A cota de geração de imagens do Gemini foi atingida temporariamente. Verifique os limites do projeto no Google AI Studio antes de tentar novamente.',
        });
      }
      if (response.status === 503 || response.status === 500) {
        return jsonResponse(503, { code: 'IMAGE_OVERLOADED', retryable: true, error: 'O gerador de imagens do Google está ocupado. Tente novamente em instantes.' });
      }
      const message = response.status === 400 || response.status === 404
        ? 'O modelo de imagem não está disponível para esta chave ou solicitação. Confira o modelo configurado no servidor.'
        : 'O Gemini não conseguiu gerar esta ilustração. Tente novamente.';
      return jsonResponse(502, { code: 'IMAGE_PROVIDER_ERROR', error: message });
    }

    const parts = payload?.candidates?.[0]?.content?.parts || [];
    const imagePart = parts.find((part: any) => part?.inlineData?.data);
    if (!imagePart) return jsonResponse(502, { error: 'O Gemini não retornou uma imagem nesta tentativa.' });

    return jsonResponse(200, {
      imageData: imagePart.inlineData.data,
      mimeType: imagePart.inlineData.mimeType || 'image/png',
      model,
    });
  } catch (error) {
    console.error('shema-image error', error);
    const message = error instanceof Error && error.name === 'TimeoutError'
      ? 'A geração da ilustração demorou demais. Tente novamente.'
      : 'Não foi possível concluir a geração da ilustração.';
    return jsonResponse(500, { error: message });
  }
});
