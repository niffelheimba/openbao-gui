using System.Security.Cryptography.X509Certificates;
using System.Text;

internal static class SshEnrollment
{
    public static int Request(X509Certificate2 leaf, string evidence, string endpoint, string output, bool background)
    {
        if (!Uri.TryCreate(endpoint, UriKind.Absolute, out var uri) ||
            uri.Scheme != Uri.UriSchemeHttps || uri.UserInfo.Length != 0 ||
            uri.PathAndQuery != "/v1/enroll" || uri.Fragment.Length != 0) return 1;

        using var store = new X509Store(StoreName.My, StoreLocation.CurrentUser);
        store.Open(OpenFlags.ReadOnly | OpenFlags.OpenExistingOnly);
        using var identity = store.Certificates.Cast<X509Certificate2>()
            .FirstOrDefault(c => c.HasPrivateKey && c.RawData.AsSpan().SequenceEqual(leaf.RawData));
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
        else if (MessageBox.Show($"Request an SSH user certificate from {uri.Authority} using the slot 9a client certificate? This shares device attestation, including the card serial number.",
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
            using var body = new StringContent(evidence, Encoding.UTF8, "application/json");
            body.Headers.ContentType!.CharSet = null;
            using var response = http.PostAsync(uri, body).GetAwaiter().GetResult();
            if (response.StatusCode == System.Net.HttpStatusCode.Forbidden) return 31;
            if (response.StatusCode != System.Net.HttpStatusCode.OK) return 32;
            using var file = new FileStream(output, FileMode.CreateNew, FileAccess.Write, FileShare.None);
            file.Write(response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult());
            return 0;
        }
        catch (Exception err) when (err is HttpRequestException or OperationCanceledException or IOException)
        {
            return 32;
        }
    }
}
