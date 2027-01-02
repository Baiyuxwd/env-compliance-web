$ErrorActionPreference = 'Stop'
$port = 8765
$py = 'python'
$ip = Get-NetIPAddress -AddressFamily IPv4 |
  Where-Object { $_.IPAddress -notlike '127.*' -and $_.AddressState -eq 'Preferred' } |
  Select-Object -First 1 -ExpandProperty IPAddress
Write-Host ''
Write-Host "Local:  http://127.0.0.1:$port/index.html"
if ($ip) { Write-Host "LAN:    http://${ip}:${port}/index.html" }
Write-Host ''
Write-Host 'Keep this window open while sharing. Press Ctrl+C to stop.'
Write-Host 'If Windows Firewall prompts, allow access on Private networks.'
Write-Host ''
& $py -m http.server $port --bind 0.0.0.0
