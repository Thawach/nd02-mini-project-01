# Run from the extracted kit directory. No install, flash, pull, or source edits.
$ErrorActionPreference = 'Stop'
$source = 'D:\Traning\ND2026\hardware-interface-workshop'
$root = $PSScriptRoot
$pin = 'cfd2302'
if (!(Test-Path (Join-Path $source 'web-app\node_modules\protobufjs'))) { throw 'Existing web-app dependencies missing. Stop; do not reinstall automatically.' }
if (!(Test-Path (Join-Path $source 'web-app\node_modules\vite-plus'))) { throw 'Existing vite-plus dependency missing.' }
$commit = git -C $source rev-parse --verify "$pin^{commit}"
if ($LASTEXITCODE -ne 0 -or !$commit) { throw 'Pinned Git commit is not available locally.' }
$targets = @('sdk','codecs','package.json','package-lock.json','vite-env.d.ts','node_modules')
foreach ($name in $targets) { if (Test-Path (Join-Path $root $name)) { throw "Destination already exists: $name. Inspect before continuing; no overwrite." } }
$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('nd02-dashboard-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  $zip = Join-Path $tmp 'source.zip'
  git -C $source archive --format=zip "--output=$zip" $commit -- web-app/sdk web-app/package.json web-app/package-lock.json web-app/vite-env.d.ts demos/src/lib/wire/battery.ts demos/src/lib/wire/imu.ts demos/src/lib/wire/key.ts demos/src/lib/wire/time.ts
  if ($LASTEXITCODE -ne 0) { throw 'git archive failed.' }
  $extract = Join-Path $tmp 'source'
  Expand-Archive -LiteralPath $zip -DestinationPath $extract
  $web = Join-Path $extract 'web-app'
  $wire = Join-Path $extract 'demos\src\lib\wire'
  foreach ($name in @('sdk','package.json','package-lock.json','vite-env.d.ts')) { if (!(Test-Path (Join-Path $web $name))) { throw "Missing pinned file: $name" } }
  foreach ($name in @('battery.ts','imu.ts','key.ts','time.ts')) { if (!(Test-Path (Join-Path $wire $name))) { throw "Missing pinned codec: $name" } }
  Copy-Item (Join-Path $web 'sdk') -Destination (Join-Path $root 'sdk') -Recurse
  foreach ($name in @('package.json','package-lock.json','vite-env.d.ts')) { Copy-Item (Join-Path $web $name) -Destination (Join-Path $root $name) }
  $codecs = Join-Path $root 'codecs'
  New-Item -ItemType Directory -Path $codecs | Out-Null
  foreach ($name in @('battery.ts','imu.ts','key.ts','time.ts')) { Copy-Item (Join-Path $wire $name) -Destination $codecs }
  New-Item -ItemType Junction -Path (Join-Path $root 'node_modules') -Target (Join-Path $source 'web-app\node_modules') | Out-Null
  Write-Output "Prepared instructor commit: $commit"
  Write-Output 'Existing dependencies linked; no install performed.'
  Get-ChildItem $root | Select-Object Name, Mode
} finally { Remove-Item -LiteralPath $tmp -Recurse -Force }
