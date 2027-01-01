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
    private static string promptOperation = "YubiKey PIV";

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
            promptOperation = args[0] switch {
                "csr" => $"Create certificate request · Slot {slot:X2}",
                "import" => $"Save certificate · Slot {slot:X2}",
                "delete" => $"Remove certificate · Slot {slot:X2}",
                "delete-key" => $"Delete private key · Slot {slot:X2}",
                _ => "YubiKey PIV"
            };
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
                        var touchRequired = session.GetMetadata(slot).TouchPolicy != PivTouchPolicy.Never;
                        session.Dispose();
                        SmartCardSigner hardwareSigner;
                        try { hardwareSigner = SmartCardSigner.Open(leaf); }
                        catch (Exception ex) when (ex is InvalidDataException or CryptographicException)
                        {
                            return DeviceFailure(ex, 30);
                        }
                        using var sshKey = hardwareSigner;
                        try
                        {
                            sshKey.ApproveWithWindows(leaf, slot);
                        }
                        catch (CryptographicException ex)
                        {
                            return unchecked((uint)ex.HResult) switch
                            {
                                0x80090036 or 0x8010006e or 0x800704c7 => 2,
                                0x80090033 => 13,
                                _ => DeviceFailure(ex, 43)
                            };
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
                        var agent = new TrayAgent(wire, sshKey, leaf, approved, touchRequired);
                        // Showing the PIN dialog owner can leave a WinForms
                        // synchronization context on this STA. Do not post
                        // agent I/O back to the thread that waits for it.
                        return Task.Run(() => agent.Run(input, output)).GetAwaiter().GetResult();
                    }
                case "csr":
                {
                    var metadata = session.Connection.SendCommand(new GetMetadataCommand(slot));
                    var present = (ushort)metadata.StatusWord == 0x9000;
                    if (!present && (ushort)metadata.StatusWord != 0x6a88) return 5;
                    if (present && args[2] != "reuse") return 6;
                    if (!present && args[2] != "create") return 6;
                    IPublicKey key;
                    bool writeVerifiedPin = false;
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
                        writeVerifiedPin = AuthorizeWrite(session);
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
                    var policies = session.GetMetadata(slot);
                    bool requiresTouch = policies.TouchPolicy is PivTouchPolicy.Cached or PivTouchPolicy.Always;
                    promptOperation = $"Sign certificate request · Slot {slot:X2}";
                    if (requiresTouch && (policies.PinPolicy == PivPinPolicy.Always ||
                        (policies.PinPolicy == PivPinPolicy.Once && !writeVerifiedPin)))
                        session.VerifyPin();
                    using var csrTouch = requiresTouch
                        ? new SshEnrollment.TouchNotice($"Touch the YubiKey when it flashes to sign for slot {slot:X2}.")
                            { Text = "OpenBao · Certificate request" }
                        : null;
                    csrTouch?.Show();
                    csrTouch?.Update();
                    var signer = new CardSigner(session, slot, key);
                    var name = new X500DistinguishedNameBuilder();
                    name.AddCommonName(args[6]);
                    var hashAlgorithm = signer.HashChoice;
                    var req = new CertificateRequest(name.Build(), signer.PublicKey, hashAlgorithm);
                    var csr = req.CreateSigningRequestPem(signer);
                    CertificateRequest.LoadSigningRequestPem(csr, hashAlgorithm);
                    using (var stream = new FileStream(args[7], FileMode.CreateNew, FileAccess.Write, FileShare.None)) stream.Write(Encoding.ASCII.GetBytes(csr));
                    break;
                }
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
                        if (args.Length == 4 && !String.Equals(current.Thumbprint, args[3], StringComparison.OrdinalIgnoreCase)) return 6;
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

    static bool AuthorizeWrite(PivSession session)
    {
        var mode = session.GetPinOnlyMode();
        if (mode.HasFlag(PivPinOnlyMode.PinProtected))
        {
            session.VerifyPin();
            using var data = session.ReadObject<Yubico.YubiKey.Piv.Objects.PinProtectedData>();
            if (data.ManagementKey is not { } secret || !session.TryAuthenticateManagementKey(secret, true))
                throw new InvalidOperationException();
            return true;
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
        return false;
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
        return Prompt(admin, value => data.SubmitValue(value));
    }

    static bool Prompt(bool admin, Action<byte[]> submit)
    {
        bool highContrast = SystemInformation.HighContrast;
        bool dark = !highContrast && Microsoft.Win32.Registry.GetValue(
            @"HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize",
            "AppsUseLightTheme", 1) is 0;
        var background = highContrast ? SystemColors.Window
            : dark ? Color.FromArgb(23, 23, 23) : Color.White;
        var foreground = highContrast ? SystemColors.WindowText
            : dark ? Color.FromArgb(250, 250, 250) : Color.FromArgb(23, 23, 23);
        var accent = highContrast ? SystemColors.Highlight : foreground;
        var accentText = highContrast ? SystemColors.HighlightText : background;
        var border = dark ? Color.FromArgb(85, 85, 85) : SystemColors.ControlDark;
        using var headingFont = new Font(SystemFonts.MessageBoxFont, FontStyle.Bold);
        using var dialog = new Form {
            Text = "OpenBao · YubiKey PIV", StartPosition = FormStartPosition.CenterScreen,
            FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false,
            ClientSize = new Size(408, 170), TopMost = true, AutoScaleMode = AutoScaleMode.Dpi,
            BackColor = background, ForeColor = foreground, Font = SystemFonts.MessageBoxFont
        };
        var heading = new Label { Text = promptOperation, Font = headingFont, AutoSize = true, Left = 20, Top = 19 };
        var label = new Label { Text = admin ? "Management key (hex)" : "YubiKey PIV PIN", AutoSize = true, Left = 20, Top = 54 };
        var input = new TextBox {
            AccessibleName = label.Text, Left = 20, Top = 78, Width = 368,
            UseSystemPasswordChar = true, MaxLength = admin ? 64 : 8, ShortcutsEnabled = false,
            BackColor = background, ForeColor = foreground
        };
        var ok = new Button {
            Text = "Continue", DialogResult = DialogResult.OK, Left = 296, Top = 120,
            Width = 92, Height = 32, FlatStyle = FlatStyle.Flat, BackColor = accent, ForeColor = accentText
        };
        var cancel = new Button {
            Text = "Cancel", DialogResult = DialogResult.Cancel, Left = 196, Top = 120,
            Width = 92, Height = 32, FlatStyle = FlatStyle.Flat, BackColor = background, ForeColor = foreground
        };
        cancel.FlatAppearance.BorderColor = border;
        dialog.Controls.AddRange([heading, label, input, cancel, ok]);
        dialog.AcceptButton = ok;
        dialog.CancelButton = cancel;
        dialog.ActiveControl = input;
        if (dialog.ShowDialog() != DialogResult.OK) { failure = 2; return false; }
        byte[] secret = admin ? Convert.FromHexString(input.Text) : Encoding.UTF8.GetBytes(input.Text);
        input.Clear();
        try
        {
            if (admin ? secret.Length is not (16 or 24 or 32) : secret.Length is < 6 or > 8) return false;
            submit(secret);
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
