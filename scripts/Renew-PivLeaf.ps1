# Windows PowerShell 5.1. Interactive user task, no PIN collection or card writes.
[CmdletBinding()]
param([switch]$ForceRenew)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$dir = $PSScriptRoot
$cfg = Get-Content "$dir/leaf.json" -Raw | ConvertFrom-Json
$origin = 'https://secrets.cloud.northlake.dev/v1'
$store = [Security.Cryptography.X509Certificates.X509Store]::new('My','CurrentUser')
$guard = [IO.File]::Open("$dir/renew.lock",'OpenOrCreate','ReadWrite','None')
function Leaf([string]$pem) {
    $raw = [Convert]::FromBase64String(($pem -replace '-----[^-]+-----','').Trim())
    [Security.Cryptography.X509Certificates.X509Certificate2]::new($raw)
}
function Send([string]$path,$data,$headers) {
    $json = ConvertTo-Json -InputObject $data -Compress
    (Invoke-RestMethod -Method Post -Uri "$origin/$path" -Headers $headers -ContentType 'application/json' -Body $json -TimeoutSec 20 -MaximumRedirection 0)
}
function Serial($leaf) {
    [bigint]::Parse('0'+$leaf.SerialNumber,[Globalization.NumberStyles]::HexNumber).ToString()
}
function Extension($leaf,$oid) {
    $ext = @($leaf.Extensions | Where-Object {$_.Oid.Value -eq $oid})
    if($ext.Count -ne 1){throw 'Expected one certificate extension'}
    [Convert]::ToBase64String($ext[0].RawData)
}
function WritePublic($name,$value) {
    $tmp = "$name.$([guid]::NewGuid()).new"
    try {
        [IO.File]::WriteAllText($tmp,$value,[Text.Encoding]::ASCII)
        if(Test-Path -LiteralPath $name){[IO.File]::Replace($tmp,$name,"$tmp.previous")}
        else{[IO.File]::Move($tmp,$name)}
    } finally {
        foreach($f in $tmp,"$tmp.previous"){if(Test-Path -LiteralPath $f){[IO.File]::Delete($f)}}
    }
}
try {
    $anchor = Leaf $cfg.original
    $ca = Leaf $cfg.ca
    $store.Open('ReadWrite')
    $all = @($store.Certificates | Where-Object {
        $_.Issuer -ceq $anchor.Issuer -and $_.Subject -ceq $anchor.Subject -and
        $_.HasPrivateKey -and $_.GetPublicKeyString() -ceq $anchor.GetPublicKeyString()
    } | Sort-Object NotAfter -Descending)
    if(!$all.Count){throw 'Missing Windows smart-card association'}
    $old = $all[0]
    if(!$ForceRenew -and $old.NotAfter -gt (Get-Date).AddDays(10)){
        Write-Output 'Windows leaf is current'
        return
    }
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class CardLink {
    [DllImport("crypt32.dll", SetLastError=true)]
    static extern bool CertGetCertificateContextProperty(IntPtr cert,uint id,IntPtr data,ref uint size);
    [DllImport("crypt32.dll", SetLastError=true)]
    static extern bool CertSetCertificateContextProperty(IntPtr cert,uint id,uint flags,IntPtr data);
    public static void Bind(IntPtr previous, IntPtr next) {
        uint size=0;
        if (!CertGetCertificateContextProperty(previous,2,IntPtr.Zero,ref size) || size<32 || size>65536)
            throw new InvalidOperationException("Missing provider");
        IntPtr data=Marshal.AllocHGlobal((int)size);
        try {
            if(!CertGetCertificateContextProperty(previous,2,data,ref size) ||
               Marshal.PtrToStringUni(Marshal.ReadIntPtr(data,IntPtr.Size))!="Microsoft Smart Card Key Storage Provider" ||
               Marshal.ReadInt32(data,IntPtr.Size*2+8)!=0 ||
               !CertSetCertificateContextProperty(next,2,0,data))
                throw new InvalidOperationException("Smart card association failed");
        } finally { Marshal.FreeHGlobal(data); }
    }
}
'@
    $cred = [Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect(
        [IO.File]::ReadAllBytes("$dir/identity.dpapi"),$null,'CurrentUser')) | ConvertFrom-Json
    $auth = (Send 'auth/piv-pilot/login' $cred @{}).auth
    if($auth.policies.Count -ne 1 -or $auth.policies[0] -ne 'piv-renew-desktop' -or
       $auth.lease_duration -le 0 -or $auth.lease_duration -gt 120){throw 'Unexpected access'}
    $result = Send 'pki_piv_pilot/sign/pilot-mtls' $cfg.request @{'X-Vault-Token'=$auth.client_token}
    $next = Leaf $result.data.certificate
    if($next.Subject -cne $anchor.Subject -or $next.Issuer -cne $anchor.Issuer -or
       $next.GetPublicKeyString() -cne $anchor.GetPublicKeyString() -or
       $next.NotAfter -lt (Get-Date).AddDays(25) -or $next.NotBefore -gt (Get-Date) -or
       $next.Thumbprint -eq $old.Thumbprint){throw 'Wrong leaf'}
    foreach($oid in '2.5.29.17','2.5.29.37','2.5.29.15'){
        if((Extension $next $oid) -cne (Extension $anchor $oid)){throw 'Identity or purpose changed'}
    }
    if(@($next.Extensions|Where-Object {$_.Oid.Value -eq '2.5.29.19' -and $_.CertificateAuthority}).Count){throw 'CA leaf rejected'}
    $chain = New-Object Security.Cryptography.X509Certificates.X509Chain
    $chain.ChainPolicy.RevocationMode = 'NoCheck'
    $chain.ChainPolicy.VerificationFlags = 'AllowUnknownCertificateAuthority'
    [void]$chain.ChainPolicy.ExtraStore.Add($ca)
    [void]$chain.ChainPolicy.ApplicationPolicy.Add([Security.Cryptography.Oid]::new('1.3.6.1.5.5.7.3.2'))
    if(!$chain.Build($next) -or $chain.ChainElements.Count -ne 2 -or
       $chain.ChainElements[1].Certificate.Thumbprint -ne $ca.Thumbprint){throw 'Chain validation failed'}
    $list = "$env:USERPROFILE\.ssh\northlake-9a-wincrypt.txt"
    $current = "$env:USERPROFILE\.ssh\northlake-9a-cert.pub"
    $previous = [IO.File]::ReadAllText($list)
    $oldId = Serial $old
    $newId = Serial $next
    $cardId = $cfg.cardId
    if((($previous -split '\s+' | Where-Object {$_} | Sort-Object) -join ',') -ne
       ((@($cardId,$oldId)|Sort-Object) -join ',')){throw 'Unexpected agent list'}
    $alias = "$env:USERPROFILE\$newId-cert.pub"
    $public = [IO.File]::ReadAllText($current)
    if((Test-Path $alias) -or [IO.File]::ReadAllText("$env:USERPROFILE\$oldId-cert.pub").Trim() -cne $public.Trim()){throw 'Agent state changed'}
    [CardLink]::Bind($old.Handle,$next.Handle)
    try {
        WritePublic $alias $public
        WritePublic $list ($cardId+[Environment]::NewLine+$newId+[Environment]::NewLine)
        $store.Add($next)
        $linked = $store.Certificates.Find('FindByThumbprint',$next.Thumbprint,$false)
        if($linked.Count -ne 1 -or !$linked[0].HasPrivateKey){throw 'Missing link'}
        $old.Archived = $true
    } catch {
        $old.Archived = $false
        $store.Remove($next)
        WritePublic $list $previous
        if(Test-Path $alias){[IO.File]::Delete($alias)}
        throw
    }
    Write-Output 'Renewed Windows smart-card leaf and SSH certificate association'
} catch {
    [Console]::Error.WriteLine('Renewal stopped at line '+$_.InvocationInfo.ScriptLineNumber+' ('+$_.Exception.GetType().Name+')')
    exit 1
} finally {
    $store.Close()
    $guard.Dispose()
}