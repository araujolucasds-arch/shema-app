# Shema v0.6

## Correção da falha de integração OpenAI

Os logs do projeto mostraram que a função recebia a sessão autenticada e validava o usuário, mas falhava ao construir o cabeçalho HTTP da chamada à OpenAI (`ByteString`). Isso indica valor de secret com caractere incompatível no cabeçalho, e não falha de login/CORS.

A função agora:
- remove whitespace externo;
- remove prefixo `Bearer ` acidental;
- remove aspas ASCII que envolvam a chave;
- rejeita caracteres de controle ou fora de ASCII imprimível sem registrar o valor do segredo;
- retorna mensagem específica e código `OPENAI_KEY_FORMAT_INVALID`;
- diferencia respostas 401, 403, 404 e 429 da OpenAI.

A função publicada no projeto Supabase está na versão 4. O pacote inclui a mesma fonte para manter o projeto local sincronizado.

## Teste necessário

A validade da credencial só é comprovada por uma chamada real à OpenAI. O pacote não contém nem revela `OPENAI_API_KEY`.
