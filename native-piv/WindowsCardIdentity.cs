using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

internal static class WindowsCardIdentity
{
    private const int Silent = 0x40, NoMoreItems = unchecked((int)0x8009002a);
    private const uint OnlyCng = 0x40000, CompareKey = 0x4;
    private static readonly CngProvider Provider = CngProvider.MicrosoftSmartCardKeyStorageProvider;

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private struct KeyProvider
    {
        public string Container, Name;
        public uint Type, Flags, ParameterCount;
        public IntPtr Parameters;
        public uint KeySpec;
    }

    [DllImport("ncrypt.dll", CharSet = CharSet.Unicode)]
    private static extern int NCryptOpenStorageProvider(out IntPtr provider, string name, int flags);
    [DllImport("ncrypt.dll", CharSet = CharSet.Unicode)]
    private static extern int NCryptEnumKeys(IntPtr provider, string? scope, out IntPtr name, ref IntPtr state, int flags);
    [DllImport("ncrypt.dll")]
    private static extern int NCryptFreeBuffer(IntPtr buffer);
    [DllImport("ncrypt.dll")]
    private static extern int NCryptFreeObject(IntPtr handle);
    [DllImport("crypt32.dll", SetLastError = true)]
    private static extern bool CertSetCertificateContextProperty(IntPtr certificate, uint property, uint flags, ref KeyProvider data);
    [DllImport("crypt32.dll", SetLastError = true)]
    private static extern bool CryptAcquireCertificatePrivateKey(IntPtr certificate, uint flags, IntPtr reserved,
        out IntPtr key, out uint keySpec, out bool release);

    internal static void Link(X509Certificate2 leaf)
    {
        using var store = new X509Store(StoreName.My, StoreLocation.CurrentUser);
        store.Open(OpenFlags.ReadWrite | OpenFlags.OpenExistingOnly);
        var matches = store.Certificates.Find(X509FindType.FindByThumbprint, leaf.Thumbprint, false);
        try
        {
            if (matches.Count == 1 && matches[0].HasPrivateKey)
            {
                using var existing = SmartCardSigner.Open(leaf);
                return;
            }
            if (matches.Count != 0) throw new InvalidDataException();
        }
        finally { foreach (var match in matches) match.Dispose(); }

        var container = FindMatchingContainer(leaf.PublicKey.ExportSubjectPublicKeyInfo());
        var info = new KeyProvider { Container = container, Name = Provider.Provider };
        if (!CertSetCertificateContextProperty(leaf.Handle, 2, 0, ref info))
            throw new Win32Exception();
        if (!CryptAcquireCertificatePrivateKey(leaf.Handle, OnlyCng | CompareKey | Silent,
                IntPtr.Zero, out var key, out var spec, out var release))
            throw new Win32Exception();
        try
        {
            if (spec != uint.MaxValue) throw new InvalidDataException();
            store.Add(leaf);
            using var persisted = SmartCardSigner.Open(leaf);
        }
        finally { if (release) NCryptFreeObject(key); }
    }

    private static string FindMatchingContainer(byte[] expected)
    {
        int status = NCryptOpenStorageProvider(out var provider, Provider.Provider, 0);
        if (status != 0) throw new CryptographicException(status);
        IntPtr state = IntPtr.Zero;
        string? matching = null;
        try
        {
            while ((status = NCryptEnumKeys(provider, null, out var name, ref state, Silent)) == 0)
            {
                string? container;
                try { container = Marshal.PtrToStringUni(Marshal.ReadIntPtr(name)); }
                finally { NCryptFreeBuffer(name); }
                if (string.IsNullOrEmpty(container) || !Matches(container, expected)) continue;
                if (matching is not null) throw new InvalidDataException();
                matching = container;
            }
            if (status != NoMoreItems) throw new CryptographicException(status);
            return matching ?? throw new InvalidDataException();
        }
        finally
        {
            if (state != IntPtr.Zero) NCryptFreeBuffer(state);
            NCryptFreeObject(provider);
        }
    }

    private static bool Matches(string container, byte[] expected)
    {
        try
        {
            using var key = CngKey.Open(container, Provider, CngKeyOpenOptions.Silent);
            if (key.IsEphemeral) return false;
            using AsymmetricAlgorithm publicKey = key.AlgorithmGroup == CngAlgorithmGroup.Rsa
                ? new RSACng(key) : new ECDsaCng(key);
            return publicKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(expected);
        }
        catch (CryptographicException) { return false; }
        catch (ArgumentException) { return false; }
    }
}
