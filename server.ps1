$port = 8080
$root = Join-Path $PSScriptRoot "out"

if (!(Test-Path $root)) {
    Write-Host "ERROR: 'out' folder not found!" -ForegroundColor Red
    Write-Host "Run the batch file from the correct folder." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host ""
Write-Host "  ==========================================" -ForegroundColor Yellow
Write-Host "     Happy Birthday Vishal!" -ForegroundColor Yellow
Write-Host "" -ForegroundColor Yellow
Write-Host "  Open: http://localhost:$port" -ForegroundColor Yellow
Write-Host "  Close this window to stop the server" -ForegroundColor Yellow
Write-Host "  ==========================================" -ForegroundColor Yellow
Write-Host ""

Start-Process "http://localhost:$port"

$mime = @{
    '.html' = 'text/html'
    '.js'   = 'application/javascript'
    '.css'  = 'text/css'
    '.json' = 'application/json'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.gif'  = 'image/gif'
    '.svg'  = 'image/svg+xml'
    '.ico'  = 'image/x-icon'
    '.woff' = 'font/woff'
    '.woff2'= 'font/woff2'
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response

        $path = $req.Url.AbsolutePath.TrimStart('/')
        if ($path -eq '') { $path = 'index.html' }
        $fullPath = Join-Path $root $path

        if (Test-Path $fullPath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
            if ($mime.ContainsKey($ext)) {
                $res.ContentType = $mime[$ext]
            } else {
                $res.ContentType = 'application/octet-stream'
            }
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
        }
        $res.Close()
    }
} catch {
    # stopped
}

$listener.Stop()
