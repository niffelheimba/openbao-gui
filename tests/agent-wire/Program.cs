using System.Text;
using System.Buffers.Binary;

static void Require(bool result)
{
    if (!result) throw new Exception("Expected window or wire invariant failed");
}

Require(SshWire.Allowed(0, 0, 18000));
Require(SshWire.Allowed(17999999, 17999, 18000));
Require(!SshWire.Allowed(18000000, 42, 18000)); // wall clock rollback
Require(!SshWire.Allowed(100, 18000, 18000)); // certificate expired
Require(!SshWire.Allowed(-1, 0, 18000));

byte[] key = [1,2,3];
byte[] user = "pilot"u8.ToArray();
byte[] Packet(string algorithm, byte[] who, string service, byte[] embedded)
    => [..SshWire.Pack(new byte[32]),50,..SshWire.Pack(who),..SshWire.Text(service),
        ..SshWire.Text("publickey-hostbound-v00@openssh.com"),1,..SshWire.Text(algorithm),..SshWire.Pack(embedded), ..SshWire.Pack([71])];
byte[] Frame(byte[] payload,int flags) =>
    [..SshWire.Pack(key),..SshWire.Pack(payload),..SshWire.Size(flags)];
string algorithm="rsa-sha2-512-cert-v01@openssh.com";
var payload=Packet(algorithm,user,"ssh-connection",key);
var good=Frame(payload,4);
var check=SshWire.UserAuth(new SshWire(good),key,user,true,host=>host.SequenceEqual(new byte[]{71}));
Require(check.data.SequenceEqual(payload) && check.algorithm=="rsa-sha2-512");
void Reject(byte[] request)
{
    try { SshWire.UserAuth(new SshWire(request),key,user,true,host=>host.SequenceEqual(new byte[]{71})); }
    catch (Exception e) when (e is InvalidDataException or IndexOutOfRangeException or ArgumentOutOfRangeException or OverflowException) { return; }
    throw new Exception("Invalid request accepted");
}
for(int i=0;i<good.Length;i++) Reject(good[..i]);
Reject([..good,0]);
var wrongHost=(byte[])payload.Clone();wrongHost[^1]=72;Reject(Frame(wrongHost,4));
Reject(Frame(payload,0));
Reject(Frame(payload,2));
Reject(Frame(Packet(algorithm,"root"u8.ToArray(),"ssh-connection",key),4));
Reject(Frame(Packet(algorithm,user,"ssh-connection",[4]),4));
Reject(Frame(Packet(algorithm,user,"other",key),4));
Reject(Frame(Packet("ssh-rsa",user,"ssh-connection",key),4));
Reject(Frame("arbitrary bytes"u8.ToArray(),4));
var ec = Frame(Packet(SshWire.Ec,user,"ssh-connection",key),0);
Require(SshWire.UserAuth(new SshWire(ec),key,user,false,host=>host.SequenceEqual(new byte[]{71})).algorithm=="ecdsa-sha2-nistp256");
Console.WriteLine("Agent tests passed: absolute and monotonic expiry, packet boundaries, principal, key and signature purpose.");
