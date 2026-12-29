using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using PublicKey = System.Security.Cryptography.X509Certificates.PublicKey;
using Yubico.YubiKey;
using Yubico.YubiKey.Piv;
using Yubico.YubiKey.Piv.Commands;
using Yubico.YubiKey.Cryptography;

internal static class Program
{
    [STAThread]
    static int Main(string[] args)
    {
        try
        {
            ApplicationConfiguration.Initialize();
            using var guard = new Mutex(true, @"Local\NorthlakeOpenBaoPiv", out var acquired);
            if (!acquired) return 8;
            var cards = YubiKeyDevice.FindAll().ToArray();
            if (cards.Length != 1) return 9;
            var device = cards[0];
            using var session = new PivSession(device);
            session.KeyCollector = Collect;
            byte slot = Convert.ToByte(args[1], 16);
            if (slot is not (0x9a or 0x9c or 0x9d or 0x9e)) return 1;
            switch (args[0])
            {
                case "csr":
                    var metadata = session.Connection.SendCommand(new GetMetadataCommand(slot));
                    var present = (ushort)metadata.StatusWord == 0x9000;
                    if (!present && (ushort)metadata.StatusWord != 0x6a88) return 5;
                    if (present && args[2] != "reuse") return 6;
                    if (!present && args[2] != "create") return 6;
                    IPublicKey key;
                    if (present)
                    {
                        if (MessageBox.Show($"Sign a request for {args[6]} with the existing key in slot {args[1]}?", "OpenBao · Reuse PIV key", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
                        key = session.GetMetadata(slot).PublicKeyParameters!;
                    }
                    else
                    {
                        AuthorizeWrite(session);
                        if (MessageBox.Show($"Generate a new {args[3]} key for {args[6]} in slot {args[1]}? PIN: {args[4]}. Touch: {args[5]}.", "OpenBao · Generate PIV key", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
                        if ((ushort)session.Connection.SendCommand(new GetMetadataCommand(slot)).StatusWord != 0x6a88) return 6;
                        key = session.GenerateKeyPair(slot, args[3] switch
                        {
                            "eccp256" => KeyType.ECP256,
                            "eccp384" => KeyType.ECP384,
                            "rsa2048" => KeyType.RSA2048,
                            "rsa3072" => KeyType.RSA3072,
                            "rsa4096" => KeyType.RSA4096,
                            _ => throw new ArgumentException()
                        }, Enum.Parse<PivPinPolicy>(args[4], true), Enum.Parse<PivTouchPolicy>(args[5], true));
                    }
                    var signer = new CardSigner(session, slot, key);
                    var name = new X500DistinguishedNameBuilder();
                    name.AddCommonName(args[6]);
                    var hashAlgorithm = signer.HashChoice;
                    var req = new CertificateRequest(name.Build(), signer.PublicKey, hashAlgorithm);
                    var csr = req.CreateSigningRequestPem(signer);
                    CertificateRequest.LoadSigningRequestPem(csr, hashAlgorithm);
                    using (var stream = new FileStream(args[7], FileMode.CreateNew, FileAccess.Write, FileShare.None)) stream.Write(Encoding.ASCII.GetBytes(csr));
                    break;
                case "import":
                    using (var cert = X509Certificate2.CreateFromPem(File.ReadAllText(args[2])))
                    {
                        if (!cert.PublicKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(session.GetMetadata(slot).PublicKeyParameters!.ExportSubjectPublicKeyInfo())) return 6;
                        AuthorizeWrite(session);
                        session.ImportCertificate(slot, cert, false);
                        using var installed = session.GetCertificate(slot);
                        if (!installed.RawData.AsSpan().SequenceEqual(cert.RawData)) return 7;
                    }
                    break;
                case "delete":
                    using (var current = session.GetCertificate(slot))
                    {
                        if (!String.Equals(current.SerialNumber.TrimStart('0'), args[2].TrimStart('0'), StringComparison.OrdinalIgnoreCase)) return 6;
                        if (MessageBox.Show($"Remove certificate {current.SerialNumber} from slot {args[1]}? The private key stays on the card.", "OpenBao · Remove certificate", MessageBoxButtons.YesNo, MessageBoxIcon.Warning, MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
                        AuthorizeWrite(session);
                        var tag = slot switch { 0x9a => PivDataTag.Authentication, 0x9c => PivDataTag.Signature, 0x9d => PivDataTag.KeyManagement, _ => PivDataTag.CardAuthentication };
                        var result = session.Connection.SendCommand(new PutDataCommand((int)tag, new byte[] { 0x53, 0x00 }));
                        if ((ushort)result.StatusWord != 0x9000) return 7;
                        var check = session.Connection.SendCommand(new GetDataCommand((int)tag));
                        if ((ushort)check.StatusWord == 0x9000 && check.GetData().Length > 2) return 7;
                        if ((ushort)check.StatusWord is not (0x9000 or 0x6a82 or 0x6a88)) return 7;
                    }
                    break;
                default: return 1;
            }
            return 0;
        }
        catch (OperationCanceledException) { return 2; }
        catch (Exception) { return 3; }
    }

    static void AuthorizeWrite(PivSession session)
    {
        var mode = session.GetPinOnlyMode();
        if (mode.HasFlag(PivPinOnlyMode.PinProtected))
        {
            session.VerifyPin();
            using var data = session.ReadObject<Yubico.YubiKey.Piv.Objects.PinProtectedData>();
            if (data.ManagementKey is not { } secret || !session.TryAuthenticateManagementKey(secret, true))
                throw new InvalidOperationException();
            return;
        }
        if (mode != PivPinOnlyMode.None) throw new NotSupportedException();
        session.AuthenticateManagementKey(true);
    }

    static bool Collect(KeyEntryData data)
    {
        if (data.Request == KeyEntryRequest.Release) return true;
        if (data.Request == KeyEntryRequest.TouchRequest) return true;
        if (data.IsRetry) { MessageBox.Show("Credential rejected. Check your PIN and remaining attempts before retrying.", "OpenBao · PIV", MessageBoxButtons.OK, MessageBoxIcon.Warning); return false; }
        bool admin = data.Request == KeyEntryRequest.AuthenticatePivManagementKey;
        if (!admin && data.Request != KeyEntryRequest.VerifyPivPin) return false;
        using var dialog = new Form { Text = "OpenBao · YubiKey PIV", StartPosition = FormStartPosition.CenterScreen, FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false, ClientSize = new Size(420, 155), TopMost = true, AutoScaleMode = AutoScaleMode.Dpi };
        var label = new Label { Text = admin ? "Management key (hex). Cancel if unsure." : "Enter your PIV PIN. Cancel to stop.", AutoSize = true, Left = 16, Top = 16 };
        var input = new TextBox { Left = 16, Top = 49, Width = 380, UseSystemPasswordChar = true, MaxLength = admin ? 64 : 8, ShortcutsEnabled = false };
        var ok = new Button { Text = "Continue", DialogResult = DialogResult.OK, Left = 290, Top = 97, Width = 106, Height = 32 };
        var cancel = new Button { Text = "Cancel", DialogResult = DialogResult.Cancel, Left = 175, Top = 97, Width = 100, Height = 32 };
        dialog.Controls.AddRange([label, input, ok, cancel]);
        dialog.AcceptButton = ok;
        dialog.CancelButton = cancel;
        dialog.ActiveControl = input;
        if (dialog.ShowDialog() != DialogResult.OK) return false;
        byte[] secret = admin ? Convert.FromHexString(input.Text) : Encoding.UTF8.GetBytes(input.Text);
        input.Clear();
        try
        {
            if (admin ? secret.Length is not (16 or 24 or 32) : secret.Length is < 6 or > 8) return false;
            data.SubmitValue(secret);
            return true;
        }
        finally { CryptographicOperations.ZeroMemory(secret); }
    }
}

sealed class CardSigner(PivSession session, byte slot, IPublicKey key) : X509SignatureGenerator
{
    protected override PublicKey BuildPublicKey()
    {
        var der = key.ExportSubjectPublicKeyInfo();
        return PublicKey.CreateFromSubjectPublicKeyInfo(der, out _);
    }
    public HashAlgorithmName HashChoice
    {
        get
        {
            using var ec = PublicKey.GetECDsaPublicKey();
            return ec?.KeySize == 384 ? HashAlgorithmName.SHA384 : HashAlgorithmName.SHA256;
        }
    }
    public override byte[] GetSignatureAlgorithmIdentifier(HashAlgorithmName algorithm) =>
        algorithm == HashAlgorithmName.SHA384 ? Convert.FromHexString("300A06082A8648CE3D040303") :
        PublicKey.Oid.Value == "1.2.840.10045.2.1" ? Convert.FromHexString("300A06082A8648CE3D040302") : Convert.FromHexString("300D06092A864886F70D01010B0500");
    public override byte[] SignData(byte[] data, HashAlgorithmName algorithm)
    {
        var hash = algorithm == HashAlgorithmName.SHA384 ? SHA384.HashData(data) : SHA256.HashData(data);
        using var rsa = PublicKey.GetRSAPublicKey();
        if (rsa != null) return session.Sign(slot, RsaFormat.FormatPkcs1Sign(hash, RsaFormat.Sha256, rsa.KeySize));
        return session.Sign(slot, hash);
    }
}
