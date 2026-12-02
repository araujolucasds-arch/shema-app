$ErrorActionPreference = 'SilentlyContinue'
$DataDir = Join-Path $env:LOCALAPPDATA 'Shema'
$PidFile = Join-Path $DataDir 'shema-server.pid'
if (-not (Test-Path -LiteralPath $PidFile)) { Write-Host 'O servidor do Shema nao esta em execucao.'; exit 0 }
$ServerPid = 0
[int]::TryParse((Get-Content -LiteralPath $PidFile -Raw).Trim(), [ref]$ServerPid) | Out-Null
if ($ServerPid -gt 0) {
    $ProcessInfo = Get-CimInstance Win32_Process -Filter "ProcessId = $ServerPid" -ErrorAction SilentlyContinue
    if ($ProcessInfo -and $ProcessInfo.CommandLine -like '*shema-server.ps1*') {
        Stop-Process -Id $ServerPid -Force -ErrorAction SilentlyContinue
        Write-Host 'Servidor do Shema encerrado.'
    } else {
        Write-Host 'O servidor do Shema ja foi encerrado.'
    }
}
Remove-Item -LiteralPath $PidFile -Force -ErrorAction SilentlyContinue
