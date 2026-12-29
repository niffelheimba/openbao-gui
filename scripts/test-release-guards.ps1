$ErrorActionPreference = 'Stop'
$folder = New-Item -ItemType Directory -Path (Join-Path (Resolve-Path "$PSScriptRoot/..") ([guid]::NewGuid().ToString()))
function Reject([scriptblock]$Action, [string]$Expected) {
    try { & $Action } catch {
        if ($_.Exception.Message -match $Expected) { return }
        throw
    }
    throw "Guard accepted invalid input: $Expected"
}
try {
    Reject { & "$PSScriptRoot/build-installer.ps1" -Mode Release -SkipTests } 'Release requires'
    Reject { & "$PSScriptRoot/build-installer.ps1" -Mode Release -SkipChecksum } 'Release requires'
    Reject { & "$PSScriptRoot/write-checksums.ps1" -BundleDirectory $folder.FullName } 'exactly one'
    $fixture = Join-Path $folder.FullName 'sample.exe'
    Set-Content $fixture 'synthetic file'
    Reject { & "$PSScriptRoot/verify-candidate.ps1" -BundleDirectory $folder.FullName } 'clean NSIS'
    & "$PSScriptRoot/write-checksums.ps1" -BundleDirectory $folder.FullName
    Add-Content $fixture 'modified'
    Reject { & "$PSScriptRoot/verify-candidate.ps1" -BundleDirectory $folder.FullName } 'checksum or installer'
    $path = Join-Path $folder.FullName 'test.json'
    $config = Get-Content "$PSScriptRoot/../src-tauri/resources/deployment.json" -Raw | ConvertFrom-Json
    $config.configured = $false
    $config | ConvertTo-Json -Depth 30 | Set-Content $path
    Reject { & "$PSScriptRoot/assert-release-config.ps1" -Configuration $path } 'unconfigured'
    $config.configured = $true
    $config.openbao.address = 'https://test.local'
    $config.roots[0].sha256 = 'REPLACE_WITH'
    $config | ConvertTo-Json -Depth 30 | Set-Content $path
    Reject { & "$PSScriptRoot/assert-release-config.ps1" -Configuration $path } 'placeholder'
    Write-Host 'Candidate rejection tests passed.'
} finally {
    Remove-Item -LiteralPath $folder.FullName -Recurse -Force
}
