@echo off
setlocal
chcp 65001 >nul
title Instalador Shema
echo.
echo  SHEMA - INSTALADOR PARA WINDOWS
echo  --------------------------------
echo.
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0INSTALAR-SHEMA.ps1" -SourceDir "%~dp0shema-project"
if errorlevel 1 (
  echo.
  echo A instalacao nao foi concluida. Confira a mensagem acima.
  pause
  exit /b 1
)
echo.
echo Instalacao concluida. O Shema sera aberto no navegador.
pause
endlocal
