---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Identity on the web",
  "title": "TLS",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 149,
  "prerequisites": [
    "asymmetric-encryption",
    "certificates",
    "hash-functions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "https",
    "hash-functions",
    "dns",
    "http"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "wireshark",
    "browser-devtools"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist"
  ],
  "references": [
    {
      "title": "Mozilla: Server Side TLS guidelines",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security",
      "kind": "official"
    },
    {
      "title": "RFC 8446: TLS 1.3",
      "url": "https://www.rfc-editor.org/rfc/rfc8446",
      "kind": "standard"
    },
    {
      "title": "OWASP Transport Layer Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

Sending data over plain HTTP is like writing on a postcard: every post office on the way can read it. TLS (Transport Layer Security) is the sealed, tamper-evident envelope plus an ID check. Before any secret travels, the two sides agree on a secret key, and your browser checks that the server really is who it claims to be.

## Definition

TLS is a protocol that gives a connection three things: **confidentiality** (encryption), **integrity** (changes are detected) and **authentication** (the server, and optionally the client, proves identity with certificates).

## Why it matters

Without TLS, anyone on the network path (a café Wi-Fi owner, an ISP, an attacker on the same network) can read passwords and cookies and change pages. Misconfigured TLS gives a false sense of safety.

## Core concepts

- **Certificate**: a signed document that binds a domain name to a public key.
- **Certificate Authority (CA)**: a trusted organisation that signs certificates. Browsers ship with a list of trusted CAs.
- **Chain of trust**: server certificate, intermediate, root.
- **Handshake**: the opening exchange in which the two sides agree on a version, a cipher suite and keys.
- **Asymmetric vs symmetric**: public-key cryptography is used to agree on keys; fast symmetric encryption (for example AES-GCM) protects the data.
- **Forward secrecy**: session keys are temporary, so stealing the server key later does not decrypt old traffic.
- **Versions**: TLS 1.2 and 1.3 are current. SSL and TLS 1.0/1.1 are obsolete.

## How it works

A simplified TLS 1.3 connection:

```text
Client -> Server : ClientHello (versions, ciphers, key share, SNI = shop.example.test)
Server -> Client : ServerHello (chosen cipher, key share) + Certificate + proof it owns the key
Both             : compute the same session keys
Client           : verifies certificate (valid dates, name matches, trusted chain)
Both             : exchange encrypted application data (HTTP)
```

You can inspect it:

```bash
openssl s_client -connect shop.example.test:443 -servername shop.example.test </dev/null | head -30
```

## Worked example: reading a test result

A scan of a lab server shows:

```text
Protocols: TLS 1.0 enabled, TLS 1.2 enabled
Cipher:    TLS_RSA_WITH_3DES_EDE_CBC_SHA accepted
Certificate: CN=old.example.test, expired 2025-03-01
HSTS: not set
```

What to report and why:
- TLS 1.0 and a 3DES cipher: obsolete, vulnerable to known attacks. Disable them.
- Expired certificate: browsers show a warning; users learn to click through, which helps real attackers.
- No HSTS: the first request may go over HTTP and can be downgraded or intercepted.

## Attack scenarios

- **Downgrade and stripping**: a man-in-the-middle keeps the user on HTTP.
- **Weak protocols or ciphers** that allow decryption.
- **Wrong or self-signed certificates** that users accept.
- **Mixed content**: an HTTPS page loading scripts over HTTP.
- **Stolen private key or a rogue CA** allowing impersonation.

## Common mistakes

- Using TLS only on the login page.
- Ignoring certificate expiry.
- Leaving old protocol versions enabled "for compatibility".
- Disabling certificate checks in code (`verify=False`) and forgetting to turn it back on.

## Defences

- Enable TLS 1.2 and 1.3 only, with modern cipher suites and forward secrecy.
- Redirect HTTP to HTTPS and send `Strict-Transport-Security`.
- Renew certificates automatically and monitor expiry.
- Never disable certificate verification in clients.

## Practical exercises

1. Run `openssl s_client` against a site you use and find the certificate issuer and expiry date.
2. Open DevTools Security tab (or the padlock) on three sites and compare protocol versions.
3. In Wireshark on a test machine, capture a TLS handshake and find the ClientHello.

## Revision questions

1. What three guarantees does TLS give?
2. What does a certificate bind together?
3. Why is forward secrecy valuable?
4. Why is `verify=False` dangerous?
5. Which versions should be disabled today?
