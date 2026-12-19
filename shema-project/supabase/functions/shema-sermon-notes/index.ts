import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

// ---------------------------------------------------------------------------
// Chamada ao Gemini com troca de modelo, nova tentativa e prazo total.
// ---------------------------------------------------------------------------
type GeminiResult = { payload: any; model: string } | { failedStatus: number };

async function callGemini(apiKey: string, requestBody: string, label: string): Promise<GeminiResult> {
  // O gemini-2.5-flash foi desativado pelo Google para novos usuários: tentamos o modelo
  // configurado e, se ele não existir ou estiver sobrecarregado, os modelos atuais.
  const configured = (Deno.env.get('GEMINI_VISION_MODEL') || '').trim();
  const models = [...new Set([configured, 'gemini-3.8-flash', 'gemini-3.5-flash-lite'].filter(Boolean))];
  const retryable = new Set([400, 404, 408, 429, 500, 502, 503, 504]);
  // Orçamento total abaixo do limite de 150 s da função.
  const deadline = Date.now() + 140000;
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  let lastStatus = 0;
  for (let m = 0; m < models.length; m++) {
    const candidate = models[m];
    for (let attempt = 1; attempt <= 2; attempt++) {
      const remaining = deadline - Date.now();
      if (remaining < 15000) return { failedStatus: lastStatus || 504 };
      const isLastModel = m === models.length - 1;
      const timeout = isLastModel ? remaining - 1000 : Math.min(100000, remaining - 1000);
      let retrySameModel = false;
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(candidate)}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: requestBody,
          signal: AbortSignal.timeout(timeout),
        });
        const data = await response.json().catch(() => ({}));
        if (response.ok) return { payload: data, model: candidate };
        lastStatus = response.status;
        console.error(label + ' failed', { model: candidate, attempt, status: response.status, message: String(data?.error?.message || 'unknown').slice(0, 300) });
        // 400 só é tentado em outro modelo quando o erro fala do modelo; outros 400 são problema da entrada.
        const modelProblem = /model/i.test(String(data?.error?.message || ''));
        if (!retryable.has(response.status) || (response.status === 400 && !modelProblem)) return { failedStatus: response.status };
        retrySameModel = response.status === 503 || response.status === 429;
      } catch (error) {
        lastStatus = error instanceof Error && error.name === 'TimeoutError' ? 504 : 500;
        console.error(label + ' request error', { model: candidate, attempt, error: error instanceof Error ? error.message : 'unknown' });
      }
      if (!retrySameModel) break;
      await sleep(3000);
    }
  }
  return { failedStatus: lastStatus || 500 };
}

function failure(status: number, readFailedMessage: string) {
  const overloaded = status === 503 || status === 504 || status === 500;
  const message = status === 429 ? 'O limite de uso do Gemini foi atingido. Aguarde e tente novamente.'
    : overloaded ? 'O serviço de leitura do Google está sobrecarregado no momento. Tente novamente em alguns minutos.'
    : readFailedMessage;
  return respond(status === 429 ? 429 : overloaded ? 503 : 502, {
    error: message,
    code: status === 429 ? 'RATE_LIMITED' : overloaded ? 'OVERLOADED' : 'READ_FAILED',
    retryable: status === 429 || overloaded,
  });
}

function answerText(payload: any) {
  return (payload?.candidates?.[0]?.content?.parts || [])
    .filter((part: any) => typeof part.text === 'string' && !part.thought)
    .map((part: any) => part.text).join('\n').trim();
}

// ---------------------------------------------------------------------------
// Estruturar: transforma a transcrição inteira no sermão do Shema.
// ---------------------------------------------------------------------------
const MODE_RULES: Record<string, string> = {
  organize: `MODO: ORGANIZAR SEM ACRESCENTAR.
- Use as palavras do próprio pregador. Copie frases e parágrafos como estão; corrija apenas erros evidentes de transcrição.
- NÃO RESUMA. Todo o conteúdo da transcrição precisa aparecer em algum campo — nada pode ficar de fora.
- Não acrescente explicações, ilustrações, aplicações ou referências que não estejam no material. Campo sem conteúdo fica vazio ("").`,
  develop: `MODO: ORGANIZAR E DESENVOLVER.
- Preserve integralmente as ideias, frases fortes e ênfases do pregador; nada do material original pode ser perdido.
- Complete lacunas com explicações e aplicações pastorais que decorram do texto bíblico, sinalizando cada acréscimo com "[Sugestão]" no início do trecho.`,
  expository: `MODO: TRANSFORMAR EM SERMÃO EXPOSITIVO.
- Use o material como ponto de partida. Derive as divisões da progressão real da perícope, respeitando gênero, contexto histórico-literário e intenção autoral.
- Preserve as ideias do pregador compatíveis com o texto; sinalize acréscimos com "[Sugestão]" e tensões em reviewNotes.
- Não invente referências, dados históricos, palavras no original ou citações.`,
};

