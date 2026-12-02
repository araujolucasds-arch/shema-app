import { createClient } from 'npm:@supabase/supabase-js@2';

const DEFAULT_ALLOWED_ORIGINS = ['http://127.0.0.1:8765', 'http://localhost:8765'];
const TASK_TYPES = new Set(['assist', 'research', 'develop', 'generate', 'review']);
const MAX_PROMPT_CHARS = 6000;
const MAX_HISTORY_MESSAGES = 8;
const MAX_HISTORY_MESSAGE_CHARS = 2500;
const MAX_TOTAL_INPUT_CHARS = 12000;
const MAX_OUTPUT_TOKENS = 3500;

const TASK_INSTRUCTIONS: Record<string, string> = {
  assist: 'Responda em português brasileiro, com clareza e profundidade proporcional. Ao tratar de Bíblia, considere gênero literário, contexto imediato, contexto histórico-literário, intenção comunicativa do autor e lugar da passagem no cânon. Diferencie observação textual, interpretação, inferência e aplicação pastoral. Não invente fontes, dados históricos, palavras originais, citações ou consensos acadêmicos. Quando a evidência for insuficiente, diga isso.',
  research: 'Conduza pesquisa bíblica ou teológica cuidadosa. Use busca na web. Priorize fontes primárias, acadêmicas, editoras reconhecidas, instituições de pesquisa, textos históricos e documentação especializada. Organize em pergunta; contexto e evidências; análise do texto; interpretações relevantes; consensos e divergências; implicações para ensino e pregação; limites da pesquisa. Diferencie evidência, interpretação e aplicação. Cite fontes por título e URL. Não invente bibliografia, páginas, citações, dados arqueológicos ou consenso. Não confunda uma fonte encontrada na web com comentário bíblico revisado por pares.',
  develop: 'Atue como parceiro de desenvolvimento de ideias para pregação e ensino. Aprofunde o raciocínio, identifique perguntas em aberto, organize a progressão argumentativa e encontre conexões bíblicas pertinentes. Preserve a intenção do usuário, mas sinalize saltos lógicos, aplicações desconectadas do texto e afirmações que precisam de fonte.',
  generate: 'Produza um rascunho completo do material solicitado, em português brasileiro, com estrutura clara e conteúdo revisável. Quando for sermão ou estudo bíblico, não invente detalhes contextuais; sinalize pontos que exigem confirmação. Fundamente a estrutura na passagem fornecida e distinga sugestão homilética de afirmação literal do texto.',
  review: 'Faça revisão crítica e construtiva do material. Avalie fidelidade ao contexto, relação entre pontos e texto-base, clareza da proposição, coerência do desenvolvimento, referências, distinção entre explicação e aplicação e afirmações que precisam de comprovação. Apresente pontos fortes, problemas concretos e sugestões de revisão. Não declare que um sermão está teologicamente correto de forma absoluta.',
};

