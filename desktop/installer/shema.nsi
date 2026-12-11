; Instalador do Shema para Windows (por usuário, sem pedir administrador)
Unicode true
ManifestDPIAware true
RequestExecutionLevel user
SetCompressor /SOLID lzma

!define APPNAME "Shema"
!define APPID "app.shema.desktop"
!ifndef VERSION
  !define VERSION "1.0.0"
!endif
!define PUBLISHER "Shema"
!define UNINSTKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPID}"

Name "${APPNAME}"
OutFile "..\dist\Shema-Setup-${VERSION}.exe"
InstallDir "$LOCALAPPDATA\Programs\Shema"
InstallDirRegKey HKCU "Software\${APPID}" "InstallDir"
BrandingText "Shema — Estude. Prepare. Ensine."

VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "${APPNAME}"
VIAddVersionKey "FileDescription" "Instalador do Shema"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "© 2026 Shema"

!include "MUI2.nsh"
!define MUI_ICON "..\build\icon.ico"
!define MUI_UNICON "..\build\icon.ico"
!define MUI_ABORTWARNING
!define MUI_WELCOMEPAGE_TITLE "Bem-vindo ao Shema"
!define MUI_WELCOMEPAGE_TEXT "Este assistente vai instalar o Shema no seu computador.$\r$\n$\r$\nO aplicativo abre o Shema oficial em uma janela própria, com microfone liberado para o Melquisedeque, e recebe as atualizações automaticamente.$\r$\n$\r$\nClique em Avançar para continuar."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Shema.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir o Shema agora"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"

Section "Shema" SecMain
  SectionIn RO
  ; Fecha o Shema se estiver aberto, para poder atualizar os arquivos
  nsExec::Exec 'taskkill /F /IM Shema.exe /T'
  Sleep 600
  SetOutPath "$INSTDIR"
  File /r "..\dist\win-unpacked\*.*"

  WriteUninstaller "$INSTDIR\Desinstalar Shema.exe"
  CreateShortCut "$DESKTOP\Shema.lnk" "$INSTDIR\Shema.exe" "" "$INSTDIR\Shema.exe" 0
  CreateDirectory "$SMPROGRAMS\Shema"
  CreateShortCut "$SMPROGRAMS\Shema\Shema.lnk" "$INSTDIR\Shema.exe" "" "$INSTDIR\Shema.exe" 0
  CreateShortCut "$SMPROGRAMS\Shema\Desinstalar Shema.lnk" "$INSTDIR\Desinstalar Shema.exe"

  WriteRegStr HKCU "Software\${APPID}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayName" "${APPNAME}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTKEY}" "Publisher" "${PUBLISHER}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayIcon" "$INSTDIR\Shema.exe"
  WriteRegStr HKCU "${UNINSTKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "UninstallString" '"$INSTDIR\Desinstalar Shema.exe"'
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoRepair" 1
  ; Tamanho aproximado em KB para "Aplicativos instalados"
  WriteRegDWORD HKCU "${UNINSTKEY}" "EstimatedSize" 320000
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM Shema.exe /T'
  Sleep 600
  Delete "$DESKTOP\Shema.lnk"
  RMDir /r "$SMPROGRAMS\Shema"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNINSTKEY}"
  DeleteRegKey HKCU "Software\${APPID}"
  ; Os dados de login e preferências (AppData\Roaming\Shema) são mantidos.
SectionEnd
