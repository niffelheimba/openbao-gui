[CmdletBinding()]
param([Parameter(Mandatory)][string]$BundleDirectory)
$ErrorActionPreference = "Stop"
$files = @(Get-ChildItem -LiteralPath $BundleDirectory -File)
$installer = @($files | Where-Object Extension -eq '.exe')
if ($installer.Count -ne 1 -or $files.Count -ne 2) { throw "Use a clean NSIS directory with one installer and checksum." }
$file = $installer[0]
$hash = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
$checksum = [IO.File]::ReadAllText("$($file.FullName).sha256").TrimEnd()
if ($checksum -cne "$hash  $($file.Name)") { throw "Incorrect checksum or installer name." }

$scanner = Join-Path $env:ProgramFiles 'Windows Defender\MpCmdRun.exe'
if (!(Get-MpComputerStatus).AntivirusEnabled) { throw 'Defender is unavailable.' }
& $scanner -Scan -ScanType 3 -File $file.FullName -DisableRemediation
if ($LASTEXITCODE -ne 0) { throw 'Installer scan failed.' }
$sbom = Join-Path $BundleDirectory 'candidate.cdx.json'
$workspace = (Resolve-Path "$PSScriptRoot/..").Path
$stage = New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))
try {
    foreach ($path in @('Cargo.lock','native-piv/packages.lock.json','ui/pnpm-lock.yaml','src-tauri/Northlake.Piv.exe')) {
        Copy-Item -LiteralPath (Join-Path $workspace $path) -Destination $stage.FullName
    }
    Copy-Item -LiteralPath $file.FullName -Destination $stage.FullName
    & syft scan "dir:$($stage.FullName)" -o "cyclonedx-json=$sbom"
    $scanExit = $LASTEXITCODE
} finally {
    Remove-Item -LiteralPath $stage.FullName -Recurse -Force
}
if ($scanExit -ne 0) { throw 'Bundle SBOM failed.' }
$inventory = Get-Content $sbom -Raw | ConvertFrom-Json
if (!$inventory.components) { throw 'Empty dependency inventory.' }
if ((Get-FileHash $file.FullName).Hash -ne $hash) { throw 'Installer changed during verification.' }
