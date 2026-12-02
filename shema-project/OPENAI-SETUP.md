# Shema — Configuração segura do Assistente OpenAI

A Edge Function `shema-assistant` já está publicada no projeto Supabase Shema e exige JWT (`verify_jwt = true`). O frontend chama `supabase.functions.invoke('shema-assistant')`; ele nunca recebe nem armazena a chave OpenAI.

## 1. Criar uma chave OpenAI

1. Entre em https://platform.openai.com/api-keys com sua conta OpenAI.
2. Crie uma chave de API para o projeto que será usado pelo Shema.
3. Configure um limite de gastos/alertas na área de billing/limits da OpenAI.
4. Copie a chave e mantenha-a privada. Não a coloque em `supabase-config.js`, `index.html`, `app.js`, `.env` do frontend ou em mensagens/chat.

## 2. Salvar a chave nas secrets do Supabase

1. Abra o projeto Shema: https://supabase.com/dashboard/project/ycfmxeglxapxpheubslp
2. Acesse **Edge Functions → Secrets**.
3. Adicione `OPENAI_API_KEY` com o valor da chave criada na OpenAI.
4. Para o iniciador local do Shema, a função já aceita por padrão `http://127.0.0.1:8765` e `http://localhost:8765`. Adicione `SHEMA_ALLOWED_ORIGINS` somente se quiser substituir a lista padrão ou configurar um domínio de produção:

| Secret | Valor sugerido | Obrigatório |
|---|---|---|
| `OPENAI_API_KEY` | Sua chave OpenAI, inserida somente no painel seguro | Sim |
| `OPENAI_MODEL` | `gpt-6.2-sol` | Não; já é o padrão |
| `OPENAI_RESEARCH_MODEL` | `gpt-6.2-astra` | Não; já é o padrão |
| `SHEMA_ALLOWED_ORIGINS` | `http://127.0.0.1:8765,http://localhost:8765` | Opcional no teste local; recomendado para domínio publicado |

Para produção, acrescente o domínio real da aplicação em `SHEMA_ALLOWED_ORIGINS`, por exemplo `https://app.seudominio.com`, sem caminho depois do domínio. Separe múltiplas origens por vírgula. Preserve as origens locais caso ainda utilize o iniciador do Windows.

**Não crie uma variável chamada `SUPABASE_...`**: esse prefixo é reservado pelo Supabase. A função lê as variáveis nativas do projeto automaticamente e a chave OpenAI usa o nome `OPENAI_API_KEY`.

As secrets passam a ser disponibilizadas às Edge Functions sem precisar publicar novamente a função. Se a chave for rotacionada, substitua o valor no painel e remova a chave antiga na OpenAI.

## 3. Modelos e modos

- Conversa, desenvolvimento, geração e revisão: `gpt-6.2-sol`.
- Pesquisa aprofundada: `gpt-6.2-astra`, com ferramenta de busca web obrigatória e contexto de busca alto.

Os modelos são configuráveis pelas secrets `OPENAI_MODEL` e `OPENAI_RESEARCH_MODEL`, sem alteração do frontend.

## 4. Controles já implementados

- O gateway da Edge Function exige JWT; a própria função também valida a sessão com `auth.getUser()`.
- A chave OpenAI é lida exclusivamente com `Deno.env.get('OPENAI_API_KEY')` no servidor.
- A função não usa `service_role` no cliente nem devolve segredo ao navegador.
- Cada usuário autenticado tem cota de até 25 solicitações e 50.000 caracteres de entrada por dia UTC. Cada mensagem tem limite de 6.000 caracteres e o contexto total é limitado.
- O histórico enviado à API é limitado às últimas 8 mensagens. O conteúdo completo de entrada não é gravado no histórico do Shema; são salvos resumo do prompt, saída, modelo e fontes retornadas.
- A chamada Responses API usa `store: false`.
- As respostas não são armazenadas em cache pelo servidor (`Cache-Control: no-store`).
- A pesquisa web retorna fontes como links https clicáveis.
- Origens fora da lista permitida recebem bloqueio CORS.

`store: false` desativa o armazenamento do objeto de resposta na API; isso não deve ser interpretado como promessa de retenção zero para toda a plataforma OpenAI. Consulte e configure os controles de dados e privacidade da conta/API conforme os requisitos do produto.

## 5. Teste de ponta a ponta

1. Confirme que `OPENAI_API_KEY` está cadastrada no painel Supabase. Para teste local, a lista de origens padrão já está liberada; configure `SHEMA_ALLOWED_ORIGINS` apenas se você tiver substituído os padrões ou estiver usando um domínio próprio.
2. Abra `INICIAR-SHEMA.bat` e acesse `http://127.0.0.1:8765`.
3. Entre com uma conta Shema confirmada.
4. Abra **Assistente IA** e envie uma pergunta simples.
5. Selecione **Pesquisa aprofundada na web** e teste uma pergunta que peça fontes.
6. Confirme que aparecem links de fontes e que a página do Supabase → Edge Functions → `shema-assistant` mostra invocações.

Erros comuns:
- `OPENAI_NOT_CONFIGURED`: `OPENAI_API_KEY` ainda não foi salva como secret.
- `OPENAI_KEY_INVALID`: chave incorreta, revogada ou sem permissão.
- `ORIGIN_NOT_ALLOWED`: a origem atual não está em `SHEMA_ALLOWED_ORIGINS`.
- `DAILY_QUOTA_REACHED`: o usuário atingiu o limite diário.
- `OPENAI_RATE_LIMIT`: limite ou crédito da conta OpenAI.

## 6. Limites desta entrega

A função server-side está implementada e publicada. A primeira chamada real à OpenAI depende de uma chave válida em `OPENAI_API_KEY`, de uma conta autenticada no Shema e de uma origem permitida. O nome da secret pode ser conferido no painel, mas a validade do valor só é confirmada por uma chamada real à API. Para o iniciador local, as origens padrão já estão liberadas. Pesquisa web já está prevista no modo de pesquisa; RAG sobre uma biblioteca própria de comentários, léxicos e fontes licenciadas será uma etapa separada.


## Diagnóstico de segredo com caracteres inválidos (v0.6)

Se o Shema retornar `OPENAI_KEY_FORMAT_INVALID`, abra Supabase → Edge Functions → Secrets, edite `OPENAI_API_KEY` e cole novamente a chave recém-copiada em https://platform.openai.com/api-keys. O valor deve conter somente o texto original da chave, sem rótulo, sem aspas e sem prefixo `Bearer `. Não use o digest SHA256 mostrado pelo Supabase: ele é apenas uma impressão digital do segredo, não a chave.
