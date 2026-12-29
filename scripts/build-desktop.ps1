# Rebuild the desktop-only renderer and self-contained Windows SDK helper.
$ErrorActionPreference = "Stop"
Push-Location (Join-Path $PSScriptRoot "..")
try {
    dotnet restore native-piv --locked-mode
    if ($LASTEXITCODE) { throw "PIV dependency restore failed" }
    dotnet publish native-piv -c Release --no-restore -o native-piv/bin/package
    if ($LASTEXITCODE) { throw "PIV helper publish failed" }
    Copy-Item native-piv/bin/package/Northlake.Piv.exe src-tauri/Northlake.Piv.exe -Force
    Push-Location ui
    try {
        pnpm install --frozen-lockfile --ignore-scripts --config.node-linker=hoisted
        if ($LASTEXITCODE) { throw "Desktop dependencies failed" }
        node node_modules/vite/bin/vite.js build
        if ($LASTEXITCODE) { throw "UI bundle failed" }
        node smoke.mjs
        if ($LASTEXITCODE) { throw "Desktop rendering smoke test failed" }
    } finally { Pop-Location }
    node --test scripts/piv-security.test.mjs
    if ($LASTEXITCODE) { throw "PIV regression checks failed" }
} finally { Pop-Location }
