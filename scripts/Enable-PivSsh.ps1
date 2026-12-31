# Run once as the target Windows user, after configuring the machine issuer policy.
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory,ParameterSetName="Add")][ValidatePattern('^[a-z_][a-z0-9_-]{0,62}$')][string]$Principal,
    [Parameter(Mandatory,ParameterSetName="Add")][string[]]$Hosts,
    [Parameter(ParameterSetName="Add")][string[]]$TrustedHostKeys,
    [ValidateSet("9a","9d")][string]$Slot="9a",
    [Parameter(ParameterSetName="Add")][switch]$PromptOnConnect,
    [Parameter(ParameterSetName="Add")][switch]$ManualUnlock,
    [Parameter(ParameterSetName="Add")][string]$Client = "$env:LOCALAPPDATA\OpenBao Certificate Client\openbao-certificate-client.exe",
    [Parameter(Mandatory,ParameterSetName="Remove")][switch]$Remove
)

$ErrorActionPreference = 'Stop'
$folder = Join-Path ([Environment]::GetFolderPath('UserProfile')) '.ssh'
$config = Join-Path $folder 'config'
$begin = '# BEGIN Northlake PIV SSH'
$end = '# END Northlake PIV SSH'
$utf8 = [Text.UTF8Encoding]::new($false,$true)
$old = ''
if (Test-Path -LiteralPath $config) {
    if ((Get-Item -LiteralPath $config -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw 'Refusing to modify a linked SSH configuration.'
    }
    $old = [IO.File]::ReadAllText($config, $utf8)
}
$rest = $old
if ($old.Contains($begin) -or $old.Contains($end)) {
    if (!$old.StartsWith("$begin`r`n") -or $old.Split([string[]]@($begin),[StringSplitOptions]::None).Length -ne 2 -or
        $old.Split([string[]]@($end),[StringSplitOptions]::None).Length -ne 2) {
        throw 'Existing PIV configuration is ambiguous. Inspect your SSH config before continuing.'
    }
    $index = $old.IndexOf("$end`r`n")
    if ($index -lt 0) { throw 'Missing end marker.' }
    $rest = $old.Substring($index + $end.Length + 2)
}

if ($Remove) {
    $next = $rest
} else {
    if ($Principal -ceq 'root' -or $Principal -cnotmatch '^[a-z_][a-z0-9_-]{0,62}$' -or !$Hosts.Count) { throw 'Invalid SSH principal or hosts.' }
    foreach ($name in $Hosts) {
        if ($name -notmatch '^(\*\.)?[a-zA-Z0-9][a-zA-Z0-9._-]{0,251}$') {
            throw 'Use exact host aliases, IP addresses or a trusted suffix such as *.lab.example.test.'
        }
    }
    $exe = (Resolve-Path -LiteralPath $Client).Path.Replace('\','/')
    if ($exe -cnotmatch '^[A-Za-z]:/[A-Za-z0-9 _./-]+/openbao-certificate-client\.exe$') { throw 'Use a local desktop executable in a simple path.' }
    if ($exe.Contains(' ')) {
        # OpenSSH uses cmd.exe for this fixed Match command. Resolve the short
        # name of the directory only; keep the exact executable and verify it.
        $shell = New-Object -ComObject Scripting.FileSystemObject
        $short = $shell.GetFolder((Split-Path $exe)).ShortPath.Replace('\','/') + '/openbao-certificate-client.exe'
        if ($short -cnotmatch '^[A-Za-z]:/[A-Za-z0-9_~./-]+/openbao-certificate-client\.exe$' -or
            (Get-FileHash -LiteralPath $exe).Hash -ne (Get-FileHash -LiteralPath $short).Hash) {
            throw 'Set -Client to the same executable at a simple, space-free path.'
        }
        $exe = $short
    }
    $policy = Get-ItemProperty -LiteralPath 'HKLM:\SOFTWARE\Northlake\PivIssuer'
    if (!$policy.Endpoint -or !$policy.CA) { throw 'Configure the trusted issuer in 64-bit PowerShell first.' }
    $pinFile = Join-Path $folder 'northlake-piv-hosts.sha256'
    if (!$TrustedHostKeys -and (Test-Path -LiteralPath $pinFile)) {
        $TrustedHostKeys = @(Get-Content -LiteralPath $pinFile)
    }
    if (!$TrustedHostKeys -or $TrustedHostKeys.Count -gt 128) {throw 'Specify trusted SSH server fingerprints with -TrustedHostKeys. Verify them first.'}
    foreach ($hash in $TrustedHostKeys) {
        if ($hash -cnotmatch '^SHA256:[a-zA-Z0-9+/]{43}$'){throw 'Expected a SHA256 OpenSSH host fingerprint.'}
    }
    $pattern = $Hosts -join ','
    # system() on Windows runs the static Match command via cmd.exe.
    # No hostname or remote command is interpolated into the exec argument.
    if ($ManualUnlock -and $PromptOnConnect) { throw 'Choose either automatic prompting or -ManualUnlock.' }
    $hook = if ($ManualUnlock) { "--check-ssh $Principal $Slot" } else { "--connect-ssh $Principal $Slot" }
    $block = @(
        $begin
        "Host $($Hosts -join ' ')"
        "    User $Principal"
        '    PreferredAuthentications publickey'
        '    PasswordAuthentication no'
        '    KbdInteractiveAuthentication no'
        '    ForwardAgent no'
        '    HostKeyAlgorithms ssh-ed25519'
        '    IdentitiesOnly yes'
        '    IdentityAgent //./pipe/northlake-piv-ssh-v1'
        '    AddKeysToAgent no'
        '    ControlMaster no'
        '    ControlPath none'
        '    PubkeyAcceptedAlgorithms ecdsa-sha2-nistp256-cert-v01@openssh.com,rsa-sha2-512-cert-v01@openssh.com,rsa-sha2-256-cert-v01@openssh.com'
        "Match originalhost $pattern user $Principal exec `"$exe $hook`""
        '    PubkeyAuthentication yes'
        "    IdentityFile ~/.ssh/northlake-$Slot-cert.pub"
        "Match originalhost $pattern"
        '    PubkeyAuthentication no'
        'Match all'
        $end
    )
    $next = ($block -join "`r`n") + "`r`n" + $rest
}

$writePins = !$Remove -and (!(Test-Path -LiteralPath $pinFile) -or
    (Get-Content -LiteralPath $pinFile -Raw).Trim() -cne ($TrustedHostKeys -join "`r`n"))
if ($next -ceq $old -and !$writePins) { return }
if (!$PSCmdlet.ShouldProcess($config, 'Update only the managed PIV SSH block')) { return }
[IO.Directory]::CreateDirectory($folder) | Out-Null
$temp = Join-Path $folder ([guid]::NewGuid().ToString())
try {
    if($writePins){
        $pinStage = Join-Path $folder ([guid]::NewGuid().ToString())
        try {
            [IO.File]::WriteAllLines($pinStage,[string[]]$TrustedHostKeys,[text.encoding]::ASCII)
            if(Test-Path -LiteralPath $pinFile){
                if((Get-Item -LiteralPath $pinFile -Force).Attributes -band [io.fileattributes]::ReparsePoint){throw "Linked host pin file"}
                [IO.File]::Replace($pinStage,$pinFile,"$pinFile.before-$([guid]::NewGuid())")
            }else{[IO.File]::Move($pinStage,$pinFile)}
        }finally{if(Test-Path -LiteralPath $pinStage){[io.file]::Delete($pinStage)}}
    }
    [IO.File]::WriteAllText($temp,$next,$utf8)
    if (Test-Path -LiteralPath $config) {
        if ([IO.File]::ReadAllText($config,$utf8) -cne $old) {throw 'SSH configuration changed. Retry.'}
        $backup = "$config.before-piv-$([guid]::NewGuid())"
        Set-Acl -LiteralPath $temp -AclObject (Get-Acl -LiteralPath $config)
        [IO.File]::Replace($temp,$config,$backup)
        Write-Host "Prior configuration saved to $backup"
    } else {
        [IO.File]::Move($temp,$config)
    }
} finally {
    if (Test-Path -LiteralPath $temp) {Remove-Item -LiteralPath $temp -Force}
}
Write-Host "Updated $config"
