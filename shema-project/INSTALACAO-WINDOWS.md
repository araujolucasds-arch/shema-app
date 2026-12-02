# Instalacao Windows

O pacote raiz inclui `INSTALAR-SHEMA.bat`. Extraia o ZIP inteiro e execute esse arquivo. Ele instala os arquivos em `%LOCALAPPDATA%\Programs\Shema`, cria atalhos e inicia o app.

O servidor local utiliza Windows PowerShell e .NET integrados ao Windows; nao requer Python ou Node.js. Ele atende somente em `127.0.0.1:8765`. O atalho `Fechar Shema` encerra o processo local.

Nao ha chave OpenAI neste pacote. A chave continua protegida nas secrets do projeto Supabase.
