---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "JWT vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 171,
  "prerequisites": [
    "jwt"
  ],
  "subtopics": [
    {
      "id": "signature-validation-flaws",
      "title": "Signature validation flaws"
    },
    {
      "id": "algorithm-confusion",
      "title": "Algorithm confusion"
    },
    {
      "id": "key-handling",
      "title": "Key handling"
    }
  ],
  "alsoIn": [],
  "related": [
    "jwt",
    "authentication",
    "access-tokens",
    "digital-signatures"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist",
    "api-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger: JWT attacks",
      "url": "https://portswigger.net/web-security/jwt",
      "kind": "tutorial"
    },
    {
      "title": "RFC 7519: JSON Web Token (JWT)",
      "url": "https://www.rfc-editor.org/rfc/rfc7519",
      "kind": "standard"
    },
    {
      "title": "RFC 8725: JSON Web Token Best Current Practices",
      "url": "https://www.rfc-editor.org/rfc/rfc8725",
      "kind": "standard"
    }
  ]
}
---
## Definition

A JSON Web Token (JWT) is a signed set of claims, usually used as an access token. JWT vulnerabilities are mistakes in how an application creates, validates or trusts these tokens.

## Why it matters

If a server accepts a forged or altered token, an attacker can become any user. Because JWTs are self-contained, the server may not check anything else.

## Core concepts

- **Structure**: three Base64URL parts separated by dots: header, payload (claims) and signature.
- **Signing algorithms**: HMAC (shared secret, `HS256`) and public-key (`RS256`, `ES256`).
- **Claims**: `sub` (subject), `exp` (expiry), `iss` (issuer), `aud` (audience).
- **Signed, not encrypted**: anyone can read the payload; the signature only proves it was not changed.
- **Validation** must check the signature, the algorithm, expiry, issuer and audience.

## How it works

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhbGljZSIsInJvbGUiOiJ1c2VyIn0.<signature>
header  = {"alg":"HS256","typ":"JWT"}
payload = {"sub":"alice","role":"user"}
```

The server recomputes the signature over header and payload using its key and compares. If they match, it trusts the claims. Mistakes appear where this check is skipped or weakened.

## Attack scenarios

- **Signature not verified**: the server decodes the payload but never checks the signature, so any edit is accepted.
- **`alg: none`** accepted by a library, which removes the signature requirement.
- **Algorithm confusion**: a server that expects an RSA public-key signature also accepts HMAC and uses the public key as the HMAC secret.
- **Weak HMAC secret** that can be guessed offline.
- **Untrusted header fields** such as `jku`, `jwk` or `kid` that let an attacker point the server at their own key material.
- **Chain**: a role claim is changed to `admin` and the application uses it for access control.

## Defences

- Use a well-maintained library and pin the accepted algorithms; never accept `none`.
- Verify signature, `exp`, `iss` and `aud` on every request.
- Use long random secrets or asymmetric keys, and rotate them.
- Ignore `jwk`, `jku` and untrusted `kid` values, or restrict them to a known set.
- Keep tokens short-lived, and keep revocation and sensitive state on the server.

## Practical exercises

1. Decode a token from a lab with `base64 -d` or Burp's Decoder and read its claims.
2. Complete the PortSwigger JWT labs, writing down which validation step each one missed.

## Revision questions

1. Why can anyone read the contents of a JWT, and what does the signature add?
2. How does algorithm confusion work?
3. Which claims should a server always validate?
