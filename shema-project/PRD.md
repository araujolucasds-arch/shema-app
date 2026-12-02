# Shema — PRD inicial

## 1. Resumo
Shema é uma plataforma web responsiva e instalável (PWA) para estudo bíblico, pesquisa contextual, preparação e organização de sermões, com assistência de IA híbrida. O núcleo do produto é ajudar o usuário a compreender o texto, desenvolver uma mensagem e organizar seu conhecimento.

## 2. Objetivo do produto
Reduzir a fragmentação entre leitura bíblica, pesquisa, anotações, construção de sermões e reutilização do conhecimento, preservando o controle editorial e teológico do usuário.

## 3. Público inicial
- Pastores e pregadores.
- Professores de Bíblia e Escola Bíblica Dominical.
- Líderes de pequenos grupos.
- Estudantes de teologia.

## 4. Princípios
1. Fidelidade ao contexto bíblico e transparência das fontes.
2. IA como assistente, não como autoridade teológica.
3. Controle humano sobre todo material gerado.
4. Continuidade entre estudo, notas, sermão e biblioteca.
5. Confiabilidade, privacidade e uso offline dos materiais previamente baixados.

## 5. Módulos
### 5.1 Bíblia
Leitura por livro/capítulo/versículo, busca, traduções licenciadas, marcações, favoritos, notas e referências cruzadas.

### 5.2 Laboratório bíblico
Contexto histórico-cultural e literário, estrutura do texto, línguas originais, análise lexical/gramatical, conexões bíblicas, geografia, teologia e aplicação pastoral. Cada conclusão deve permitir anexar fonte e observação do usuário.

### 5.3 Construtor de sermões
Modelos expositivo, textual, temático, narrativo, devocional e evangelístico. Campos para texto-base, tema, título, proposição, objetivo, introdução, divisões, explicação, aplicações, conclusão e apelo quando pertinente. Notas privadas e vínculos para o estudo de origem.

### 5.4 Assistente IA
Três modos: pesquisar e responder; ajudar a desenvolver; executar tarefa completa sob solicitação. Deve distinguir fato, interpretação e aplicação; citar fontes e informar limites/uncertezas.

### 5.5 Biblioteca
Sermões, estudos, séries, notas, ilustrações, citações, documentos e arquivos; busca textual e semântica; relações entre passagens e materiais.

### 5.6 Agenda ministerial
Compromissos, convites, locais, horários, histórico e vínculo com mensagens/estudos.

### 5.7 Conteúdo (fase posterior)
Reaproveitamento de estudos e sermões em roteiros, devocionais, carrosséis, artigos e calendário editorial.

### 5.8 Ensino (fase posterior)
Aulas, trilhas, planos de leitura, estudos para pequenos grupos, questionários e materiais didáticos.

## 6. Fora do escopo
- Cronômetro de pregação.
- Slides para telão/projeção.
- Modo púlpito.
- Controle remoto de apresentação.
- Sistema de transmissão/produção de culto.

## 7. Plataforma e arquitetura proposta
- Frontend: Next.js + React + TypeScript.
- UI: componentes responsivos e design system próprio.
- Backend inicial: Supabase/PostgreSQL, Auth, Storage e políticas RLS.
- IA: camada de orquestração independente de fornecedor, com RAG e referências verificáveis.
- Busca: PostgreSQL full-text + pgvector, se a necessidade semântica justificar.
- PWA/offline: Service Worker + IndexedDB, com sincronização idempotente e resolução explícita de conflitos.

O protótipo atual é estático e local; essa arquitetura é recomendação para a implementação de produção.

## 8. Entidades de dados iniciais
users, workspaces, workspace_members, sermons, sermon_sections, sermon_references, studies, study_notes, sources, source_citations, bible_bookmarks, bible_notes, events, media_assets, ai_jobs, ai_generations e embeddings.