const SERMON_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING', description: 'Título do sermão. Use o título do material quando houver.' },
    reference: { type: 'STRING', description: 'Texto bíblico base, ex.: "Deuteronômio 4:1-14".' },
    theme: { type: 'STRING', description: 'Tema ou subtítulo em uma frase.' },
    proposition: { type: 'STRING', description: 'Tese ou proposição central.' },
    objective: { type: 'STRING', description: 'Objetivo do sermão.' },
    introduction: { type: 'STRING', description: 'Introdução completa, em parágrafos separados por linha em branco.' },
    points: {
      type: 'ARRAY',
      description: 'Divisões principais, na ordem do material. Subpontos ficam dentro da explicação da divisão.',
      items: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING', description: 'Título da divisão, sem o número.' },
          verse: { type: 'STRING', description: 'Versículo de apoio: o texto citado seguido da referência entre parênteses, quando houver.' },
          explanation: { type: 'STRING', description: 'Toda a explicação da divisão, incluindo subpontos, em parágrafos completos.' },
          illustration: { type: 'STRING', description: 'Ilustração, história ou exemplo da divisão.' },
          application: { type: 'STRING', description: 'Aplicações; uma por linha.' },
        },
        required: ['title', 'verse', 'explanation', 'illustration', 'application'],
      },
    },
    development: { type: 'STRING', description: 'Conteúdo que não pertence a nenhuma divisão (transições, observações gerais).' },
    conclusion: { type: 'STRING', description: 'Conclusão completa.' },
    appeal: { type: 'STRING', description: 'Apelo final, oração ou chamado à decisão.' },
    manuscript: { type: 'STRING', description: 'Deixe vazio, a não ser que o material seja um manuscrito corrido sem estrutura.' },
    keywords: { type: 'ARRAY', items: { type: 'STRING' }, description: 'De 2 a 5 palavras-chave do sermão.' },
    coverScene: { type: 'STRING', description: 'Descrição visual, em inglês, de uma cena bíblica cinematográfica que represente o sermão: personagens, lugar, momento do texto, luz. Sem texto escrito na cena.' },
    reviewNotes: { type: 'STRING', description: 'Dúvidas de leitura, referências a confirmar e o que foi acrescentado pela IA.' },
  },
  required: ['title', 'reference', 'theme', 'proposition', 'objective', 'introduction', 'points', 'development', 'conclusion', 'appeal', 'manuscript', 'keywords', 'coverScene', 'reviewNotes'],
};

