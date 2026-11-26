---
id: client-certificates
title: Client Certificates (mTLS)
sidebar_label: Client Certificates (mTLS)
sidebar_position: 5
---

# Client Certificates (mTLS)

Some APIs don't just want to know who they are. They want to know who *you* are. With mutual TLS (mTLS), your client presents its own certificate during the TLS handshake, and the server only lets you in if it trusts it.

Voiden handles this for you. Add a certificate once in **Settings → Network → Client certificates**, tell it which hosts it belongs to, and Voiden attaches it to every matching HTTP, WebSocket and gRPC request.

:::info Available from 2.5.0-beta.1
Client certificates are part of the 2.5.0 beta. Update Voiden if you don't see **Client certificates** under Network.
:::

---

## Add a certificate

1. Open a project. Certificates are set **per project**, so Voiden asks you to open one first.
2. Go to **Settings → Network → Client certificates** and click **Add**.

<img src="/img/geetingstarted/client-certificates-network.png" alt="Client certificates section in Network settings" style={{width: '75%', borderRadius: "12px"}} />

3. Fill in the form:

| Field | What to enter |
| --- | --- |
| **Name** | A label for this certificate, such as `payments-mtls`. `auto` and `none` are reserved. |
| **Hosts** | The hosts that should receive this certificate, separated by commas, such as `api.example.com, *.internal, localhost:8443`. See [Host matching](#host-matching). |
| **Format** | Pick **PEM certificate + key** (a **Certificate file** and a **Private key file**) or **PFX / P12 bundle** (one file). |
| **Passphrase** _(optional)_ | The passphrase if your key or bundle is encrypted. It's masked while you type. You can also use a variable such as `{{CLIENT_CERT_PASS}}`. |
| **CA certificate** _(optional)_ | For servers signed by a private CA. Accepts `.pem`, `.crt` and `.cer` files. |

<img src="/img/geetingstarted/client-certificates-add.png" alt="Add client certificate form" style={{maxHeight: '680px', width: 'auto', maxWidth: '100%', borderRadius: '12px'}} />

4. Click **Check certificate** to make sure it loads before you save. You'll see the subject, the issuer and the expiry date, or a clear message about what's wrong. An expired certificate still loads, but Voiden warns you.
5. Click **Add**. When you edit an existing certificate, the button reads **Save**.

The list shows each certificate with a PEM or PFX label and its hosts. Use the edit and delete icons to change or remove one. Deleting a profile never deletes the certificate files on disk. If you close the dialog with unsaved edits, Voiden asks before discarding them.

---

## Host matching

Each certificate lists the hosts it applies to. Patterns are case-insensitive.

| Pattern | Matches |
| --- | --- |
| `api.bank.com` | `api.bank.com` on any port |
| `api.bank.com:8443` | `api.bank.com` on port 8443 only (the scheme's default port is used when the URL has none) |
| `*.payments.internal` | Any subdomain, such as `a.payments.internal`, but not `payments.internal` itself. List it too if you need it. |

The **first** certificate with a matching pattern wins. If none matches, the request goes out without a certificate.

---

## Choose a certificate per request

Most of the time automatic matching is all you need. When it isn't, add a `client_certificate` row to the request's **Options** block:

| Value | Behavior |
| --- | --- |
| `auto` _(default)_ | Use the first certificate whose hosts match the URL. |
| A certificate name | Always use that certificate, whatever the host. |
| `none` | Never send a certificate. Handy for checking that the server really rejects you without one. |

`client_certificate` is read from the request's own Options block. It isn't inherited from `.voiden-inherited.void`. gRPC requests have no Options block, so they always use host matching.

---

## Where it's stored

Certificates are saved in `.voiden/certificates.yaml` inside your project. You can edit them in Settings or in the file directly.

```yaml
# .voiden/certificates.yaml
profiles:
  payments-mtls:
    hosts: ["*.payments.internal", "api.bank.com:8443"]
    cert: ./certs/{{ENV}}/client.pem     # relative to the project root
    key: ./certs/{{ENV}}/client.key
    ca: ./certs/ca.pem                   # optional
    passphrase: "{{CLIENT_CERT_PASS}}"   # optional, for an encrypted key
  partner-pfx:
    hosts: ["partner.example.com"]
    pfx: ./certs/partner.p12
    passphrase: "{{PARTNER_PFX_PASS}}"
```

- A profile uses either `cert` + `key` (PEM) or `pfx` (PKCS#12), never both. `ca` is optional.
- `cert`, `key`, `pfx`, `ca` and `passphrase` can contain [`{{variables}}`](../../core-features-section/variables/overview.md), so one profile can switch certificates with the selected environment.
- Relative paths are resolved against the project root.
- The file is **local to you** and is kept out of Git, like private environments. Client certificates usually belong to one person, and the file may hold a passphrase.
- The private key is read and used by Voiden's main process only. It never reaches the editor UI or plugins.

---

## Troubleshooting

A request fails **before it is sent** when something about the certificate is wrong, and the error names the profile. The usual suspects:

- `certificates.yaml` isn't valid YAML, or a profile is missing `hosts`.
- A referenced file is missing or can't be read.
- A `{{variable}}` in a path isn't set in the active environment.
- The key can't be loaded, for example because of a wrong passphrase.

After a successful request, the profile that was used is reported in the response's request metadata as `clientCertificate`.

---

## Current limitations

- The `voiden run` CLI doesn't apply client certificates yet.
- Certificates are managed per project, so there's no global certificate list.

:::tip
Seeing certificate errors on a test server you control? **Disable TLS Verification** in the same Network section skips server certificate validation, but it's for testing only. It doesn't present your client certificate.
:::
