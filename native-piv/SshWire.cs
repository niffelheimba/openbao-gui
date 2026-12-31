using System.Buffers.Binary;
using System.Security.Cryptography;
using System.Text;

// A non-forwardable, certificate-only subset of the OpenSSH agent protocol.
// We only sign SSH userauth packets for the exact identity returned by the CA.
internal sealed class SshWire
{
    private readonly byte[] data;
    private int pos;
    internal SshWire(byte[] packet) => data = packet;
    internal byte Byte() => data[pos++];
    internal uint Number()
    {
        uint n = BinaryPrimitives.ReadUInt32BigEndian(data.AsSpan(pos,4));
        pos += 4;
        return n;
    }
    internal ulong Time()
    {
        ulong n = BinaryPrimitives.ReadUInt64BigEndian(data.AsSpan(pos,8));
        pos += 8;
        return n;
    }
    internal byte[] Field()
    {
        int count = checked((int)Number());
        var bytes = data.AsSpan(pos, count).ToArray();
        pos += count;
        return bytes;
    }
    internal void Expect(byte[] value)
    {
        if (!Field().AsSpan().SequenceEqual(value)) throw new InvalidDataException();
    }
    internal void Done()
    {
        if (pos != data.Length) throw new InvalidDataException();
    }
    internal static byte[] Size(int n)
    {
        byte[] bytes = new byte[4];
        BinaryPrimitives.WriteInt32BigEndian(bytes,n);
        return bytes;
    }
    internal static byte[] Pack(byte[] value) => [..Size(value.Length), ..value];
    internal static byte[] Text(string value) => Pack(Encoding.ASCII.GetBytes(value));

    internal const string Rsa = "ssh-rsa-cert-v01@openssh.com";
    internal const string Ec = "ecdsa-sha2-nistp256-cert-v01@openssh.com";
    internal static (byte[] key, byte[] user, ulong expiry) Identity(byte[] cert)
    {
        var r = new SshWire(cert);
        var type = Encoding.ASCII.GetString(r.Field());
        r.Field(); // nonce
        byte[] key = type switch {
            Rsa => [..Text("ssh-rsa"), ..Pack(r.Field()), ..Pack(r.Field())],
            Ec => [..Text("ecdsa-sha2-nistp256"), ..Pack(r.Field()), ..Pack(r.Field())],
            _ => throw new InvalidDataException()
        };
        r.Time();
        if (r.Number() != 1) throw new InvalidDataException();
        r.Field();
        var principals = new SshWire(r.Field());
        byte[] user = principals.Field();
        principals.Done();
        ulong start = r.Time(), end = r.Time();
        if (user.Length == 0 || end <= start || end-start > 18060 ||
            start > (ulong)DateTimeOffset.UtcNow.ToUnixTimeSeconds() || r.Field().Length != 0)
            throw new InvalidDataException();
        return (key, user, end);
    }
    internal static (byte[] data,string algorithm) UserAuth(SshWire req,byte[] cert,byte[] user,bool rsa, Func<byte[],bool> trustedHost)
    {
        req.Expect(cert);
        var signed = req.Field();
        var flags = req.Number();
        req.Done();
        var algorithm = (rsa, flags) switch {
            (true, 4) => "rsa-sha2-512",
            (true, 2) => "rsa-sha2-256",
            (false, 0) => "ecdsa-sha2-nistp256",
            _ => throw new InvalidDataException()
        };
        var auth = new SshWire(signed);
        if (auth.Field().Length is not (32 or 48 or 64) || auth.Byte() != 50)
            throw new InvalidDataException();
        auth.Expect(user);
        auth.Expect("ssh-connection"u8.ToArray());
        auth.Expect("publickey-hostbound-v00@openssh.com"u8.ToArray());
        if(auth.Byte() != 1) throw new InvalidDataException();
        auth.Expect(Encoding.ASCII.GetBytes(algorithm + "-cert-v01@openssh.com"));
        auth.Expect(cert);
        if (!trustedHost(auth.Field())) throw new InvalidDataException();
        auth.Done();
        return (signed, algorithm);
    }
    internal static bool Allowed(long elapsedMs, long now, ulong end) =>
        elapsedMs >= 0 && elapsedMs < 18_000_000 && now >= 0 && (ulong)now < end;
}
