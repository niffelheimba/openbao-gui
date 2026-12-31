using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using Microsoft.Win32.SafeHandles;

// The same Windows provider handles the HTTPS client certificate and SSH.
// Require an exact public-key match and a persistent hardware-backed handle.
internal sealed class SmartCardSigner : IDisposable
{
    private readonly AsymmetricAlgorithm signer;
    private readonly CngKey key;
    internal byte[] CertificateThumbprint { get; }

    private SmartCardSigner(AsymmetricAlgorithm privateKey, CngKey handle, byte[] certificateThumbprint)
    {
        signer = privateKey;
        key = handle;
        CertificateThumbprint = certificateThumbprint;
    }
    internal static SmartCardSigner Open(X509Certificate2 leaf)
    {
        using var store = new X509Store(StoreName.My,StoreLocation.CurrentUser);
        store.Open(OpenFlags.ReadOnly | OpenFlags.OpenExistingOnly);
        using var identity = SshEnrollment.SelectIdentity(store,leaf) ?? throw new InvalidDataException();
        AsymmetricAlgorithm provider = (AsymmetricAlgorithm?)identity.GetRSAPrivateKey()
            ?? identity.GetECDsaPrivateKey() ?? throw new InvalidDataException();
        try
        {
            var k = provider switch {
                RSACng rsa => rsa.Key,
                ECDsaCng ec => ec.Key,
                _ => throw new InvalidDataException()
            };
            if (k.Provider?.Provider != "Microsoft Smart Card Key Storage Provider" || k.IsEphemeral ||
                !provider.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(leaf.PublicKey.ExportSubjectPublicKeyInfo()))
                throw new InvalidDataException();
            return new SmartCardSigner(provider, k, identity.GetCertHash());
        }
        catch { provider.Dispose(); throw; }
    }

    [DllImport("ncrypt.dll",CharSet=CharSet.Unicode)]
    private static extern int NCryptSetProperty(SafeNCryptKeyHandle key,string name,byte[] buffer,int size,int flags);
    [DllImport("ncrypt.dll",CharSet=CharSet.Unicode)]
    private static extern int NCryptSignHash(SafeNCryptKeyHandle key,IntPtr padding,byte[] hash,
        int length,byte[] signature,int size,out int written,int flags);

    internal void Authorize(byte[] verified)
    {
        if (verified.Length is < 6 or > 8 || verified.Any(v=>v < 0x30 || v > 0x39))
            throw new InvalidDataException();
        var unicode = new byte[(verified.Length+1)*2];
        try
        {
            for (int i=0;i<verified.Length;i++) unicode[2*i]=verified[i];
            using var handle=key.Handle;
            var error = NCryptSetProperty(handle,"SmartCardPin",unicode,unicode.Length,0);
            if (error!=0) throw new CryptographicException(error);
        }
        finally { CryptographicOperations.ZeroMemory(unicode); }
    }

    internal byte[] Sign(byte[] digest)
    {
        // Never silently fall back to software or collect another PIN on
        // an SSH request. A lost card context requires an explicit unlock.
        const int Silent=0x40, Pkcs1=2;
        bool rsa=signer is RSA;
        IntPtr name=IntPtr.Zero, padding=IntPtr.Zero;
        try
        {
            if(rsa)
            {
                name=Marshal.StringToHGlobalUni(digest.Length==64?"SHA512":"SHA256");
                padding=Marshal.AllocHGlobal(IntPtr.Size);
                Marshal.WriteIntPtr(padding,name);
            }
            using var handle=key.Handle;
            byte[] result=new byte[rsa ? signer.KeySize/8 : 64];
            var error=NCryptSignHash(handle,padding,digest,digest.Length,result,result.Length,
                out int written,Silent | (rsa ? Pkcs1 : 0));
            if(error!=0 || written!=result.Length) throw new CryptographicException(error);
            if(rsa) return result;
            var writer=new System.Formats.Asn1.AsnWriter(System.Formats.Asn1.AsnEncodingRules.DER);
            static ReadOnlySpan<byte> Trim(ReadOnlySpan<byte> value) {
                while(value.Length>1 && value[0]==0) value=value[1..];
                return value;
            }
            writer.PushSequence();
            writer.WriteIntegerUnsigned(Trim(result.AsSpan(0,32)));
            writer.WriteIntegerUnsigned(Trim(result.AsSpan(32)));
            writer.PopSequence();
            return writer.Encode();
        }
        finally
        {
            if(padding!=IntPtr.Zero) Marshal.FreeHGlobal(padding);
            if(name!=IntPtr.Zero) Marshal.FreeHGlobal(name);
        }
    }
    public void Dispose() => signer.Dispose();
}
