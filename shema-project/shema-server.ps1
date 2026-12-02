$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$Port = 8765
$PidDir = Join-Path $env:LOCALAPPDATA 'Shema'
New-Item -ItemType Directory -Path $PidDir -Force | Out-Null
$PidFile = Join-Path $PidDir 'shema-server.pid'
$LogFile = Join-Path $PidDir 'shema-server.log'
Set-Content -LiteralPath $PidFile -Value $PID -Encoding ASCII
$Listener = $null

function Send-Response($Stream, [int]$Status, [string]$ContentType, [byte[]]$Body, [bool]$HeadOnly) {
    $Reason = switch ($Status) { 200 { 'OK' } 400 { 'Bad Request' } 403 { 'Forbidden' } 404 { 'Not Found' } 405 { 'Method Not Allowed' } default { 'Error' } }
    $Header = "HTTP/1.1 $Status $Reason`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`nCache-Control: no-store`r`nX-Content-Type-Options: nosniff`r`nReferrer-Policy: strict-origin-when-cross-origin`r`n`r`n"
    $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
    $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
    if (-not $HeadOnly -and $Body.Length -gt 0) { $Stream.Write($Body, 0, $Body.Length) }
    $Stream.Flush()
}

try {
    $Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
    $Listener.Start()
    Add-Content -LiteralPath $LogFile -Value "[$(Get-Date -Format o)] Shema server started on 127.0.0.1:$Port"
    $RootPrefix = $Root.TrimEnd('\') + '\'
    while ($Listener) {
        $Client = $null
        try {
            $Client = $Listener.AcceptTcpClient()
            $Client.ReceiveTimeout = 8000
            $Client.SendTimeout = 8000
            $Stream = $Client.GetStream()
            $Bytes = New-Object 'System.Collections.Generic.List[byte]'
            while ($Bytes.Count -lt 16384) {
                $ByteValue = $Stream.ReadByte()
                if ($ByteValue -lt 0) { break }
                $Bytes.Add([byte]$ByteValue)
                $Count = $Bytes.Count
                if ($Count -ge 4 -and $Bytes[$Count-4] -eq 13 -and $Bytes[$Count-3] -eq 10 -and $Bytes[$Count-2] -eq 13 -and $Bytes[$Count-1] -eq 10) { break }
            }
            if ($Bytes.Count -eq 0) { continue }
            $HeaderText = [System.Text.Encoding]::ASCII.GetString($Bytes.ToArray())
            $RequestLine = ($HeaderText -split "`r`n")[0]
            $Parts = $RequestLine.Split(' ')
            if ($Parts.Length -lt 2) {
                $Body = [System.Text.Encoding]::UTF8.GetBytes('{"error":"invalid request"}')
                Send-Response $Stream 400 'application/json; charset=utf-8' $Body $false
                continue
            }
            $Method = $Parts[0].ToUpperInvariant()
            if ($Method -ne 'GET' -and $Method -ne 'HEAD') {
                $Body = [System.Text.Encoding]::UTF8.GetBytes('{"error":"method not allowed"}')
                Send-Response $Stream 405 'application/json; charset=utf-8' $Body ($Method -eq 'HEAD')
                continue
            }
            $Uri = [System.Uri]::new("http://127.0.0.1:$Port$($Parts[1])")
            if ($Uri.AbsolutePath -eq '/__shema_health') {
                $Body = [System.Text.Encoding]::UTF8.GetBytes('{"status":"ok","app":"Shema"}')
                Send-Response $Stream 200 'application/json; charset=utf-8' $Body ($Method -eq 'HEAD')
                continue
            }
            $Relative = [System.Uri]::UnescapeDataString($Uri.AbsolutePath.TrimStart('/'))
            if ([string]::IsNullOrWhiteSpace($Relative)) { $Relative = 'index.html' }
            $Candidate = [System.IO.Path]::GetFullPath((Join-Path $Root $Relative))
            if (-not $Candidate.StartsWith($RootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -and $Candidate -ne (Join-Path $Root 'index.html')) {
                $Body = [System.Text.Encoding]::UTF8.GetBytes('Forbidden')
                Send-Response $Stream 403 'text/plain; charset=utf-8' $Body ($Method -eq 'HEAD')
                continue
            }
            if (Test-Path -LiteralPath $Candidate -PathType Container) { $Candidate = Join-Path $Candidate 'index.html' }
            if (-not (Test-Path -LiteralPath $Candidate -PathType Leaf)) {
                $Body = [System.Text.Encoding]::UTF8.GetBytes('Not found')
                Send-Response $Stream 404 'text/plain; charset=utf-8' $Body ($Method -eq 'HEAD')
                continue
            }
            $Extension = [System.IO.Path]::GetExtension($Candidate).ToLowerInvariant()
            $ContentType = switch ($Extension) {
                '.html' { 'text/html; charset=utf-8' }
                '.css' { 'text/css; charset=utf-8' }
                '.js' { 'application/javascript; charset=utf-8' }
                '.json' { 'application/json; charset=utf-8' }
                '.svg' { 'image/svg+xml' }
                '.png' { 'image/png' }
                '.jpg' { 'image/jpeg' }
                '.jpeg' { 'image/jpeg' }
                '.webp' { 'image/webp' }
                '.ico' { 'image/x-icon' }
                '.woff' { 'font/woff' }
                '.woff2' { 'font/woff2' }
                '.txt' { 'text/plain; charset=utf-8' }
                default { 'application/octet-stream' }
            }
            $Body = [System.IO.File]::ReadAllBytes($Candidate)
            Send-Response $Stream 200 $ContentType $Body ($Method -eq 'HEAD')
        } catch {
            Add-Content -LiteralPath $LogFile -Value "[$(Get-Date -Format o)] Request error: $($_.Exception.Message)"
        } finally {
            if ($Client) { $Client.Close() }
        }
    }
} catch {
    Add-Content -LiteralPath $LogFile -Value "[$(Get-Date -Format o)] Server error: $($_.Exception.Message)"
} finally {
    if ($Listener) { $Listener.Stop() }
    if (Test-Path -LiteralPath $PidFile) { Remove-Item -LiteralPath $PidFile -Force -ErrorAction SilentlyContinue }
}
