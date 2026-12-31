# Attach this policy only to the verified OIDC pilot identity.
path "sys/capabilities-self" {
  capabilities = ["update"]
  required_parameters = ["paths"]
  allowed_parameters = {
    "paths" = []
  }
}

path "pki_piv_pilot/sign/desktop-dedicated-ssh" {
  capabilities = ["update"]
  required_parameters = ["csr", "common_name", "alt_names", "exclude_cn_from_sans", "format"]
  allowed_parameters = {
    "csr"                  = []
    "common_name"          = ["nicholas@idm.northlake.dev"]
    "alt_names"            = ["nicholas@northlake.dev"]
    "exclude_cn_from_sans" = [true]
    "format"               = ["pem"]
  }
}
