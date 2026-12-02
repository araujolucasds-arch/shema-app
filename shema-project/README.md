# Shema — v0.6 (Correção do diagnóstico de chave OpenAI)

**Produto:** plataforma web responsiva para Bíblia, estudo, preparação e organização de sermões, biblioteca ministerial, agenda e assistência por IA.

## O que esta versão contém

- Identidade visual Shema e logotipo manuscrito da marca.
- Dashboard responsivo, navegação desktop/mobile e PWA.
- Cadastro e login por e-mail e senha com Supabase Auth.
- Criação automática/atualização do perfil do usuário após autenticação.
- Sincronização em nuvem de sermões: listar, criar e editar objetivo, tema, proposição, introdução, desenvolvimento, conclusão e notas privadas.
- Criação, listagem e edição das pesquisas bíblicas, incluindo resumo, contexto histórico-literário, estrutura e aplicação pastoral.
- Agenda ministerial conectada: criação e listagem de compromissos futuros.
- Assistente IA integrado ao frontend e à Edge Function Supabase `shema-assistant` (JWT obrigatório).
- OpenAI Responses API no servidor, com modelos GPT-6.2 Sol/Astra configuráveis, busca web no modo pesquisa e links de fontes.
- Cota atômica por usuário: até 25 solicitações e 50.000 caracteres de entrada por dia UTC.
- Estrutura de agenda, fontes, citações, notas, anexos e histórico de IA no banco.
- Bucket privado de arquivos `shema-private` com políticas por usuário.
- Modo local de demonstração para testar a interface sem uma conta.

## Projeto Supabase conectado

- Projeto: `Shema`
- Região: `sa-east-1` (São Paulo)
- URL: `https://ycfmxeglxapxpheubslp.supabase.co`
- Chave no navegador: publishable key. Ela é feita para ser pública; nunca coloque uma `service_role` ou `sb_secret` no frontend.

O banco já foi provisionado. As 13 tabelas públicas têm RLS ativo, e os privilégios diretos de `anon` e `PUBLIC` foram revogados. O acesso do usuário autenticado é filtrado por proprietário. Os arquivos SQL em `supabase/migrations/` documentam as migrations aplicadas.

## Instalação no Windows 10/11

1. Extraia o arquivo ZIP inteiro para uma pasta.
2. Dê dois cliques em `INSTALAR-SHEMA.bat`, na raiz do ZIP extraído.
3. O instalador copia o aplicativo para `%LOCALAPPDATA%\Programs\Shema`, cria atalhos na Área de Trabalho e no Menu Iniciar e abre o navegador.
4. Configure no Supabase **Authentication → URL Configuration** o Site URL `http://127.0.0.1:8765` e adicione `http://127.0.0.1:8765/**` em Redirect URLs.
5. No Shema, escolha **Criar conta**, informe nome, e-mail e senha. Se a confirmação de e-mail estiver ativa, confirme a mensagem recebida antes de entrar.
6. Para abrir novamente, use o atalho **Shema**. Para encerrar o servidor local, use **Fechar Shema**.

O iniciador utiliza o Windows PowerShell incluído no Windows e não exige instalar Python ou Node.js. O servidor local atende somente em `127.0.0.1:8765`.

> Não abra `index.html` diretamente por `file://`. O Supabase Auth e o service worker precisam de uma origem HTTP/HTTPS.

## Segurança

- O frontend utiliza somente a chave publishable do Supabase.
- Não há chave `service_role` ou segredo de IA no pacote.
- Cada linha privada tem `owner_id` e políticas RLS com `auth.uid()`.
- Arquivos devem ser gravados no bucket `shema-private` em um caminho iniciado pelo UUID do usuário: `<user_id>/<arquivo>`.
- O modo local usa `localStorage`; esses dados não sincronizam para a nuvem automaticamente.

## O que já está conectado e o que ainda falta

### Conectado
- Supabase Auth com cadastro, login, logout e perfil.
- Banco PostgreSQL exclusivo do Shema e bucket privado.
- Sermões: listar, criar e atualizar os campos editoriais principais.
- Estudos: criar, listar e editar os principais blocos de pesquisa.
- Agenda: cadastrar compromissos futuros e sincronizá-los com a nuvem.
- Assistente OpenAI: Edge Function publicada com JWT obrigatório; a secret `OPENAI_API_KEY` foi adicionada ao projeto conforme a configuração apresentada. A validade da chave ainda precisa ser confirmada por uma chamada autenticada real.
- RLS nas 13 tabelas e revogação de privilégios de leitura para `anon`/`PUBLIC`.

### Próximas integrações
- Executar o primeiro teste autenticado do Assistente OpenAI. Para o iniciador local, a função já permite as origens `127.0.0.1:8765` e `localhost:8765`; `SHEMA_ALLOWED_ORIGINS` só é necessária para substituir a lista padrão ou adicionar um domínio de produção.
- Recuperação de fontes próprias (RAG), pesquisa online ampliada e bibliografia licenciada.
- Fonte bíblica e traduções mediante licenças adequadas.
- CRUD completo de fontes, notas bíblicas, favoritos e anexos.
- Sincronização offline com fila e tratamento de conflitos; nesta versão, o conteúdo local de demonstração não é mesclado automaticamente com a nuvem.

## Fora do escopo

- Cronômetro de pregação.
- Slides e projeção.
- Modo púlpito e controle remoto de apresentação.

