# Optional, current user only. This never starts or stops an agent in this session.
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory, ParameterSetName='Enable')][string]$AgentPath,
    [Parameter(Mandatory, ParameterSetName='Enable')][ValidatePattern('^[0-9a-fA-F]{64}$')][string]$ExpectedSha256,
    [Parameter(Mandatory, ParameterSetName='Disable')][switch]$Disable
)
$ErrorActionPreference = 'Stop'
$run = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$name = 'NorthlakePivAgent'
$current = (Get-ItemProperty -LiteralPath $run).$name
if ($Disable) {
    if ($current -and $PSCmdlet.ShouldProcess($name, 'Remove sign-in entry')) {
        Remove-ItemProperty -LiteralPath $run -Name $name
    }
    return
}
$file = Get-Item -LiteralPath $AgentPath
if ($file.Name -ine 'WinCryptSSHAgent.exe' -or $file.FullName -notmatch '^[A-Za-z]:\\' -or $file.FullName.Contains('%')) {
    throw 'Select a local WinCryptSSHAgent.exe.'
}
if ((Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash -ne $ExpectedSha256) {
    throw 'Agent hash differs from the trusted release.'
}
$command = '"' + $file.FullName + '"'
if ($current -eq $command) { return }
if ($current) { throw 'Existing startup entry differs. Review before replacing.' }
if ($PSCmdlet.ShouldProcess($file.FullName, 'Start SSH agent at Windows sign-in')) {
    New-ItemProperty -LiteralPath $run -Name $name -Value $command -PropertyType String | Out-Null
}
