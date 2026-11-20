param(
    [int]$Port = 8080
)

$root = $PSScriptRoot
if (-not $root) { $root = (Get-Location).Path }

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".pdf"  = "application/pdf"
    ".json" = "application/json"
    ".webp" = "image/webp"
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
$listener.Start()

Write-Output "=========================================================="
Write-Output "  COSNOVA LIMITED - PREVIEW SERVER STARTED"
Write-Output "=========================================================="
Write-Output "  PC Link:     http://localhost:$Port"
Write-Output "  Phone Link:  http://192.168.86.24:$Port"
Write-Output "=========================================================="

$invalidChars = [System.IO.Path]::GetInvalidPathChars()

while ($true) {
    try {
        $client = $listener.AcceptTcpClient()
    } catch {
        break
    }

    try {
        $stream = $client.GetStream()
        $buffer = New-Object byte[] 8192
        $bytesRead = $stream.Read($buffer, 0, $buffer.Length)

        if ($bytesRead -gt 0) {
            $requestText = [System.Text.Encoding]::UTF8.GetString($buffer, 0, $bytesRead)
            $firstLine = $requestText.Split([char]10)[0].Trim()
            $tokens = $firstLine.Split(" ")

            if ($tokens.Length -ge 2) {
                $rawUri = $tokens[1].Split("?")[0].Split("#")[0]
                $rawPath = [System.Uri]::UnescapeDataString($rawUri)

                if ($rawPath -eq "/" -or [string]::IsNullOrWhiteSpace($rawPath)) {
                    $rawPath = "/index.html"
                }

                # Clean invalid characters
                $cleanPath = $rawPath
                foreach ($c in $invalidChars) {
                    $cleanPath = $cleanPath.Replace([string]$c, "")
                }

                $cleanRelPath = $cleanPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
                $filePath = [System.IO.Path]::Combine($root, $cleanRelPath)

                if ([System.IO.File]::Exists($filePath)) {
                    $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                    $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                    $fileBytes = [System.IO.File]::ReadAllBytes($filePath)

                    $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($fileBytes.Length)`r`nAccess-Control-Allow-Origin: *`r`nConnection: close`r`n`r`n"
                    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)

                    $stream.Write($headerBytes, 0, $headerBytes.Length)
                    $stream.Write($fileBytes, 0, $fileBytes.Length)
                } else {
                    $notFound = [System.Text.Encoding]::UTF8.GetBytes("<!DOCTYPE html><html><body><h2>404 Not Found</h2><p>$rawPath</p></body></html>")
                    $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/html; charset=utf-8`r`nContent-Length: $($notFound.Length)`r`nConnection: close`r`n`r`n"
                    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)

                    $stream.Write($headerBytes, 0, $headerBytes.Length)
                    $stream.Write($notFound, 0, $notFound.Length)
                }
            }
            $stream.Flush()
        }
    } catch {
        # Catch individual request errors so server keeps running 24/7
    } finally {
        try { $client.Close() } catch {}
    }
}

try { $listener.Stop() } catch {}
