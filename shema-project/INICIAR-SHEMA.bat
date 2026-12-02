@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoLogo -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%~dp0ABRIR-SHEMA.ps1"
if errorlevel 1 pause
endlocal
