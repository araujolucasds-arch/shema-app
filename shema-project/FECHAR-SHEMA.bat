@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0FECHAR-SHEMA.ps1"
pause
endlocal
