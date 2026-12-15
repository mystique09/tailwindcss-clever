$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$build = Join-Path $root "build"
New-Item -ItemType Directory -Force -Path $build | Out-Null

Write-Host "[1/5] clever check src/api.clvr (type, ownership & termination check)"
clever check "$root\src\api.clvr"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[2/5] clever check cli/main.clvr (pure-Clever Io CLI)"
clever check "$root\cli\main.clvr"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[3/5] clever prove src/laws.clvr (SAT/LRAT kernel formal proofs)"
clever prove "$root\src\laws.clvr" -o "$build\laws.proofs.json"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[4/5] clever c + clever header -> build/tailwindcss.c & tailwindcss.h"
clever c "$root\src\api.clvr" -o "$build\tailwindcss.c"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
clever header "$root\src\api.clvr" -o "$build\tailwindcss.h"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "[5/5] clang -std=c11 -O2 -> build/tailwindcss-clever.exe"
clang -std=c11 -O2 -I"$build" "$build\tailwindcss.c" "$root\host\tw_cli.c" -o "$build\tailwindcss-clever.exe"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Built $build\tailwindcss-clever.exe successfully!"
Write-Host "Running built-in CleverLang self-test suite:"
& "$build\tailwindcss-clever.exe" --test
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
