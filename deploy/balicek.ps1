# Připraví balíček Šuplíku k nahrání na libovolný webový server (statické soubory).
# Použití:  powershell -ExecutionPolicy Bypass -File deploy\balicek.ps1
# Výsledek: dist\suplik-<verze>\ (složka) a dist\suplik-<verze>.zip – obsah nahrát do kořene (pod)domény.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$version = (Select-String -Path (Join-Path $root 'app.js') -Pattern "const VERSION = '([^']+)'").Matches[0].Groups[1].Value
$out = Join-Path $root "dist\suplik-$version"
if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force (Join-Path $out 'icons') | Out-Null

$files = 'index.html', 'app.js', 'app.css', 'config.js', 'sw.js', 'manifest.json', '.htaccess'
foreach ($f in $files) { Copy-Item (Join-Path $root $f) $out }
Copy-Item (Join-Path $root 'icons\*.png') (Join-Path $out 'icons')

# kontrola: nová kopie nesmí mít vyplněné movedTo (to patří jen do staré kopie)
if (Select-String -Path (Join-Path $out 'config.js') -Pattern "movedTo:\s*'[^']+'" -Quiet) {
  Write-Warning "config.js má vyplněné movedTo – v nové kopii ho vymažte, jinak bude uživatele posílat pryč."
}

$zip = "$out.zip"
if (Test-Path $zip) { Remove-Item -Force $zip }
# ZIP ručně: Compress-Archive ve Windows PowerShell píše cesty se zpětným lomítkem a vynechává .htaccess
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z = [System.IO.Compression.ZipFile]::Open($zip, 'Create')
foreach ($f in Get-ChildItem $out -Recurse -File -Force) {
  $name = $f.FullName.Substring($out.Length + 1).Replace('\', '/')
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z, $f.FullName, $name) | Out-Null
}
$z.Dispose()
"Balíček verze $version připraven: $zip"