## Observação sobre versões

O cliente Supabase JS está fixado em `2.120.0` via CDN. A atualização deve ser deliberada e testada.


## Assistente OpenAI

A Edge Function `shema-assistant` já está ativa, com JWT obrigatório. A secret `OPENAI_API_KEY` foi cadastrada no painel conforme o print enviado; sua validade só poderá ser confirmada no primeiro teste autenticado. O frontend não contém `OPENAI_API_KEY`.


## v0.6 — Diagnóstico de chave

- Corrigido o tratamento do secret `OPENAI_API_KEY`: remove espaços externos, prefixo `Bearer ` e aspas ASCII acidentais.
- Detecta caracteres Unicode/controle que não podem ser enviados em cabeçalhos HTTP e retorna `OPENAI_KEY_FORMAT_INVALID`.
- Erros OpenAI 401, 403, 404 e 429 agora possuem mensagens específicas.
- Nenhuma chave privada é distribuída no ZIP.


## Leitor bíblico conectado

A área **Bíblia** utiliza a API pública [Midvash Bible API](https://api.midvash.com/docs), que disponibiliza versões em domínio público ou sob licenças abertas. O catálogo em português é carregado dinamicamente por GET /v1/versions?language=pt-br; livros, capítulos e referências são consultados em JSON, sem chave de API.

- O leitor permite selecionar tradução, livro e capítulo, navegar entre capítulos, localizar uma referência (por exemplo, João 3:16), pesquisar palavras no capítulo e copiar um versículo selecionado.
- A tradução, o último livro e o capítulo são lembrados neste navegador.
- Os últimos oito capítulos consultados ficam em cache local para leitura offline neste dispositivo.
- O crédito de direitos autorais/licença retornado em meta.copyright é exibido junto ao texto bíblico.
- O catálogo contém somente versões que a API pode redistribuir. Traduções protegidas como NVI, ARA, NAA e NVT não são disponibilizadas sem autorização dos respectivos detentores.

### Fonte e atribuição dos textos

- API: https://api.midvash.com
- Código e catálogo aberto: https://github.com/midvash/bible-data e https://github.com/midvash/bible-api
- A licença do código da API não substitui a licença de cada tradução. O Shema exibe a atribuição fornecida pela API para cada capítulo e respeita os termos específicos da versão utilizada.

**Limitação atual:** a leitura depende de conexão para carregar capítulos ainda não consultados. A cache local guarda apenas os oito capítulos mais recentes; o download integral de uma tradução para uso offline será uma etapa posterior.


### Importar uma tradução JSON local

Na área **Bíblia**, use **Importar versão JSON** para carregar um arquivo de versão. O conteúdo é guardado no IndexedDB do navegador e não é enviado ao Supabase. O arquivo deve conter um objeto JSON com `name` (ou `title`), `language` opcional, `license`/`copyright` opcionais e `books`. Cada livro deve conter `name`, `slug`, `testament` (`old` ou `new`) e `chapters`; cada capítulo deve conter `verses` como uma lista de textos (ou uma lista direta de textos). O importador também aceita livros em formato de objeto indexado por nome. Arquivos até 40 MB são aceitos. O texto importado permanece neste navegador e não é sincronizado com outros dispositivos. Inclua no arquivo a atribuição e os dados de licença fornecidos pela fonte de origem.

Exemplo mínimo de estrutura:

```json
{
  "name": "Minha tradução",
  "slug": "minha-traducao",
  "language": "pt-br",
  "license": "Indique aqui a licença/autorização",
  "books": [
    {
      "slug": "john",
      "name": "João",
      "testament": "new",
      "chapters": [
        { "verses": ["No princípio era o Verbo.", "Ele estava com Deus."] }
      ]
    }
  ]
}
```


### Arquivo bíblico JSON de referência

O importador também reconhece o esquema de Bíblia completa do repositório Midvash (campos `version`, `name`, `language`, `license`, `books`, `chapters` e `verses`). Para testar com a tradução portuguesa aberta, baixe o arquivo [Bíblia Livre — JSON completo](https://raw.githubusercontent.com/midvash/bible-data/main/versions/pt/almeida-livre/almeida-livre.json). O repositório informa licença CC BY para essa versão; preserve a atribuição e confira os termos no [README de dados](https://github.com/midvash/bible-data#available-versions) antes de usar ou compartilhar o conteúdo. O catálogo atualmente lista essa como sua versão em português; não inclui NVI, ARA, NAA ou NVT.


## Caderno bíblico e leitura comparada

O leitor permite registrar observações e marcar versículos diretamente na leitura. Esses registros são armazenados localmente no navegador (localStorage) e permanecem neste dispositivo; nesta etapa, ainda não são sincronizados com a nuvem. A seção de leitura comparada permite escolher outra tradução instalada e visualizar os textos versículo a versículo. A comparação depende de as duas versões conterem o livro e capítulo selecionados. Traduções importadas continuam sujeitas às licenças informadas por quem as disponibilizou.


### Sincronização do caderno bíblico

Anotações e marcações do leitor são armazenadas nas tabelas `bible_notes` e `bible_bookmarks` do Supabase, com políticas RLS que restringem cada registro ao proprietário autenticado. Registros antigos do armazenamento local são migrados automaticamente, com controle de progresso para evitar duplicação em caso de interrupção. Sem sessão ou conexão, o leitor mantém acesso aos registros locais existentes.
