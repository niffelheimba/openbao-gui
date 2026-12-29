[CmdletBinding()]
param(
    [string]$BundleDirectory
)

$ErrorActionPreference = "Stop"
if (-not $BundleDirectory) {
    $BundleDirectory = Join-Path $PSScriptRoot "..\target\release\bundle\nsis"
}
$resolved = (Resolve-Path -LiteralPath $BundleDirectory).Path
$workspace = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..")).Path
if (-not $resolved.StartsWith(($workspace + [IO.Path]::DirectorySeparatorChar), [StringComparison]::OrdinalIgnoreCase)) {
    throw "Bundle directory must remain inside the workspace."
}

$installers = @(Get-ChildItem -LiteralPath $resolved -Filter *.exe -File)
if ($installers.Count -ne 1) { throw "Expected exactly one installer in the bundle." }
$installers | ForEach-Object {
    $hash = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
    $line = "$hash  $($_.Name)`n"
    [IO.File]::WriteAllText("$($_.FullName).sha256", $line, [Text.UTF8Encoding]::new($false))
    Write-Host "$($_.Name): $hash"
}
