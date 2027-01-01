using System.Security.Cryptography.X509Certificates;
using System.Text;

internal static class SshEnrollment
{
    // The PIV key can have a renewed Windows client leaf while the on-card
    // certificate still awaits an administrator write. Never select by name.
    internal static X509Certificate2? SelectIdentity(X509Store store, X509Certificate2 leaf)
    {
        var now = DateTime.Now;
        var candidates = store.Certificates.Cast<X509Certificate2>()
            .Where(c => c.HasPrivateKey && c.NotBefore <= now && now < c.NotAfter &&
                c.PublicKey.ExportSubjectPublicKeyInfo().AsSpan().SequenceEqual(leaf.PublicKey.ExportSubjectPublicKeyInfo()) &&
                c.Extensions.OfType<X509EnhancedKeyUsageExtension>().Any(ext =>
                    ext.EnhancedKeyUsages.Cast<System.Security.Cryptography.Oid>().Any(oid => oid.Value == "1.3.6.1.5.5.7.3.2")))
            .ToArray();
        var original = candidates.FirstOrDefault(c => c.RawData.AsSpan().SequenceEqual(leaf.RawData));
        if (original != null) return original;
        if (now < leaf.NotAfter || candidates.Length != 1) return null;
        var candidate = candidates[0];
        using var rsa = System.Security.Cryptography.X509Certificates.RSACertificateExtensions.GetRSAPrivateKey(candidate);
        if (rsa is System.Security.Cryptography.RSACng card &&
            card.Key.Provider?.Provider == "Microsoft Smart Card Key Storage Provider" &&
            !card.Key.IsEphemeral) return candidate;
        return null;
    }

    internal sealed class TouchNotice : Form
    {
        protected override bool ShowWithoutActivation => true;

        public TouchNotice(string? message = null)
        {
            Text = "Northlake · SSH certificate";
            StartPosition = FormStartPosition.Manual;
            var area = Screen.PrimaryScreen!.WorkingArea;
            Location = new Point(area.Left + 24, area.Top + 40);
            ClientSize = new Size(430, 124);
            FormBorderStyle = FormBorderStyle.FixedToolWindow;
            TopMost = true;
            ShowInTaskbar = false;
            ControlBox = false;
            Controls.Add(new Label {
                Dock = DockStyle.Fill,
                Padding = new Padding(14),
                Font = SystemFonts.MessageBoxFont,
                Text = message ?? "Approving your SSH window. Tap the YubiKey if it flashes. If Windows Security opens, use only the smart-card PIN for this request."
            });
        }
    }

    private static HttpResponseMessage SendWithTouchNotice(HttpClient http, Uri uri, HttpContent body)
    {
        // Keep the helper's STA responsive while Schannel owns the PIN dialog.
        using var notice = new TouchNotice();
        Task<HttpResponseMessage>? request = null;
        notice.Shown += async (_, _) =>
        {
            request = Task.Run(() => http.PostAsync(uri, body));
            try { await request; }
            catch (Exception) { /* The caller observes the original task below. */ }
            finally { if (!notice.IsDisposed) notice.Close(); }
        };
        notice.ShowDialog();
        return (request ?? throw new OperationCanceledException()).GetAwaiter().GetResult();
    }

    public static int Request(X509Certificate2 leaf, string evidence, string endpoint, string output, bool background, bool touchRequired = true)
    {
        if (!Uri.TryCreate(endpoint, UriKind.Absolute, out var uri) ||
            uri.Scheme != Uri.UriSchemeHttps || uri.UserInfo.Length != 0 ||
            uri.PathAndQuery != "/v1/enroll" || uri.Fragment.Length != 0) return 1;

        using var store = new X509Store(StoreName.My, StoreLocation.CurrentUser);
        store.Open(OpenFlags.ReadOnly | OpenFlags.OpenExistingOnly);
        using var identity = SelectIdentity(store, leaf);
        if (identity == null) return 30;
        // Headless consent only covers the machine-approved URL. Ignore any
        // request to suppress confirmation for a caller-selected destination.
        if (background)
        {
            using var machine = Microsoft.Win32.RegistryKey.OpenBaseKey(Microsoft.Win32.RegistryHive.LocalMachine, Microsoft.Win32.RegistryView.Registry64);
            using var policy = machine.OpenSubKey(@"SOFTWARE\Northlake\PivIssuer");
            if (policy?.GetValue("AutoRenew") is not int enabled || enabled != 1 ||
                policy.GetValue("Endpoint", null, Microsoft.Win32.RegistryValueOptions.DoNotExpandEnvironmentNames) is not string approved ||
                !String.Equals(approved, endpoint, StringComparison.Ordinal)) return 1;
        }
        else if (MessageBox.Show($"Request an SSH user certificate from {uri.Authority} using the selected PIV client certificate? This shares device attestation, including the card serial number.",
            "OpenBao · SSH enrollment", MessageBoxButtons.YesNo, MessageBoxIcon.Question,
            MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 2;
        try
        {
            using var handler = new HttpClientHandler {
                AllowAutoRedirect = false, UseCookies = false, UseProxy = false,
                ClientCertificateOptions = ClientCertificateOption.Manual
            };
            handler.ClientCertificates.Add(identity);
            using var http = new HttpClient(handler) {
                Timeout = TimeSpan.FromSeconds(90), MaxResponseContentBufferSize = 16384
            };
            http.DefaultRequestHeaders.Add("X-PIV-Window", "fixed-5h");
            http.DefaultRequestHeaders.Add("X-PIV-Forwarding", "tcp-v1");
            using var body = new StringContent(evidence, Encoding.UTF8, "application/json");
            body.Headers.ContentType!.CharSet = null;
            using var response = touchRequired
                ? SendWithTouchNotice(http, uri, body)
                : http.PostAsync(uri, body).GetAwaiter().GetResult();
            if (response.StatusCode == System.Net.HttpStatusCode.Forbidden) return 31;
            if (response.StatusCode != System.Net.HttpStatusCode.OK) return 32;
            using var file = new FileStream(output, FileMode.CreateNew, FileAccess.Write, FileShare.None);
            file.Write(response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult());
            return 0;
        }
        catch (Exception err) when (err is HttpRequestException or OperationCanceledException or IOException)
        {
            if (err is HttpRequestException { HttpRequestError: HttpRequestError.SecureConnectionError } &&
                err.GetBaseException() is System.ComponentModel.Win32Exception { NativeErrorCode: unchecked((int)0x80090304) })
                return 37;
            return err switch
            {
                OperationCanceledException => 33,
                HttpRequestException { HttpRequestError: HttpRequestError.SecureConnectionError } => 34,
                HttpRequestException => 35,
                _ => 36
            };
        }
    }
}