async function structureSermon(apiKey: string, body: any) {
  const transcript = typeof body.transcript === 'string' ? body.transcript.trim() : '';
  if (!transcript) return respond(400, { error: 'A transcrição está vazia.' });
  if (transcript.length > 80000) return respond(413, { error: 'O material passou de 80 mil caracteres. Divida o sermão em partes.' });
  const transform = MODE_RULES[body.transform] ? body.transform : 'organize';
  const sermonType = String(body.sermonType || '').slice(0, 60);
  const reference = String(body.reference || '').slice(0, 120);

  const instruction = `Você é um assistente de homilética que monta sermões a partir do material do pregador.

${MODE_RULES[transform]}

COMO IDENTIFICAR A ESTRUTURA
- Títulos e numerações ("1.", "I.", "Primeiro", "Ponto 1", "Divisão") marcam as divisões principais. Siga a ordem do material e não junte nem divida divisões por conta própria.
- Rótulos como "Introdução", "Tese", "Proposição", "Objetivo", "Ilustração", "Aplicação", "Conclusão" e "Apelo" indicam o campo de destino.
- Dentro de cada divisão: o texto bíblico citado vai em "verse"; a exposição e os subpontos vão em "explanation"; histórias e exemplos em "illustration"; respostas práticas em "application" (uma por linha).
- Cabeçalhos e rodapés repetidos de página (nome do sermão, número da página) não são conteúdo.
- Escreva parágrafos separados por uma linha em branco. Use **negrito** só onde o material destaca.
- "coverScene": imagine o momento bíblico central do texto como uma cena de filme épico (quem está nela, onde, o que acontece, a luz).

Tipo de mensagem: ${sermonType || 'não informado'}.
Referência informada pelo pregador: ${reference || 'não informada; use a do material, se houver'}.

MATERIAL DO PREGADOR:
"""
${transcript}
"""`;

  const requestBody = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: instruction }] }],
    generationConfig: {
      temperature: transform === 'organize' ? 0.1 : 0.4,
      maxOutputTokens: 32000,
      responseMimeType: 'application/json',
      responseSchema: SERMON_SCHEMA,
    },
  });
  const result = await callGemini(apiKey, requestBody, 'Sermon structuring');
  if ('failedStatus' in result) return failure(result.failedStatus, 'Não foi possível organizar o material agora. Tente novamente.');
  const text = answerText(result.payload);
  let sermon: any = null;
  try { sermon = JSON.parse(text); } catch {
    const match = text.match(/\{[\s\S]*\}/);
    try { sermon = match ? JSON.parse(match[0]) : null; } catch { sermon = null; }
  }
  if (!sermon || typeof sermon !== 'object') {
    const finish = result.payload?.candidates?.[0]?.finishReason;
    console.error('Sermon structuring returned invalid JSON', { finish, length: text.length });
    return respond(502, { error: finish === 'MAX_TOKENS' ? 'O sermão é longo demais para organizar de uma vez. Divida o material em duas partes.' : 'A IA devolveu uma estrutura inválida. Tente novamente.', code: 'BAD_STRUCTURE' });
  }
  if (!Array.isArray(sermon.points)) sermon.points = [];
  return respond(200, { sermon, model: result.model });
}

// ---------------------------------------------------------------------------
// Capa: sugere buscas de pinturas clássicas (domínio público) que retratem a passagem.
// ---------------------------------------------------------------------------
const COVER_SCHEMA = {
  type: 'OBJECT',
  properties: {
    queries: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'De 4 a 6 buscas em inglês para Wikimedia Commons, da mais específica para a mais ampla.',
    },
  },
  required: ['queries'],
};

async function coverQueries(apiKey: string, body: any) {
  const clip = (v: unknown, n: number) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);
  const title = clip(body.title, 160), reference = clip(body.reference, 80), theme = clip(body.theme, 300), scene = clip(body.scene, 400);
  if (!title && !reference) return respond(400, { error: 'Informe o título ou a passagem do sermão.' });
  const instruction = `Sugira buscas para encontrar, na Wikimedia Commons, uma pintura clássica famosa (domínio público, anterior a 1920) que retrate a cena bíblica central deste sermão.

Sermão: "${title}"
Passagem: ${reference || 'não informada'}
Tema: ${theme || 'não informado'}
${scene ? 'Cena sugerida: ' + scene : ''}

Regras para as buscas (em inglês, 2 a 5 palavras cada, terminando com a palavra "painting"):
1. Comece pelo nome tradicional da cena como aparece em títulos de pinturas (ex.: "Raising of Lazarus painting", "Moses Mount Nebo painting", "Crossing of the Red Sea painting", "Jacob's Ladder painting").
2. Depois, nomes de obras ou pintores famosos dessa cena, se houver (ex.: "Rembrandt Return of the Prodigal Son painting").
3. Termine com buscas mais amplas pelo personagem principal (ex.: "Moses painting") e pelo cenário (ex.: "Sea of Galilee painting").
Não invente obras inexistentes.`;
  const requestBody = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: instruction }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 1200, responseMimeType: 'application/json', responseSchema: COVER_SCHEMA },
  });
  const result = await callGemini(apiKey, requestBody, 'Cover queries');
  if ('failedStatus' in result) return failure(result.failedStatus, 'Não foi possível sugerir a capa agora.');
  let queries: string[] = [];
  try { queries = JSON.parse(answerText(result.payload)).queries || []; } catch { queries = []; }
  queries = queries.map((q) => clip(q, 80)).filter(Boolean).slice(0, 6);
  if (!queries.length) return respond(502, { error: 'A IA não sugeriu nenhuma obra.', code: 'NO_QUERIES' });
  return respond(200, { queries, model: result.model });
}

