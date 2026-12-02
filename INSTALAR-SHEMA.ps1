[CmdletBinding()]
param([Parameter(Mandatory=$true)][string]$SourceDir)
$ErrorActionPreference = 'Stop'
$SourceDir = (Resolve-Path -LiteralPath $SourceDir).Path
$Destination = Join-Path $env:LOCALAPPDATA 'Programs\Shema'
if (-not (Test-Path -LiteralPath (Join-Path $SourceDir 'index.html'))) {
    throw 'Nao encontrei os arquivos do Shema. Extraia o ZIP inteiro antes de instalar.'
}
New-Item -ItemType Directory -Path $Destination -Force | Out-Null
Get-ChildItem -LiteralPath $SourceDir -Force | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $Destination -Recurse -Force
}
$PowerShellExe = Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe'
$Desktop = [Environment]::GetFolderPath('Desktop')
$StartMenu = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Shema'
New-Item -ItemType Directory -Path $StartMenu -Force | Out-Null
$Shell = New-Object -ComObject WScript.Shell
foreach ($LinkPath in @((Join-Path $Desktop 'Shema.lnk'), (Join-Path $StartMenu 'Shema.lnk'))) {
    $Shortcut = $Shell.CreateShortcut($LinkPath)
    $Shortcut.TargetPath = $PowerShellExe
    $Shortcut.Arguments = '-NoLogo -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "' + (Join-Path $Destination 'ABRIR-SHEMA.ps1') + '"'
    $Shortcut.WorkingDirectory = $Destination
    $IconPath = Join-Path $Destination 'assets\shema-icon.ico'
    if (Test-Path -LiteralPath $IconPath) { $Shortcut.IconLocation = $IconPath + ',0' }
    $Shortcut.Description = 'Shema - Estude. Prepare. Ensine.'
    $Shortcut.Save()
}
$CloseLink = $Shell.CreateShortcut((Join-Path $Desktop 'Fechar Shema.lnk'))
$CloseLink.TargetPath = $PowerShellExe
$CloseLink.Arguments = '-NoLogo -NoProfile -ExecutionPolicy Bypass -File "' + (Join-Path $Destination 'FECHAR-SHEMA.ps1') + '"'
$CloseLink.WorkingDirectory = $Destination
$CloseLink.Description = 'Encerra o servidor local do Shema.'
$CloseLink.Save()
Write-Host ''
Write-Host 'Shema instalado com sucesso.' -ForegroundColor Green
Write-Host ('Pasta: ' + $Destination)
Write-Host 'Atalhos criados: Shema e Fechar Shema.'
Write-Host 'Abrindo o aplicativo...'
Start-Process -FilePath $PowerShellExe -WindowStyle Hidden -ArgumentList @('-NoLogo','-NoProfile','-WindowStyle','Hidden','-ExecutionPolicy','Bypass','-File',('"' + (Join-Path $Destination 'ABRIR-SHEMA.ps1') + '"'))
