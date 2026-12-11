# Shema para Windows

App desktop que abre o Shema oficial (`https://shema-app-shema-project.vercel.app`) em uma janela própria.
Cada publicação no site chega ao app automaticamente; não é preciso reinstalar para receber novidades.

## O que o app faz
- Janela própria com ícone do Shema, sem barra de navegador, lembra tamanho e posição.
- Microfone liberado para o Melquisedeque. A voz é transcrita pela função `shema-transcribe` (Gemini),
  porque o Electron não tem o reconhecimento de fala embutido do Chrome.
- Links externos abrem no navegador padrão; correção ortográfica em português no clique direito.
- Tela "Sem conexão" com nova tentativa automática.
- Atalhos: F5 recarrega, F11 tela cheia, Ctrl + / Ctrl - / Ctrl 0 zoom.

## Gerar o instalador
```bash
cd desktop
npm install
npx electron-builder --win dir --x64        # gera dist/win-unpacked
cd installer && makensis -DVERSION=1.0.0 shema.nsi   # gera dist/Shema-Setup-1.0.0.exe
```
No Windows também é possível usar `npm run dist:win` (NSIS do electron-builder).

O instalador é por usuário (não pede administrador), cria atalhos na Área de Trabalho e no Menu Iniciar
e aparece em "Aplicativos instalados" para desinstalar. Login e preferências ficam em `%APPDATA%\Shema`.
