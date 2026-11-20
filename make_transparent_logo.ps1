Add-Type -AssemblyName System.Drawing
$file = (Get-Item 'logo\WhatsApp Image 2026-08-26 at 11.00.39.jpeg').FullName
$src = [System.Drawing.Bitmap]::FromFile($file)

# Logo bounds with a small margin
$cropX = 110
$cropY = 625
$cropW = 410
$cropH = 150

$outBmp = New-Object System.Drawing.Bitmap $cropW, $cropH, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

for ($y = 0; $y -lt $cropH; $y++) {
  for ($x = 0; $x -lt $cropW; $x++) {
    $srcX = $cropX + $x
    $srcY = $cropY + $y
    $c = $src.GetPixel($srcX, $srcY)

    # Calculate brightness / max channel
    $maxCh = [Math]::Max($c.R, [Math]::Max($c.G, $c.B))
    
    # Smooth thresholding for crisp anti-aliased edges
    if ($maxCh -le 25) {
      # Pure transparent
      $outBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
    } elseif ($maxCh -ge 70) {
      # Fully opaque, preserve exact color (white text, gold accent)
      $outBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $c.R, $c.G, $c.B))
    } else {
      # Smooth transition alpha for anti-aliasing
      $alpha = [int](($maxCh - 25) / 45.0 * 255.0)
      $outBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, $c.R, $c.G, $c.B))
    }
  }
}

$destPath = (Join-Path (Get-Location) 'logo\cosnova-logo-transparent.png')
$outBmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)

$outBmp.Dispose()
$src.Dispose()
Write-Host "Created transparent logo at: $destPath"
