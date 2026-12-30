[CmdletBinding()]
param()
$ErrorActionPreference='Stop'
$identity=[Security.Principal.WindowsIdentity]::GetCurrent().Name
$name='Northlake-PIV-Leaf-Renewal'
$runner=@'
$ErrorActionPreference='Stop'
$paths=@("$env:ProgramFiles\PowerShell\7\pwsh.exe")
$paths+=@(Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*'|Sort-Object Version -Descending|ForEach-Object {
    Join-Path $_.InstallLocation 'dependencies\native\powershell\pwsh.exe'
})
foreach($path in $paths){
    if(!(Test-Path -LiteralPath $path -PathType Leaf)){continue}
    $sig=Get-AuthenticodeSignature -LiteralPath $path
    if($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notlike 'CN=Microsoft Corporation,*'){continue}
    & $path -NoLogo -NonInteractive -NoProfile -File "$env:LOCALAPPDATA\Northlake\PivRenewal\Renew-PivLeaf.ps1"
    exit $LASTEXITCODE
}
exit 2
'@
$command=$runner.Replace('"','\"')
$action=New-ScheduledTaskAction -Execute "$env:windir\System32\WindowsPowerShell\v1.0\powershell.exe" -Argument "-NonInteractive -NoLogo -NoProfile -WindowStyle Hidden -Command `"$command`""
$principal=New-ScheduledTaskPrincipal -UserId $identity -LogonType Interactive -RunLevel Limited
$triggers=@((New-ScheduledTaskTrigger -Daily -At '12:18pm'),(New-ScheduledTaskTrigger -AtLogOn -User $identity))
$settings=New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 3) -RestartCount 3 -RestartInterval (New-TimeSpan -Hours 1)
Register-ScheduledTask -TaskName $name -Principal $principal -Action $action -Settings $settings -Trigger $triggers -Description 'Renew the public Windows PIV client certificate when ten days remain. No card writes.' -ErrorAction Stop|Out-Null
Start-ScheduledTask -TaskName $name
