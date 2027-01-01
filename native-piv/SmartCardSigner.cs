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
    private const int Silent = 0x40;

    private SmartCardSigner(AsymmetricAlgorithm privateKey, CngKey handle)
    {
        signer = privateKey;
        key = handle;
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
            return new SmartCardSigner(provider, k);
        }
        catch { provider.Dispose(); throw; }
    }

    [DllImport("ncrypt.dll", CharSet = CharSet.Unicode, EntryPoint = "NCryptSetProperty")]
    private static extern int SetWindowHandle(SafeNCryptKeyHandle key, string name, ref IntPtr window, int size, int flags);
    [DllImport("ncrypt.dll",CharSet=CharSet.Unicode)]
    private static extern int NCryptSignHash(SafeNCryptKeyHandle key,IntPtr padding,byte[] hash,
        int length,byte[] signature,int size,out int written,int flags);

    internal void ApproveWithWindows(X509Certificate2 leaf, byte slot)
    {
        var challenge = SHA256.HashData([.."OpenBao SSH approval proof v1"u8, ..RandomNumberGenerator.GetBytes(32)]);
        using var notice = new SshEnrollment.TouchNotice(
            $"Approve slot {slot:X2} in Windows Security. Enter the PIN first, then touch the key if it flashes.");
        notice.Text = "OpenBao · SSH unlock";
        notice.ShowInTaskbar = true;
        notice.Show();
        using var handle = key.Handle;
        IntPtr window = notice.Handle;
        int status = SetWindowHandle(handle, "HWND Handle", ref window, IntPtr.Size, 0);
        if (status != 0) throw new CryptographicException(status);
        try
        {
            // This is the first private-key operation in the fresh helper.
            // A silent preflight signature can start a touch before the PIN UI.
            var signature = Sign(challenge, 0);
            using var rsa = leaf.GetRSAPublicKey();
            using var ec = leaf.GetECDsaPublicKey();
            var verified = rsa?.VerifyHash(challenge, signature, HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1)
                ?? ec?.VerifyHash(challenge, signature, DSASignatureFormat.Rfc3279DerSequence)
                ?? false;
            if (!verified) throw new InvalidDataException();
        }
        finally
        {
            window = IntPtr.Zero;
            SetWindowHandle(handle, "HWND Handle", ref window, IntPtr.Size, 0);
        }
    }

    // Agent signing never opens a credential UI.
    internal byte[] Sign(byte[] digest) => Sign(digest, Silent);

    private byte[] Sign(byte[] digest, int flags)
    {
        const int Pkcs1=2;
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
                out int written,flags | (rsa ? Pkcs1 : 0));
            if(error!=0) throw new CryptographicException(error);
            if(written!=result.Length) throw new InvalidDataException();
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