// ---------------------------------------------------------------------------
// Transcrever: lê fotos e PDFs e devolve o texto para revisão.
// ---------------------------------------------------------------------------
async function transcribe(apiKey: string, body: any) {
  const files = Array.isArray(body.files) ? body.files : [];
  if (!files.length || files.length > 6) return respond(400, { error: 'Envie de 1 a 6 arquivos por vez.' });
  let totalBytes = 0;
  const parts: Array<Record<string, unknown>> = [];
  for (const file of files) {
    const mimeType = typeof file?.mimeType === 'string' ? file.mimeType : '';
    const data = typeof file?.data === 'string' ? file.data : '';
    if (!data || !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(mimeType)) return respond(400, { error: 'Formato não suportado. Use imagens JPG, PNG, WEBP ou PDF.' });
    const bytes = Math.floor(data.length * 0.75);
    totalBytes += bytes;
    if (bytes > 4 * 1024 * 1024) return respond(413, { error: 'Cada arquivo deve ter no máximo 4 MB após a preparação.' });
    parts.push({ inlineData: { mimeType, data } });
  }
  if (totalBytes > 4 * 1024 * 1024) return respond(413, { error: 'O conjunto de arquivos ficou muito grande. Envie menos páginas ou reduza o PDF por vez.' });

  const instruction = `Leia cuidadosamente este material de preparação de sermão, que pode conter escrita manual, páginas fotografadas, documentos digitados, tópicos, setas, abreviações e referências bíblicas. Transcreva fielmente TODO o texto legível, do começo ao fim, respeitando a ordem dos arquivos e das páginas — não resuma e não pule trechos. Preserve títulos, numeração das divisões, rótulos (Introdução, Tese, Ilustração, Aplicação, Conclusão...), citações bíblicas, referências e observações. Ignore cabeçalhos e rodapés repetidos de página. Não complete frases por suposição, não corrija silenciosamente ideias teológicas e não acrescente conteúdo. Marque trechos incertos como [DÚVIDA: possível leitura ...] e partes ilegíveis como [ILEGÍVEL]. Organize apenas a apresentação com títulos Markdown (#, ##) e listas, sem transformar ainda em sermão. Ao final, inclua uma seção "PONTOS A CONFIRMAR" com dúvidas de leitura e referências incompletas (omita a seção se não houver nenhuma). Responda em português brasileiro.`;
  const requestBody = JSON.stringify({ contents: [{ role: 'user', parts: [...parts, { text: instruction }] }], generationConfig: { temperature: 0.1, maxOutputTokens: 32000 } });
  const result = await callGemini(apiKey, requestBody, 'Sermon notes transcription');
  if ('failedStatus' in result) return failure(result.failedStatus, 'Não foi possível ler os arquivos. Verifique o tamanho e tente novamente.');
  const answer = answerText(result.payload);
  if (!answer) return respond(502, { error: 'A IA não conseguiu reconhecer texto neste material. Tente uma foto mais nítida.' });
  return respond(200, { transcription: answer, model: result.model });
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
    const apiKey = (Deno.env.get('GEMINI_API_KEY') || '').trim();
    if (!apiKey) return respond(503, { error: 'A chave do Gemini não está configurada no servidor.' });
    if (body?.mode === 'structure') return await structureSermon(apiKey, body);
    if (body?.mode === 'coverQuery') return await coverQueries(apiKey, body);
    return await transcribe(apiKey, body);
  } catch (error) {
    console.error('shema-sermon-notes error', error);
    const message = error instanceof Error && error.name === 'TimeoutError' ? 'A leitura demorou demais. Tente enviar menos páginas.' : 'Não foi possível processar suas anotações.';
    return respond(500, { error: message });
  }
});
