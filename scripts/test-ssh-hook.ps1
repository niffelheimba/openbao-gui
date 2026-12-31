# Offline regression check. Mock the registry, home and executable. Never connect.
$ErrorActionPreference='Stop'
$root=New-Item -Type Directory -Path (Join-Path $env:TEMP "ssh-test-$([guid]::NewGuid())") -Force
try {
    $source=Get-Content "$PSScriptRoot/Enable-PivSsh.ps1" -Raw
    $source=$source.Replace("[Environment]::GetFolderPath('UserProfile')",'$root.FullName')
    if ($source -match 'GetFolderPath|\$env:USERPROFILE') {throw 'Refusing to test on the live profile'}
    $install=[scriptblock]::Create($source)
    function Get-ItemProperty { param($LiteralPath) return @{AutoRenew=1;Endpoint='https://issuer.invalid/v1/enroll';CA='test'} }
    $program=Join-Path $root 'openbao-certificate-client.exe'
    $stub=Join-Path $root 'result.cmd'
    New-Item -ItemType File $program |Out-Null
    $config=Join-Path $root '.ssh/config'
    [IO.Directory]::CreateDirectory((Split-Path $config))|Out-Null
    $prior="Host other.invalid`n    User unchanged`n"
    [IO.File]::WriteAllText($config,$prior)
    $argsForPilot=@{Principal='pilot';Hosts=@('pilot.invalid','*.lab.invalid');Client=$program;TrustedHostKeys=@('SHA256:'+('A'*43))}
    & $install @argsForPilot
    & $install @argsForPilot
    $pinFile=Join-Path $root '.ssh/northlake-piv-hosts.sha256'
    if (([IO.File]::ReadAllText($pinFile)).Trim() -cne ('SHA256:'+('A'*43))) {throw 'Host pin missing'}
    $copy=Join-Path $root 'test.config'
    $rendered=[IO.File]::ReadAllText($config).Replace('openbao-certificate-client.exe','result.cmd')
    if (!$rendered.Contains('result.cmd --connect-ssh pilot 9a') -or !$rendered.EndsWith($prior)) { throw 'Default connect-time prompt missing, or unrelated config changed' }
    Set-Content $copy $rendered -Encoding ascii
    foreach($status in 0,1){
        [IO.File]::WriteAllText($stub,"@exit /b $status")
        foreach($alias in 'pilot.invalid','box.lab.invalid','other.invalid'){
            $result=(& "$env:SystemRoot/System32/OpenSSH/ssh.exe" -F $copy -G $alias 2>&1) -join "`n"
            if ($LASTEXITCODE) {throw 'OpenSSH config parse failed'}
            if ($alias -eq 'other.invalid') {
                if ($result -notmatch '(?m)^user unchanged\s*$' -or $result -match '9a-cert.pub'){throw 'Unexpected match'}
            } elseif ($result -notmatch '(?m)^identityagent //\./pipe/northlake-piv-ssh-v1\s*$') {
                throw 'Pilot agent not pinned'
            } elseif (!$status){
                if ($result -notmatch '(?m)^pubkeyauthentication (true|yes)\s*$' -or $result -notmatch '9a-cert.pub'){ throw 'Successful hook did not select SSH certificate' }
            } elseif ($result -notmatch '(?m)^pubkeyauthentication (false|no)\s*$' -or $result -match '9a-cert.pub') {throw 'Renewal failure did not block authentication'}
        }
    }
    & $install @argsForPilot -Slot 9d
    $split = [IO.File]::ReadAllText($config)
    if (!$split.Contains('--connect-ssh pilot 9d') -or !$split.Contains('9d-cert.pub') -or $split.Contains('9a-cert.pub') -or !$split.EndsWith($prior)) {
        throw 'Slot selection or prompt hook missing'
    }
    & $install @argsForPilot
    $leading = "Host unrelated-before.invalid`r`n    User keep`r`n"
    [IO.File]::WriteAllText($config, $leading + [IO.File]::ReadAllText($config))
    & $install -UseDedicatedSshKey -Client $program
    $migrated = [IO.File]::ReadAllText($config)
    if (!$migrated.StartsWith($leading) -or !$migrated.EndsWith($prior) -or
        !$migrated.Contains('--connect-ssh pilot 9d') -or !$migrated.Contains('9d-cert.pub') -or
        $migrated.Contains('9a-cert.pub') -or
        ([IO.File]::ReadAllText($pinFile)).Trim() -cne ('SHA256:'+('A'*43))) {
        throw 'Dedicated-slot switch changed unrelated config or host pins.'
    }
    & $install @argsForPilot -Slot 9d -ManualUnlock
    if (![IO.File]::ReadAllText($config).Contains('--check-ssh pilot 9d')) { throw 'Manual-only preflight missing' }
    & $install -Remove
    if ([IO.File]::ReadAllText($config) -cne ($leading + $prior)){throw 'Rollback failed'}
    Write-Host 'Windows SSH hook checks passed'
} finally {
    Remove-Item -LiteralPath $root.FullName -Recurse -Force
}
