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
    // Only fixed exit codes cross the desktop boundary. Never return SDK messages.
    private static int failure;
    private static bool opened;
    private static bool connected;

    static int DeviceFailure(Exception ex, int fallback = 3)
    {
        if (failure != 0) return failure;
        // PC/SC errors are sometimes wrapped in a transport exception.
        for (Exception? cause = ex; cause != null; cause = cause.InnerException)
        {
            switch (unchecked((uint)cause.HResult))
            {
                case 0x80100069: case 0x80100068: case 0x8010000C: return 12;
                case 0x8010006C: return 10;
                case 0x8010006B: return 13;
                case 0x8010000B: return 18;
            }
        }
        if (connected)
        {
            try { if (!YubiKeyDevice.FindAll().Any()) return 12; }
            catch { return 17; }
        }
        if (ex is OperationCanceledException) return 2;
        if (ex is NotSupportedException) return 14;

        return connected && !opened ? 17 : fallback;
    }

    [STAThread]
    static int Main(string[] args)
    {
        try
        {
            ApplicationConfiguration.Initialize();
            using var guard = new Mutex(false, @"Local\NorthlakeOpenBaoPiv");
            // The tray retains a handle after releasing ownership. Opening an
            // existing mutex says nothing about whether another writer owns it.
            try
            {
                if (!guard.WaitOne(TimeSpan.FromSeconds(2))) return 8;
            }
            catch (AbandonedMutexException)
            {
                // WaitOne granted ownership. Read current card state from scratch.
            }
            var cards = YubiKeyDevice.FindAll().ToArray();
            if (cards.Length == 0) return 11;
            if (cards.Length > 1) return 9;
            connected = true;
            var device = cards[0];
            if (!device.EnabledUsbCapabilities.HasFlag(YubiKeyCapabilities.Piv)) return 15;
            using var session = new PivSession(device);
            opened = true;
            var retries = session.Connection.SendCommand(new GetMetadataCommand(0x80));
            if ((ushort)retries.StatusWord == 0x9000 && retries.GetData().RetriesRemaining == 0) return 10;
            if (args[0] == "probe") return 0;
            session.KeyCollector = Collect;
            byte slot = Convert.ToByte(args[1], 16);
            if (slot is not (0x9a or 0x9c or 0x9d or 0x9e)) return 1;
            switch (args[0])
            {
                case "ssh":

                    if (slot is not (0x9a or 0x9d) || args.Length != 4 || !Console.IsInputRedirected || !Console.IsOutputRedirected) return 1;
                    using (var input = new StreamReader(Console.OpenStandardInput(), Encoding.ASCII))
                    using (var statement = session.CreateAttestationStatement(slot))
                    using (var deviceCert = session.GetAttestationCertificate())
                    using (var leaf = session.GetCertificate(slot))
                    {
                        if (!statement.PublicKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(leaf.PublicKey.ExportSubjectPublicKeyInfo())) return 6;
                        // The tray only sends this line after issuance. An
                        // earlier EOF means the approval attempt ended.
                        var authorizedWire = Task.Run(() =>
                        {
                            var line = input.ReadLine();
                            if (line is null) Environment.Exit(2);
                            return line;
                        });
                        var evidence = System.Text.Json.JsonSerializer.Serialize(new {
                            Statement = statement.RawData, Device = deviceCert.RawData
                        });
                        // Always send a VERIFY with user-entered bytes, even when
                        // the card would otherwise permit a cached PIN session.
                        var touchRequired = session.GetMetadata(slot).TouchPolicy != PivTouchPolicy.Never;
                        session.Dispose();
                        SmartCardSigner hardwareSigner;
                        try { hardwareSigner = SmartCardSigner.Open(leaf); }
                        catch (Exception ex) when (ex is InvalidDataException or CryptographicException)
                        {
                            return DeviceFailure(ex, 30);
                        }
                        using var sshKey = hardwareSigner;
                        bool VerifySshPin(byte[] bytes)
                        {
                            using var approval = new PivSession(device);
                            if (approval.GetMetadata(slot).PublicKeyParameters is not { } selected ||
                                !selected.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(leaf.PublicKey.ExportSubjectPublicKeyInfo()))
                            {
                                failure = 6;
                                return false;
                            }
                            var command = new VerifyPinCommand(bytes);
                            var result = approval.Connection.SendCommand(command);
                            if ((ushort)result.StatusWord == 0x9000)
                            {
                                // Only pass an already accepted PIN to the matching hardware KSP.
                                // The agent never keeps a PIN or supplies one to SSH clients.
                                approval.Dispose();
                                sshKey.Authorize(bytes);
                                return true;
                            }
                            failure = (ushort)result.StatusWord switch {
                                0x6983 or 0x63c0 => 10, 0x63c1 => 19, 0x63c2 => 20, _ => 13
                            };
                            return false;
                        }
                        switch (WindowsSmartCardPrompt.Read(slot, sshKey.CertificateThumbprint, VerifySshPin))
                        {
                            case WindowsSmartCardPrompt.Result.Cancelled: return 2;
                            case WindowsSmartCardPrompt.Result.Rejected: return failure == 0 ? 13 : failure;
                            case WindowsSmartCardPrompt.Result.WrongCertificate: return 43;
                            case WindowsSmartCardPrompt.Result.Unavailable:
                                if (MessageBox.Show("Windows could not offer the smart-card credential prompt. Use OpenBao's local PIN prompt for this approval?",
                                    "OpenBao · SSH unlock", MessageBoxButtons.YesNo, MessageBoxIcon.Question,
                                    MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
                                if (!Prompt(false, VerifySshPin, true)) return failure == 0 ? 13 : failure;
                                break;
                        }
                        var approved = Environment.TickCount64;
                        var result = SshEnrollment.Request(leaf, evidence, args[2], args[3], true, touchRequired);
                        if (result != 0) return result;
                        guard.ReleaseMutex();
                        using var output = new StreamWriter(Console.OpenStandardOutput(), Encoding.ASCII) { AutoFlush=true };
                        output.WriteLine("issued");
                        // The desktop verifies CA, key, validity and principal first.
                        var wire = authorizedWire.GetAwaiter().GetResult();
                        if (wire == null || !File.ReadAllText(args[3]).Trim().StartsWith(wire, StringComparison.Ordinal)) return 6;
                        return new TrayAgent(wire, sshKey, leaf, approved, touchRequired).Run(input,output).GetAwaiter().GetResult();
                    }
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
                        // Confirm intent before any credential prompt, so a
                        // declined generation never consumes a card attempt.
                        if (MessageBox.Show($"Generate a new {args[3]} key for {args[6]} in slot {args[1]}? PIN: {args[4]}. Touch: {args[5]}.", "OpenBao · Generate PIV key", MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
                        AuthorizeWrite(session);
                        if ((ushort)session.Connection.SendCommand(new GetMetadataCommand(slot)).StatusWord != 0x6a88) return 6;
                        try {
                        key = session.GenerateKeyPair(slot, args[3] switch
                        {
                            "eccp256" => KeyType.ECP256,
                            "eccp384" => KeyType.ECP384,
                            "rsa2048" => KeyType.RSA2048,
                            "rsa3072" => KeyType.RSA3072,
                            "rsa4096" => KeyType.RSA4096,
                            _ => throw new ArgumentException()
                        }, Enum.Parse<PivPinPolicy>(args[4], true), Enum.Parse<PivTouchPolicy>(args[5], true));
                        } catch (ArgumentException) { return failure == 0 ? 14 : failure; }
                    }
                    failure = 0;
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
                        if (args.Length == 4 && args[3] == "link-windows")
                        {
                            session.Dispose();
                            return LinkWindowsIdentity(cert);
                        }
                    }
                    break;
                case "link-windows":
                    if (slot != 0x9d || args.Length != 2) return 1;
                    using (var leaf = session.GetCertificate(slot))
                    {
                        if (!leaf.PublicKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(
                            session.GetMetadata(slot).PublicKeyParameters!.ExportSubjectPublicKeyInfo())) return 6;
                        session.Dispose();
                        return LinkWindowsIdentity(leaf);
                    }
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
                case "delete-key":
                    if (args.Length != 2) return 1;
                    return DeletePrivateKey(session, device, slot);
                default: return 1;
            }
            return 0;
        }

        catch (Exception ex) { return DeviceFailure(ex); }
    }

    static int LinkWindowsIdentity(X509Certificate2 certificate)
    {
        try { WindowsCardIdentity.Link(certificate); return 0; }
        catch (Exception ex) when (ex is InvalidDataException or CryptographicException or System.ComponentModel.Win32Exception)
        {
            return DeviceFailure(ex, 42);
        }
    }

    static int DeletePrivateKey(PivSession session, IYubiKeyDevice device, byte slot)
    {
        if (!device.HasFeature(YubiKeyFeature.PivMoveOrDeleteKey) ||
            !device.HasFeature(YubiKeyFeature.PivMetadata) ||
            device.SerialNumber is not { } serial) return 14;

        var response = session.Connection.SendCommand(new GetMetadataCommand(slot));
        if ((ushort)response.StatusWord == 0x6a88) return 6;
        if ((ushort)response.StatusWord != 0x9000 ||
            response.GetData().PublicKeyParameters is not { } key) return 5;

        var publicKey = key.ExportSubjectPublicKeyInfo();
        var fingerprint = Convert.ToHexString(SHA256.HashData(publicKey));
        var impact = slot switch
        {
            0x9a => "Smart-card sign-in, client TLS and SSH may stop working.",
            0x9d => "SSH, client TLS and access to data encrypted for this key may stop working.",
            0x9c => "Document or code signing with this key may stop working.",
            _ => "Card authentication using this key may stop working."
        };
        if (MessageBox.Show(
            $"Permanently delete the private key from YubiKey {serial}, slot {slot:X2}?\n\nPublic key SHA-256 (SPKI):\n{fingerprint}\n\n{impact}\nAny stored certificate stays in the slot, and its issuer is not contacted.",
            "OpenBao · Delete PIV private key", MessageBoxButtons.YesNo,
            MessageBoxIcon.Warning, MessageBoxDefaultButton.Button2) != DialogResult.Yes)
            return 2;

        AuthorizeWrite(session);
        var current = session.Connection.SendCommand(new GetMetadataCommand(slot));
        if ((ushort)current.StatusWord != 0x9000 ||
            current.GetData().PublicKeyParameters is not { } currentKey ||
            !currentKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(publicKey)) return 6;

        // A disconnect after the command can leave the outcome unknown.
        failure = 21;
        if ((ushort)session.Connection.SendCommand(new DeleteKeyCommand(slot)).StatusWord != 0x9000)
            return 21;
        return (ushort)session.Connection.SendCommand(new GetMetadataCommand(slot)).StatusWord == 0x6a88
            ? 0 : 21;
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
        // An untouched card still carries the factory-default management key.
        // Try it directly first, like ykman and the pre-0.3.0 desktop, so a
        // default card never prompts for hex. Only a manually changed key
        // falls back to the KeyCollector dialog.
        if (!session.TryAuthenticateManagementKey(
                Convert.FromHexString("010203040506070801020304050607080102030405060708"),
                true))
        {
            session.AuthenticateManagementKey(true);
        }
    }

    static bool Collect(KeyEntryData data)
    {
        if (data.Request == KeyEntryRequest.Release) return true;
        if (data.Request == KeyEntryRequest.TouchRequest) return true;
        if (data.IsRetry)
        {
            failure = data.Request == KeyEntryRequest.AuthenticatePivManagementKey ? 16 :
                data.RetriesRemaining switch { 0 => 10, 1 => 19, 2 => 20, _ => 13 };
            return false;
        }
        bool admin = data.Request == KeyEntryRequest.AuthenticatePivManagementKey;
        if (!admin && data.Request != KeyEntryRequest.VerifyPivPin) return false;
        return Prompt(admin, value => { data.SubmitValue(value); return true; }, false);
    }

    static bool Prompt(bool admin, Func<byte[],bool> verify, bool ssh)
    {
        using var dialog = new Form { Text = "OpenBao · YubiKey PIV", StartPosition = FormStartPosition.CenterScreen, FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false, ClientSize = new Size(420, 155), TopMost = true, AutoScaleMode = AutoScaleMode.Dpi };
        var label = new Label { Text = ssh ? "Unlock SSH for 5 hours with your PIV PIN." : admin ? "Management key (hex). Cancel if unsure." : "Enter your PIV PIN. Cancel to stop.", AutoSize = true, Left = 16, Top = 16 };
        var input = new TextBox { Left = 16, Top = 49, Width = 380, UseSystemPasswordChar = true, MaxLength = admin ? 64 : 8, ShortcutsEnabled = false };
        var ok = new Button { Text = "Continue", DialogResult = DialogResult.OK, Left = 290, Top = 97, Width = 106, Height = 32 };
        var cancel = new Button { Text = "Cancel", DialogResult = DialogResult.Cancel, Left = 175, Top = 97, Width = 100, Height = 32 };
        dialog.Controls.AddRange([label, input, ok, cancel]);
        dialog.AcceptButton = ok;
        dialog.CancelButton = cancel;
        dialog.ActiveControl = input;
        if (dialog.ShowDialog() != DialogResult.OK) { failure = 2; return false; }
        byte[] secret = admin ? Convert.FromHexString(input.Text) : Encoding.UTF8.GetBytes(input.Text);
        input.Clear();
        try
        {
            if (admin ? secret.Length is not (16 or 24 or 32) : secret.Length is < 6 or > 8) return false;
            return verify(secret);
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
