using System.Runtime.InteropServices;
using System.Security.Cryptography;

internal static class WindowsSmartCardPrompt
{
    internal enum Result { Verified, Rejected, Cancelled, Unavailable, WrongCertificate }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private struct Info
    {
        public int Size;
        public IntPtr Parent;
        public string Message;
        public string Caption;
        public IntPtr Banner;
    }

    [DllImport("credui.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    private static extern int CredUIPromptForCredentialsW(ref Info info, string target, IntPtr context,
        int error, [Out] char[] user, int userLength, [Out] char[] password, int passwordLength,
        ref int save, int flags);
    [DllImport("advapi32.dll", CharSet = CharSet.Unicode, ExactSpelling = true, SetLastError = true)]
    private static extern bool CredUnmarshalCredentialW([In] char[] user, out int type, out IntPtr credential);
    [DllImport("advapi32.dll")]
    private static extern void CredFree(IntPtr credential);

    internal static Result Read(byte slot, byte[] expectedThumbprint, Func<byte[], bool> verify)
    {
        const int NoSave = 0x2, RequireSmartCard = 0x100;
        const int Cancelled = 1223, CertificateCredential = 1;
        using var owner = new SshEnrollment.TouchNotice(
            $"SSH is waiting for approval. Select the YubiKey certificate for slot {slot:X2} in the Windows smart-card dialog.");
        owner.Text = "OpenBao · SSH unlock";
        owner.ShowInTaskbar = true;
        owner.Show();
        var info = new Info {
            Size = Marshal.SizeOf<Info>(),
            Parent = owner.Handle,
            Caption = "OpenBao SSH unlock",
            Message = $"Select the YubiKey certificate for slot {slot:X2} and enter its smart-card PIN to approve SSH."
        };
        var user = new char[514];
        var password = new char[257];
        int save = 0;
        try
        {
            string target = "Northlake OpenBao SSH " + Guid.NewGuid().ToString("N");
            int result = CredUIPromptForCredentialsW(ref info, target, IntPtr.Zero,
                0, user, user.Length, password, password.Length, ref save, NoSave | RequireSmartCard);
            if (result == Cancelled) return Result.Cancelled;
            if (result != 0) return Result.Unavailable;

            if (!CredUnmarshalCredentialW(user, out int type, out var credential))
                return Result.WrongCertificate;
            try
            {
                // CERT_CREDENTIAL_INFO holds a size followed by the 20-byte Windows certificate thumbprint.
                if (type != CertificateCredential || Marshal.ReadInt32(credential) < 24 ||
                    expectedThumbprint.Length != 20) return Result.WrongCertificate;
                var thumbprint = new byte[20];
                Marshal.Copy(IntPtr.Add(credential, 4), thumbprint, 0, thumbprint.Length);
                if (!CryptographicOperations.FixedTimeEquals(thumbprint, expectedThumbprint))
                    return Result.WrongCertificate;
            }
            finally { CredFree(credential); }

            int length = Array.IndexOf(password, '\0');
            if (length is < 6 or > 8) return Result.WrongCertificate;
            var pin = new byte[length];
            try
            {
                for (int i = 0; i < length; i++)
                {
                    if (password[i] is < '0' or > '9') return Result.WrongCertificate;
                    pin[i] = (byte)password[i];
                }
                return verify(pin) ? Result.Verified : Result.Rejected;
            }
            finally { CryptographicOperations.ZeroMemory(pin); }
        }
        finally { CryptographicOperations.ZeroMemory(MemoryMarshal.AsBytes(password.AsSpan())); }
    }
}
