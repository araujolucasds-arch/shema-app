$ErrorActionPreference = 'Stop'
$Port = 8765
$Url = "http://127.0.0.1:$Port/"
$HealthUrl = "http://127.0.0.1:$Port/__shema_health"
$ServerScript = Join-Path $PSScriptRoot 'shema-server.ps1'
$DataDir = Join-Path $env:LOCALAPPDATA 'Shema'
New-Item -ItemType Directory -Path $DataDir -Force | Out-Null
$OutLog = Join-Path $DataDir 'shema-server-out.log'
$ErrLog = Join-Path $DataDir 'shema-server-error.log'

function Test-ShemaServer {
    try {
        $Response = Invoke-WebRequest -Uri $HealthUrl -UseBasicParsing -TimeoutSec 2
        return ($Response.StatusCode -eq 200 -and $Response.Content -match '"app":"Shema"')
    } catch { return $false }
}

if (-not (Test-ShemaServer)) {
    if (-not (Test-Path -LiteralPath $ServerScript)) { throw 'Arquivo do servidor Shema nao encontrado.' }
    $PowerShellExe = Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe'
    Start-Process -FilePath $PowerShellExe -WindowStyle Hidden -ArgumentList @(
        '-NoLogo','-NoProfile','-ExecutionPolicy','Bypass','-File',('"' + $ServerScript + '"')
    ) -RedirectStandardOutput $OutLog -RedirectStandardError $ErrLog | Out-Null
    $Ready = $false
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Milliseconds 300
        if (Test-ShemaServer) { $Ready = $true; break }
    }
    if (-not $Ready) {
        Add-Type -AssemblyName PresentationFramework -ErrorAction SilentlyContinue
        [System.Windows.MessageBox]::Show("O Shema nao conseguiu iniciar o servidor local na porta $Port. Verifique se a porta esta livre. Logs: $DataDir", 'Shema', 'OK', 'Error') | Out-Null
        exit 1
    }
}
Start-Process $Url
