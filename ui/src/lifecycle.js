export function inventory(status, certificateStatuses) {
  function certificatePurpose(certificate) {
    const eku = new Set(certificate.ekuOids ?? []);
    const labels = [];
    if (eku.has("1.3.6.1.5.5.7.3.2"))
      labels.push("mTLS / client authentication");
    if (eku.has("1.3.6.1.5.5.7.3.4")) labels.push("S/MIME email protection");
    if (eku.has("1.3.6.1.4.1.311.10.3.12"))
      labels.push("Office document signing");
    if (eku.has("1.3.6.1.5.5.7.3.3")) labels.push("code signing");
    if (!labels.length && eku.size) labels.push("Other certificate usage");
    if (!labels.length) labels.push("No enhanced key usage listed");
    return labels.join(" / ");
  }

  function formatCertificateDate(value) {
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? "Unknown" : new Date(parsed).toLocaleDateString();
  }

  function isExpired(certificate) {
    const parsed = Date.parse(certificate.notAfter);
    return !Number.isNaN(parsed) && parsed <= Date.now();
  }

  function profileExpectedEkus(profile) {
    return profile.expected_eku_oids ?? profile.expectedEkuOids ?? [];
  }

  function certificateMatchesIdentity(certificate, identity) {
    if (!identity) return true;
    const lowered = identity.toLowerCase();
    return (
      (certificate.simpleName ?? "").toLowerCase() === lowered ||
      (certificate.subject ?? "")
        .split(",")
        .some((part) => part.trim().toLowerCase() === `cn=${lowered}`) ||
      (certificate.dnsNames ?? []).some(
        (value) => value.toLowerCase() === lowered,
      ) ||
      (certificate.emailNames ?? []).some(
        (value) => value.toLowerCase() === lowered,
      )
    );
  }

  function matchingConfiguredProfiles(certificate) {
    const profiles = status?.profiles ?? [];
    const identities = new Map(
      (status?.profileIdentities ?? []).map((item) => [item.profileId, item]),
    );
    return profiles.filter((profile) => {
      const expected = profileExpectedEkus(profile);
      const identity = identities.get(profile.id);
      const hasIdentityMatch = identity
        ? certificateMatchesIdentity(certificate, identity.identity) ||
          (identity.san &&
            certificateMatchesIdentity(certificate, identity.san))
        : false;
      const hasEkus =
        expected.length > 0
          ? expected.every((oid) => (certificate.ekuOids ?? []).includes(oid))
          : true;
      return hasIdentityMatch || (!status?.session && hasEkus);
    });
  }

  function configuredPkiMounts() {
    return [
      ...new Set(
        (status?.profiles ?? [])
          .map((profile) => profile.pki_mount ?? profile.pkiMount)
          .filter(Boolean),
      ),
    ];
  }

  function pkiMountForCertificate(certificate) {
    const matches = matchingConfiguredProfiles(certificate);
    const profileMount = matches
      .map((profile) => profile.pki_mount ?? profile.pkiMount)
      .find(Boolean);
    if (profileMount) return profileMount;

    const mounts = configuredPkiMounts();
    return mounts.length === 1 ? mounts[0] : null;
  }

  function isKnownOpenBaoIssuer(certificate) {
    const issuer = (certificate.issuer ?? "").toLowerCase();
    return (
      issuer.includes("northlake pki") ||
      issuer.includes("northlake identity issuing ca") ||
      issuer.includes("openbao")
    );
  }

  function isAppManageableCertificate(certificate) {
    return (
      matchingConfiguredProfiles(certificate).length > 0 ||
      isKnownOpenBaoIssuer(certificate)
    );
  }

  // Preserve the existing Windows action filter. Names are not provenance.
  function isWindowsManagementCandidate(c) {
    const issuer = c.issuer?.trim().toLowerCase();
    if (issuer && issuer === c.subject?.trim().toLowerCase()) return false;
    const known = c.thumbprint && [...certificateStatuses.values()].some((list) =>
      list.some((item) => item.thumbprint?.toLowerCase() === c.thumbprint.toLowerCase()),
    );
    return Boolean(known || isKnownOpenBaoIssuer(c) || /\bnorthlake\b/i.test(issuer || ""));
  }

  function tlsReadiness(certificate) {
    const eku = new Set(certificate.ekuOids ?? []);
    if (eku.has("1.3.6.1.5.5.7.3.2")) {
      return { label: "TLS client-auth ready", className: "good", message: "" };
    }
    if (!eku.size) {
      return {
        label: "No client-auth EKU",
        className: "warning",
        message:
          "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present.",
      };
    }
    return {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication.",
    };
  }

  function expiringSoon(certificate, days = 14) {
    const parsed = Date.parse(certificate.notAfter);
    return (
      !Number.isNaN(parsed) &&
      parsed > Date.now() &&
      parsed <= Date.now() + days * 24 * 60 * 60 * 1000
    );
  }

  return {
    certificatePurpose,
    formatCertificateDate,
    isExpired,
    matchingConfiguredProfiles,
    pkiMountForCertificate,
    isAppManageableCertificate,
    isWindowsManagementCandidate,
    tlsReadiness,
    expiringSoon,
  };
}