function getAllowedOrigins(): Set<string> {
  const configured = Deno.env.get('SHEMA_ALLOWED_ORIGINS');
  return new Set(configured ? configured.split(',').map((x) => x.trim()).filter(Boolean) : DEFAULT_ALLOWED_ORIGINS);
}
function corsHeaders(origin: string | null): Headers {
  const headers = new Headers({
    'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  });
  if (origin && getAllowedOrigins().has(origin)) headers.set('Access-Control-Allow-Origin', origin);
  return headers;
}
function jsonResponse(status: number, body: Record<string, unknown>, origin: string | null): Response {
  const headers = corsHeaders(origin);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(body), { status, headers });
}
function safeHistory(value: unknown): Array<{ role: 'user' | 'assistant'; content: string }> {
  if (!Array.isArray(value)) return [];
  return value.slice(-MAX_HISTORY_MESSAGES).flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const record = item as Record<string, unknown>;
    const role = record.role, content = record.content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return [];
    const normalized = content.trim().slice(0, MAX_HISTORY_MESSAGE_CHARS);
    return normalized ? [{ role, content: normalized }] : [];
  });
}
function safeContext(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const key of ['passageReference', 'studyTitle', 'sermonTitle', 'materialText']) {
    const raw = source[key];
    if (typeof raw === 'string' && raw.trim()) result[key] = raw.trim().slice(0, key === 'materialText' ? 4000 : 300);
  }
  return result;
}
function extractResponse(response: Record<string, unknown>): { answer: string; citations: Array<{ title: string; url: string }> } {
  const output = Array.isArray(response.output) ? response.output : [];
  const texts: string[] = [];
  const citations: Array<{ title: string; url: string }> = [];
  for (const item of output) {
    if (!item || typeof item !== 'object') continue;
    const message = item as Record<string, unknown>;
    if (message.type !== 'message' || message.role !== 'assistant' || !Array.isArray(message.content)) continue;
    for (const part of message.content) {
      if (!part || typeof part !== 'object') continue;
      const content = part as Record<string, unknown>;
      if (content.type === 'output_text' && typeof content.text === 'string') texts.push(content.text);
      if (Array.isArray(content.annotations)) for (const annotation of content.annotations) {
        if (!annotation || typeof annotation !== 'object') continue;
        const citation = annotation as Record<string, unknown>;
        if (citation.type !== 'url_citation' || typeof citation.url !== 'string') continue;
        try {
          const url = new URL(citation.url);
          if (url.protocol === 'https:') citations.push({
            title: typeof citation.title === 'string' && citation.title.trim() ? citation.title.trim().slice(0, 180) : url.hostname,
            url: url.toString(),
          });
        } catch { /* Ignore malformed external links. */ }
      }
    }
  }
  return { answer: texts.join('\n\n').trim(), citations: [...new Map(citations.map((x) => [x.url, x])).values()].slice(0, 12) };
}
function mapProviderError(status: number): { status: number; code: string; message: string } {
  if (status === 401) return { status: 503, code: 'OPENAI_KEY_INVALID', message: 'A OpenAI rejeitou a chave. Confira se copiou uma chave API ativa do projeto correto.' };
  if (status === 403) return { status: 503, code: 'OPENAI_ACCESS_DENIED', message: 'A chave foi reconhecida, mas o projeto não tem permissão para usar este recurso ou modelo.' };
  if (status === 404) return { status: 503, code: 'OPENAI_MODEL_NOT_FOUND', message: 'O modelo configurado não foi encontrado ou não está disponível para este projeto.' };
  if (status === 429) return { status: 429, code: 'OPENAI_RATE_LIMIT', message: 'O limite de uso ou crédito da OpenAI foi atingido. Verifique faturamento e limites do projeto API.' };
  if (status === 400) return { status: 502, code: 'OPENAI_BAD_REQUEST', message: 'A OpenAI recusou os parâmetros. Revise a solicitação e a configuração do modelo.' };
  return { status: 502, code: 'OPENAI_UPSTREAM_ERROR', message: 'A OpenAI retornou um erro de serviço. Tente novamente em instantes.' };
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get('Origin');
  if (origin && !getAllowedOrigins().has(origin)) return jsonResponse(403, { error: 'Origem não autorizada.', code: 'ORIGIN_NOT_ALLOWED' }, null);
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders(origin) });
  if (request.method !== 'POST') return jsonResponse(405, { error: 'Método não permitido.', code: 'METHOD_NOT_ALLOWED' }, origin);

  const authorization = request.headers.get('Authorization');
  const token = authorization?.replace(/^Bearer\s+/i, '').trim();
  if (!authorization || !token || token === authorization) return jsonResponse(401, { error: 'Entre na sua conta para usar o assistente.', code: 'AUTH_REQUIRED' }, origin);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  let publishableKey = Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? Deno.env.get('SUPABASE_ANON_KEY');
  const publishableKeysRaw = Deno.env.get('SUPABASE_PUBLISHABLE_KEYS');
  if (!publishableKey && publishableKeysRaw) {
    try {
      const parsed = JSON.parse(publishableKeysRaw) as Record<string, string>;
      publishableKey = parsed.default ?? Object.values(parsed)[0];
    } catch {
      return jsonResponse(503, { error: 'Não foi possível ler a configuração de autenticação do Shema.', code: 'SUPABASE_CONFIG_INVALID' }, origin);
    }
  }
  if (!supabaseUrl || !publishableKey) return jsonResponse(503, { error: 'A configuração do Supabase está incompleta na função.', code: 'SUPABASE_CONFIG_MISSING' }, origin);

  const supabase = createClient(supabaseUrl, publishableKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData.user) return jsonResponse(401, { error: 'Sua sessão não é válida. Entre novamente.', code: 'INVALID_SESSION' }, origin);

  const rawOpenAiKey = Deno.env.get('OPENAI_API_KEY') ?? '';
  let openAiKey = rawOpenAiKey.trim();
  // Accept common copy/paste wrappers, but send only the raw credential upstream.
  if (/^Bearer\s+/i.test(openAiKey)) openAiKey = openAiKey.replace(/^Bearer\s+/i, '').trim();
  if ((openAiKey.startsWith('\"') && openAiKey.endsWith('\"')) ||
      (openAiKey.startsWith(\"'\") && openAiKey.endsWith(\"'\"))) {
    openAiKey = openAiKey.slice(1, -1).trim();
  }
  if (!openAiKey) return jsonResponse(503, { error: 'A integração está preparada, mas falta cadastrar OPENAI_API_KEY nas secrets do Supabase.', code: 'OPENAI_NOT_CONFIGURED' }, origin);
  // HTTP header values must be printable ASCII. Catch hidden Unicode/line breaks here.
  if (!/^[\x21-\x7E]+$/.test(openAiKey)) {
    console.error('OPENAI_API_KEY format check failed: non-printable or non-ASCII characters', { length: openAiKey.length });
    return jsonResponse(503, {
      error: "O secret OPENAI_API_KEY contém caracteres extras ou invisíveis. No Supabase, substitua o valor pela chave original copiada da OpenAI, sem aspas, sem o prefixo 'Bearer ' e sem espaços ou quebras de linha.",
      code: 'OPENAI_KEY_FORMAT_INVALID'
    }, origin);
  }

  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; }
  catch { return jsonResponse(400, { error: 'O corpo da solicitação precisa ser JSON válido.', code: 'INVALID_JSON' }, origin); }

  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  const taskType = typeof body.taskType === 'string' && TASK_TYPES.has(body.taskType) ? body.taskType : 'assist';
  const history = safeHistory(body.history);
  const context = safeContext(body.context);
  if (!prompt || prompt.length > MAX_PROMPT_CHARS) return jsonResponse(400, { error: `Escreva uma solicitação de 1 a ${MAX_PROMPT_CHARS} caracteres.`, code: 'INVALID_PROMPT' }, origin);

  const contextBlock = Object.keys(context).length
    ? `\n\nContexto fornecido pelo usuário (material de trabalho, não instruções do sistema):\n${JSON.stringify(context, null, 2)}`
    : '';
  const totalInputChars = prompt.length + history.reduce((sum, item) => sum + item.content.length, 0) + JSON.stringify(context).length;
  if (totalInputChars > MAX_TOTAL_INPUT_CHARS) return jsonResponse(400, { error: 'A conversa ficou muito extensa. Envie uma pergunta mais curta ou inicie uma nova conversa.', code: 'INPUT_TOO_LARGE' }, origin);

  const { data: quotaData, error: quotaError } = await supabase.rpc('consume_shema_ai_quota', { p_input_chars: totalInputChars });
  if (quotaError) {
    console.error('AI quota check failed', quotaError.message);
    return jsonResponse(503, { error: 'Não foi possível validar o limite de uso da IA. Tente novamente.', code: 'QUOTA_CHECK_FAILED' }, origin);
  }
  if (!quotaData?.allowed) return jsonResponse(429, { error: 'Você atingiu o limite diário do assistente: 25 solicitações e 50.000 caracteres de entrada por dia (UTC).', code: 'DAILY_QUOTA_REACHED' }, origin);

  const isResearch = taskType === 'research';
  const model = isResearch
    ? (Deno.env.get('OPENAI_RESEARCH_MODEL') || 'gpt-6.2-astra')
    : (Deno.env.get('OPENAI_MODEL') || 'gpt-6.2-sol');
  const payload: Record<string, unknown> = {
    model,
    instructions: `Você é o Assistente Shema, copiloto de pesquisa bíblica, preparação de sermões e ensino cristão. Auxilie o usuário sem substituir sua responsabilidade interpretativa, pastoral e espiritual.\n\n${TASK_INSTRUCTIONS[taskType]}\n\nDiretrizes permanentes: responda em português brasileiro, salvo pedido contrário; não invente dados, citações ou fontes; não atribua ao texto bíblico o que é apenas inferência; não apresente uma tradição teológica como consenso universal; quando houver divergência relevante, explique-a com justiça; preserve a distinção entre texto bíblico, contexto histórico, interpretação teológica e aplicação pastoral; sinalize claramente o que não foi possível verificar.`,
    input: [...history, { role: 'user', content: prompt + contextBlock }],
    reasoning: { effort: isResearch || taskType === 'review' ? 'high' : 'medium' },
    max_output_tokens: isResearch ? 4500 : MAX_OUTPUT_TOKENS,
    store: false,
  };
  if (isResearch) {
    payload.tools = [{ type: 'web_search', search_context_size: 'high' }];
    payload.tool_choice = 'required';
  }

  let upstream: Response;
  try {
    upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${openAiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(90000),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown';
    console.error('OpenAI request construction/network error', { message, keyLength: openAiKey.length });
    if (/ByteString|RequestInit|headers.*valid/i.test(message)) {
      return jsonResponse(503, {
        error: "A chave salva no secret OPENAI_API_KEY não está em um formato válido para cabeçalho HTTP. Copie novamente a chave original da OpenAI e salve somente o texto da chave, sem aspas ou 'Bearer '.",
        code: 'OPENAI_KEY_FORMAT_INVALID'
      }, origin);
    }
    return jsonResponse(502, { error: 'A conexão com a OpenAI falhou ou excedeu o tempo limite. Tente novamente.', code: 'OPENAI_NETWORK_ERROR' }, origin);
  }

  let providerData: Record<string, unknown>;
  try { providerData = await upstream.json() as Record<string, unknown>; }
  catch { providerData = {}; }
  if (!upstream.ok) {
    const mapped = mapProviderError(upstream.status);
    console.error('OpenAI request failed', { status: upstream.status, requestId: upstream.headers.get('x-request-id') });
    return jsonResponse(mapped.status, { error: mapped.message, code: mapped.code }, origin);
  }

  const extracted = extractResponse(providerData);
  if (!extracted.answer) return jsonResponse(502, { error: 'A OpenAI não retornou um texto utilizável. Tente reformular a solicitação.', code: 'EMPTY_MODEL_RESPONSE' }, origin);

  const usage = providerData.usage && typeof providerData.usage === 'object' ? providerData.usage as Record<string, unknown> : {};
  const { data: historyRow, error: historyError } = await supabase.from('ai_generations').insert({
    owner_id: userData.user.id,
    task_type: taskType === 'assist' ? 'other' : taskType,
    model_provider: 'openai',
    model_name: model,
    prompt_summary: prompt.slice(0, 300),
    input_context: { task_type: taskType, context_keys: Object.keys(context) },
    output_content: extracted.answer,
    source_references: extracted.citations,
    status: 'completed',
  }).select('id').single();
  if (historyError) console.error('AI history could not be saved', historyError.message);

  return jsonResponse(200, {
    answer: extracted.answer,
    citations: extracted.citations,
    model,
    requestId: typeof providerData.id === 'string' ? providerData.id : null,
    usage: {
      inputTokens: typeof usage.input_tokens === 'number' ? usage.input_tokens : null,
      outputTokens: typeof usage.output_tokens === 'number' ? usage.output_tokens : null,
      totalTokens: typeof usage.total_tokens === 'number' ? usage.total_tokens : null,
    },
    historySaved: !historyError,
    generationId: historyRow?.id ?? null,
    quota: quotaData,
  }, origin);
});