## 9. Requisitos não funcionais
- Responsividade para desktop, tablet e celular.
- Criptografia em trânsito e controles de acesso por usuário/workspace.
- RLS em tabelas expostas.
- Chaves de IA apenas no servidor.
- Logs de geração e rastreabilidade de fontes.
- Autosave, histórico de versões e exportação.
- Offline explicitamente limitado a dados e arquivos baixados.
- Licenciamento documentado para cada tradução e obra utilizada.

## 10. Critérios de aceite do MVP
- Usuário consegue criar, editar, organizar e pesquisar sermões.
- Usuário consegue iniciar pesquisa bíblica e salvar suas notas vinculadas a passagens.
- Respostas de IA apresentam fontes verificáveis ou indicam quando não há fonte suficiente.
- Dados privados não ficam acessíveis a outros usuários.
- Materiais marcados como disponíveis offline podem ser consultados sem rede.
- Nenhuma funcionalidade de apresentação no púlpito é necessária para o MVP.

## 11. Roadmap proposto
1. Protótipo e validação de jornadas.
2. Fundação: autenticação, banco, permissões, PWA.
3. Núcleo: Bíblia licenciada, estudos, editor de sermões, biblioteca e agenda.
4. IA: orquestração, RAG, fontes e avaliação de qualidade.
5. Beta: testes de segurança, offline, sincronização e usabilidade.
6. Expansão: conteúdo, ensino e colaboração.


## 12. Status de implementação — 1º de dezembro de 2026

### Implementado na v0.3
- Projeto Supabase exclusivo `Shema`, região `sa-east-1`.
- Autenticação por e-mail/senha integrada ao frontend estático/PWA.
- 13 tabelas públicas com RLS; privilégios de tabela para `anon` e `PUBLIC` revogados.
- Bucket privado `shema-private`, políticas por diretório do usuário.
- CRUD inicial de sermões, incluindo objetivo, tema, proposição, introdução, desenvolvimento, conclusão e notas privadas.
- Criação, listagem e atualização dos campos centrais de estudos.
- Criação e listagem de compromissos futuros.
- Interface responsiva e atualizações de cache PWA.

### Ainda não implementado / depende de decisão ou credenciais
- Textos bíblicos NVI, NAA e ARA: dependem de licença e fonte de distribuição autorizada.
- Assistente IA: depende da escolha do provedor e da configuração de segredo server-side.
- Pesquisa RAG: depende de corpus de fontes autorizado e pipeline de indexação/citação.
- CRUD de fontes, citações, notas bíblicas, favoritos e anexos na interface.
- Sincronização offline com fila e resolução de conflitos.
- Conteúdo e Ensino permanecem como módulos planejados.

### Validação realizada
- Sintaxe JavaScript verificada com Node.js.
- Manifesto PWA validado como JSON.
- Estrutura HTML analisada sem IDs duplicados.
- Servidor HTTP local respondeu com HTTP 200 para `index.html`.
- Banco conferido: 13 tabelas públicas, todas com RLS; leitura liberada ao papel `authenticated` e negada a `anon`/`PUBLIC`; bucket privado presente.


## Integração OpenAI — versão 0.4

- Canal server-side: Supabase Edge Function `shema-assistant` (JWT obrigatório).
- API: OpenAI Responses API.
- Padrão: GPT-6.2 Sol para assistência, desenvolvimento, geração e revisão; GPT-6.2 Astra com `web_search` obrigatório para pesquisa aprofundada.
- Segurança: segredo `OPENAI_API_KEY` somente no ambiente de Edge Functions; validação da sessão; CORS com allowlist; limite diário transacional de 25 solicitações/50.000 caracteres por usuário; entrada e histórico limitados; `store: false`; histórico de resposta com RLS.
- Bloqueio atual: chave OpenAI e origem de produção precisam ser cadastradas no painel Supabase antes da primeira chamada real.
- Fora do escopo desta integração: RAG sobre comentários/lexicons próprios e corpus de traduções bíblicas licenciadas.
