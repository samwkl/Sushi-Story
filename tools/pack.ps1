# Puts every sprite into a few script files, so that opening the game asks the web server for a
# handful of files instead of thousands (GitHub Pages blocks a visitor who asks for too many: error 429).
# Run it after any picture in assets/sprites changes:  powershell -ExecutionPolicy Bypass -File tools/pack.ps1
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'assets\pack'
New-Item -ItemType Directory -Force $out | Out-Null
$utf8 = New-Object Text.UTF8Encoding $false
$limit = 2500000   # characters of picture data in one file
$packs = New-Object Collections.Generic.List[string]
$cur = New-Object Text.StringBuilder
$names = [IO.Directory]::GetFiles((Join-Path $root 'assets\sprites'), '*.png') | ForEach-Object { [IO.Path]::GetFileNameWithoutExtension($_) }
[Array]::Sort($names, [StringComparer]::Ordinal)
foreach ($n in $names) {
  $b = [Convert]::ToBase64String([IO.File]::ReadAllBytes("$root\assets\sprites\$n.png"))
  [void]$cur.Append("'$n':'data:image/png;base64,$b',`n")
  if ($cur.Length -ge $limit) { $packs.Add($cur.ToString()); [void]$cur.Clear() }
}
if ($cur.Length) { $packs.Add($cur.ToString()) }

$md5 = [Security.Cryptography.MD5]::Create()
$tags = @()
for ($i = 0; $i -lt $packs.Count; $i++) {
  $js = "Object.assign(window.SPRDATA=window.SPRDATA||{},{`n" + $packs[$i] + "});`n"
  [IO.File]::WriteAllText("$out\s$i.js", $js, $utf8)
  # the address changes only when the contents do, so phones keep what they already have
  $h = -join ($md5.ComputeHash($utf8.GetBytes($js))[0..3] | ForEach-Object { $_.ToString('x2') })
  $tags += "<script src=`"assets/pack/s$i.js?v=$h`" onload=`"bp(1)`" onerror=`"bp(0,this)`"></script>"
}
Get-ChildItem $out -Filter 's*.js' | Where-Object { [int]($_.BaseName.Substring(1)) -ge $packs.Count } | Remove-Item

$f = Join-Path $root 'index.html'
$s = [IO.File]::ReadAllText($f, $utf8)
$block = "<!-- packs -->`n" +
  '<div id="boot" style="position:fixed;inset:0;z-index:99999;background:#1c1412;color:#fff6e2;display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;font:700 16px sans-serif"><div>&#36617;&#20837;&#20013;&#8230; Loading</div><div style="width:220px;height:14px;border:3px solid #fff6e2"><i id="bootI" style="display:block;height:100%;width:0;background:#c4452f"></i></div></div>' + "`n" +
  # the bar moves one step per file; a file that could not be fetched is asked for again while the game runs
  '<script>var LOSTP=[],bpN=0;function bp(ok,t){if(!ok)LOSTP.push(t.getAttribute("src"));document.getElementById("bootI").style.width=(++bpN/' + $packs.Count + '*100)+"%"}</script>' + "`n" +
  ($tags -join "`n") + "`n<script>document.getElementById('boot').remove()</script>`n<!-- /packs -->"
$rx = [regex]'(?s)<!-- packs -->.*?<!-- /packs -->'
if (-not $rx.IsMatch($s)) { throw 'index.html has no <!-- packs --> block' }
[IO.File]::WriteAllText($f, $rx.Replace($s, { $block }, 1), $utf8)
"$($names.Count) pictures in $($packs.Count) files"
