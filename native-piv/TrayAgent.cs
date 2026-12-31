using System.Diagnostics;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using Microsoft.Win32.SafeHandles;

// Child of the tray process. The control channel is an inherited anonymous pipe;
// SSH clients cannot unlock, extend or add identities through the agent pipe.
internal sealed class TrayAgent
{
    private readonly byte[] certificate;
    private readonly byte[] principal;
    private readonly ulong expiry;
    private readonly long approved;
    private readonly SmartCardSigner signer;
    private readonly X509Certificate2 leaf;
    private readonly bool rsa;
    private readonly bool touchRequired;
    private readonly HashSet<string> trustedHosts = new(StringComparer.Ordinal);
    private const int MaxPacket = 32768;
    internal const string PipeName = "northlake-piv-ssh-v1";
    [DllImport("kernel32.dll")]
    private static extern bool GetNamedPipeClientProcessId(SafePipeHandle handle, out uint processId);

    internal TrayAgent(string wire, SmartCardSigner card, X509Certificate2 identity, long start, bool touchRequired)
    {
        this.touchRequired = touchRequired;
        var fields = wire.Split(' ');
        if (fields.Length != 2 || fields[1].Length > 22000) throw new InvalidDataException();
        certificate = Convert.FromBase64String(fields[1]);
        var (key, user, end) = SshWire.Identity(certificate);
        var r = new SshWire(key);
        using var pub = identity.GetRSAPublicKey();
        rsa = pub != null;
        if (pub != null)
        {
            var p = pub.ExportParameters(false);
            r.Expect("ssh-rsa"u8.ToArray());
            r.Expect(p.Exponent!);
            r.Expect(MpIntBytes(p.Modulus!));
        }
        else
        {
            using var ec = identity.GetECDsaPublicKey() ?? throw new InvalidDataException();
            var point = ec.ExportParameters(false).Q;
            r.Expect("ecdsa-sha2-nistp256"u8.ToArray());
            r.Expect("nistp256"u8.ToArray());
            r.Expect([4, ..point.X!, ..point.Y!]);
        }
        r.Done();
        signer = card;
        leaf = identity;
        principal = user;
        expiry = end;
        approved = start;
        var pins = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
            ".ssh", "northlake-piv-hosts.sha256");
        foreach (string pin in File.ReadAllLines(pins))
        {
            if (!pin.StartsWith("SHA256:",StringComparison.Ordinal) || pin.Length != 50)
                throw new InvalidDataException();
            trustedHosts.Add(pin);
        }
        if (trustedHosts.Count == 0) throw new InvalidDataException();
    }

    private bool Active => SshWire.Allowed(Environment.TickCount64 - approved,
        DateTimeOffset.UtcNow.ToUnixTimeSeconds(), expiry);
    private static byte[] MpIntBytes(byte[] number)
    {
        int i = 0;
        while (i < number.Length && number[i] == 0) i++;
        return i != number.Length && number[i] >= 128 ? [0, ..number.AsSpan(i)] : number[i..];
    }

    private byte[] Sign(byte[] input, string algorithm)
    {
        if (!Active) throw new InvalidDataException();
        var digest = algorithm == "rsa-sha2-512" ? SHA512.HashData(input) : SHA256.HashData(input);
        if (rsa)
        {
            using var pk = leaf.GetRSAPublicKey()!;
            var signature = signer.Sign(digest);
            if (!pk.VerifyHash(digest, signature, digest.Length == 64 ? HashAlgorithmName.SHA512 :
                    HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1)) throw new InvalidDataException();
            return signature;
        }
        using var check = leaf.GetECDsaPublicKey()!;
        var der = signer.Sign(digest);
        if (!check.VerifyHash(digest, der, DSASignatureFormat.Rfc3279DerSequence))
            throw new InvalidDataException();
        var reader = new System.Formats.Asn1.AsnReader(der, System.Formats.Asn1.AsnEncodingRules.DER);
        var pair = reader.ReadSequence();
        var sig = SshWire.Pack(pair.ReadIntegerBytes().ToArray())
            .Concat(SshWire.Pack(pair.ReadIntegerBytes().ToArray())).ToArray();
        pair.ThrowIfNotEmpty();
        reader.ThrowIfNotEmpty();
        return sig;
    }

    private byte[] Answer(byte[] packet, bool canSign)
    {
        if (!Active) return [5];
        var request = new SshWire(packet);
        switch (request.Byte())
        {
            case 11:
                request.Done();
                return [12, ..SshWire.Size(1), ..SshWire.Pack(certificate), ..SshWire.Text("Northlake PIV")];
            case 13 when canSign:
            {
                var (data, algorithm) = SshWire.UserAuth(request, certificate, principal, rsa,
                    host => trustedHosts.Contains("SHA256:" + Convert.ToBase64String(SHA256.HashData(host)).TrimEnd('=')));
                byte[] signature;
                if (!touchRequired)
                {
                    signature = Sign(data, algorithm);
                }
                else
                {
                    using var notice = new SshEnrollment.TouchNotice("SSH sign-in requested. If your YubiKey flashes, touch it now to finish connecting.");
                    signature = [];
                    Exception? failure = null;
                    notice.Shown += async (_, _) =>
                    {
                        try { signature = await Task.Run(() => Sign(data, algorithm)); }
                        catch (Exception ex) { failure = ex; }
                        finally { notice.Close(); }
                    };
                    notice.ShowDialog();
                    if (failure != null || signature.Length == 0) return [5];
                }
                if (!Active) return [5];
                return [14, ..SshWire.Pack([..SshWire.Text(algorithm), ..SshWire.Pack(signature)])];
            }
            default:
                return [5];
        }
    }

    private async Task Serve(NamedPipeServerStream stream, CancellationToken token)
    {
        if (!GetNamedPipeClientProcessId(stream.SafePipeHandle, out uint pid)) return;
        using var process = Process.GetProcessById(checked((int)pid));
        string? caller = process.MainModule?.FileName;
        var root = Path.Combine(Environment.SystemDirectory,"OpenSSH");
        bool signer = string.Equals(caller, Path.Combine(root,"ssh.exe"), StringComparison.OrdinalIgnoreCase);
        if (!signer && !string.Equals(caller, Path.Combine(root,"ssh-add.exe"), StringComparison.OrdinalIgnoreCase)) return;
        byte[] prefix = new byte[4];
        for (int i=0;i<8 && Active;i++)
        {
            using var timeout = CancellationTokenSource.CreateLinkedTokenSource(token);
            timeout.CancelAfter(TimeSpan.FromSeconds(20));
            await stream.ReadExactlyAsync(prefix,timeout.Token);
            var count = new SshWire(prefix).Number();
            if (count is < 1 or > MaxPacket) return;
            byte[] packet = new byte[count];
            await stream.ReadExactlyAsync(packet,timeout.Token);
            byte[] response;
            try { response = Answer(packet,signer); }
            catch (Exception) { response = [5]; }
            if (!Active) return;
            await stream.WriteAsync(SshWire.Pack(response),timeout.Token);
        }
    }

    internal async Task<int> Run(TextReader control,TextWriter output)
    {
        using var limit = new CancellationTokenSource();
        var owner = control.ReadLineAsync();
        bool ready = false;
        while (Active && !owner.IsCompleted)
        {
            using var server = new NamedPipeServerStream(PipeName,PipeDirection.InOut,1,
                PipeTransmissionMode.Byte,PipeOptions.CurrentUserOnly | PipeOptions.Asynchronous | PipeOptions.FirstPipeInstance);
            if (!ready) { output.WriteLine("ready"); output.Flush(); ready = true; }
            var accept = server.WaitForConnectionAsync(limit.Token);
            try
            {
                while (!accept.IsCompleted && !owner.IsCompleted && Active) await Task.WhenAny(accept, owner, Task.Delay(500));
                if (owner.IsCompleted || !Active) break;
                await accept;
                var work = Serve(server,limit.Token);
                if (await Task.WhenAny(owner,work) == owner) break;
                await work;
            }
            catch (Exception ex) when (ex is IOException or OperationCanceledException or InvalidOperationException or System.ComponentModel.Win32Exception) { }
        }
        limit.Cancel();
        return 0;
    }
}
