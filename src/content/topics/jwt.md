---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "JWT",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 426,
  "prerequisites": [
    "digital-signatures",
    "json"
  ],
  "subtopics": [],
  "alsoIn": [
    "b5-web-technologies-and-web-security",
    "b6-api-security"
  ],
  "related": [
    "oauth-2-0",
    "authentication",
    "sessions",
    "access-tokens",
    "hash-functions"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "labs": [
    "portswigger-jwt-behaviour"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: JWT attacks",
      "url": "https://portswigger.net/web-security/jwt",
      "kind": "tutorial"
    },
    {
      "title": "RFC 7519: JSON Web Token (JWT)",
      "url": "https://www.rfc-editor.org/rfc/rfc7519",
      "kind": "standard"
    },
    {
      "title": "OWASP JSON Web Token Cheat Sheet for Java",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-347: Improper Verification of Cryptographic Signature",
      "url": "https://cwe.mitre.org/data/definitions/347.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: JWT",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A JWT (JSON Web Token) is a signed note the server gives you that says who you are and what you may do — for example `{"user":"maria","admin":false}`. You send it back on each request. Because it is signed, the server trusts it *without looking anything up*. JWT attacks are about making the server trust a note you edited: flip `admin` to `true` and get the server to accept it anyway.

Analogy: a wristband at an event with your access level written on it and a tamper-proof seal. JWT bugs are ways to change what the band says while fooling the scanner into thinking the seal is still intact — or realising the scanner never checks the seal at all.

## Definition

A JWT (RFC 7519) is a compact, URL-safe token of three base64url parts — header, payload (claims) and signature — used to carry identity and authorization data. JWT attacks (related to CWE-347, improper signature verification) exploit weak or missing signature validation and unsafe claim handling.

## Why it matters

- JWTs are the token format behind much of modern auth (including many OAuth/OIDC deployments), so breaking one often means **account takeover or privilege escalation**.
- The classic bugs are about *verification*, which is easy to get wrong and easy to test — ideal for bug bounty and BSCP.
- It forces you to understand signatures, which underpins a lot of applied cryptography.

## Mental model

> **A JWT is only as trustworthy as the server's verification step. The claims inside are attacker-editable text; what stops abuse is the signature check. Every JWT bug is a way the server's verification is missing, weak, or trickable into using the wrong key or algorithm.**

Three questions:

1. **Does the server verify the signature at all?** Surprisingly often, no (it just decodes the payload).
2. **Can I change the algorithm?** Forcing `alg: none`, or confusing the server between symmetric (`HS256`) and asymmetric (`RS256`) verification.
3. **Can I influence the key?** Weak secrets (crackable `HS256`), or header fields (`jwk`, `kid`, `jku`) that point verification at a key I control.

## Core concepts

- **Structure**: `header.payload.signature`, each base64url. The header names the algorithm; the payload holds claims; the signature covers header+payload.
- **Symmetric (`HS256`)**: one shared secret signs and verifies. If the secret is weak, it can be cracked offline and tokens forged.
- **Asymmetric (`RS256`)**: a private key signs, a public key verifies. The public key is not secret, which is the root of the "algorithm confusion" bug.
- **`alg: none`**: a legacy "unsigned" option; servers that honour it accept forged tokens.
- **Header injection params**: `kid` (key id), `jwk` (embedded key), `jku` (URL to keys). If the server trusts these from the token, an attacker can point it at their own key.
- **Standard claims**: `exp` (expiry), `aud` (audience), `iss` (issuer), `sub` (subject). Not checking these is its own bug.

## How it works

The server issues a signed token; the client returns it each request; the server verifies the signature and reads the claims to make authorization decisions. The vulnerabilities appear when verification is skipped or weak: a server that only base64-decodes the payload will happily read `admin:true` that you typed in; a server that accepts `alg: none` takes an unsigned token; a server with a weak `HS256` secret can have that secret cracked offline and any token forged; a server that confuses `RS256` and `HS256` can be tricked into verifying with the *public* key as if it were a shared secret. The PortSwigger labs isolate each of these so you can see exactly which verification step fails.

## Deep dive

### The payload is not protected, only the signature proves it
Beginners think "it's a token, it's secure". The claims are plaintext (base64 is not encryption). All the security is in the signature check. So the first test is always: does editing a claim and sending it back change anything? If the server trusts an edited token, there is no verification, full stop — the simplest and still-common bug.

### Algorithm confusion (RS256 → HS256)
When a server uses `RS256`, it verifies with the **public** key, which anyone can obtain. If the verification code can be tricked into treating the token as `HS256`, it will use that public key as the **shared secret** for symmetric verification — and since the attacker also has the public key, they can sign forged tokens with it. This elegant bug is why libraries must pin the expected algorithm rather than trust the token's header.

### Key-injection via header params
`kid`, `jwk` and `jku` exist to help the server find the right key. If the server trusts them from the token, an attacker can supply their own key (`jwk`) or point to a key file they host (`jku`), and the server verifies the forged token against the attacker's key. The defence is to never take the verification key from attacker-controlled token fields.

### Weak secrets are crackable
`HS256` security rests entirely on the secret's strength. Short or dictionary secrets can be cracked offline from a single captured token, after which the attacker forges arbitrary tokens. This is why secrets must be long and random, and why some teams prefer asymmetric signing.

### Claims still need checking
Even with perfect signature verification, failing to check `exp` (replay of old tokens), `aud` (tokens meant for another service) or `iss` (untrusted issuer) is a bug. Verification is necessary but not sufficient.

## Worked example

On PortSwigger's JWT labs (Burp has a built-in JWT editor):

1. Decode a token; edit a claim (e.g. a role) and resend **without** re-signing. If accepted → no verification.
2. Try the `alg: none` lab.
3. Try the **weak secret** lab: crack the `HS256` secret offline from a captured token, then forge.
4. Try the **algorithm confusion** and **`jwk`/`kid`/`jku`** labs.
For each, write which verification step the server got wrong.

## Attack scenarios

- Privilege escalation by editing a role/claim when the server does not verify signatures.
- Full token forgery via `alg: none`, a cracked weak secret, algorithm confusion, or key injection.
- Token replay when `exp` is not checked; cross-service misuse when `aud` is not checked.

## Whitebox: source to sink

Vulnerable (decodes without verifying, or trusts the token's algorithm):

```python
import jwt
# BAD: no verification, or algorithm taken from the token header
claims = jwt.decode(token, options={"verify_signature": False})   # trusts attacker text
```

Safer (verify with a pinned algorithm and key, and check claims):

```python
claims = jwt.decode(
    token,
    key=PUBLIC_KEY,
    algorithms=["RS256"],          # pin the algorithm; do not let the token choose
    audience="my-api",             # check aud
    issuer="https://auth.example", # check iss
)                                  # library checks exp too
```

In review, confirm: signature is verified; the algorithm is pinned server-side; the key does not come from token header fields; `exp`/`aud`/`iss` are checked; and `HS256` secrets are long and random.

## Common mistakes

- **Testers**: not trying the "just edit it" test first; forgetting claim checks (`exp`, `aud`).
- **Developers**: accepting the token's `alg`; honouring `alg: none`; weak `HS256` secrets; trusting `jwk`/`kid`/`jku`; skipping `exp`/`aud`/`iss` validation.

## Defences

1. **Always verify the signature** with a **server-pinned algorithm** and key.
2. **Never** take the verification key or algorithm from attacker-controlled token fields; reject `alg: none`.
3. **Strong, random secrets** for `HS256`, or use asymmetric signing.
4. **Validate standard claims** (`exp`, `aud`, `iss`).
5. Keep token lifetimes short and have a revocation story for sensitive actions.

## Practise this (labs, in order)

1. **PortSwigger — all JWT labs**: unverified signature, `alg: none`, weak secret, algorithm confusion, `jwk`/`kid`/`jku` injection: https://portswigger.net/web-security/jwt
2. Use **Burp's JWT editor** (built in) to manipulate tokens cleanly.
3. **HackTricks — JWT** for a quick attack/field checklist: https://book.hacktricks.wiki/

## Chains

- **JWT forgery → privilege escalation → admin takeover**.
- **OAuth flow (token is a JWT) + weak JWT validation → account takeover** (combine with the OAuth page).
- **Weak secret cracked → forge any user's token → mass impersonation**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"JWT"**, **"algorithm confusion"**, **"alg none"**: https://hackerone.com/hacktivity
- Note which verification mistake each report exploited.

## Interview questions

1. Where does a JWT's security actually live, and what is *not* protected?
2. Explain the RS256→HS256 algorithm-confusion attack.
3. Why is trusting the token's `alg` header dangerous?
4. How can `jwk`/`kid`/`jku` lead to forgery?
5. Name three claims that must be validated even with a correct signature.

## Revision questions

1. What are the three parts of a JWT?
2. Is the payload encrypted? What protects it?
3. What is the first, simplest JWT test to try?
4. Why is a weak `HS256` secret dangerous?
5. What must the server pin instead of trusting the token header?

## WEB1 lab notes: seven JWT scenarios

Condensed from a TryHackMe JWT Security room write-up in the author's own WEB1 prep notes. Each scenario is a different verification mistake; the fix is always server-side, never client trust.

| # | Scenario | What the server got wrong | Fix |
|---|----------|---------------------------|-----|
| 1 | Reading a token | Sensitive data placed in the payload | Treat the payload as readable; never put secrets in it |
| 2 | `alg: none` | Accepted a token with no signature | Reject `none`; pin the algorithm server-side |
| 3 | `None` / `NoNe` casing | Blocklist compared the algorithm case-sensitively | Allowlist exact algorithms instead of blocklisting |
| 4 | Weak HS256 secret | Secret was a short dictionary word, crackable offline | Long random secret, or move to asymmetric signing |
| 5 | RS256-to-HS256 confusion | Verifier reused the RSA public key as an HMAC secret | Fix the algorithm per key; never let the token choose it |
| 6 | Key injection (`jwk`/`jku`/`kid`) | Server trusted a key referenced inside the token | Ignore key hints in the token; use a server-side key set |
| 7 | Audience (`aud`) mix-up | Two applications shared one issuer and skipped `aud` checks | Validate `aud`, `iss` and `exp` independently in each app |

Scenarios 2-3 are both a missing-signature check: an attacker edits the header's algorithm field and strips the signature, and the bug is whether the server actually rejects that instead of merely blocklisting one spelling. Scenario 4 is solved with an offline hash-cracking tool once the signature algorithm is confirmed as HMAC; scenario 5 needs the server's own public key (often published at a JWKS endpoint) resigned as an HMAC secret against a modified JWT library, which is why many real-world fixes simply refuse to let the client choose `alg`. Scenario 6 is the modern version of the same root cause: trusting any token-supplied hint (`kid`, `jwk`, `jku`) about which key or algorithm to use.

### Command reference used while working through the room

- `pip install pyjwt` / a Python virtualenv to decode and re-encode tokens programmatically rather than by hand.
- `hashcat -m 16500 <token-hash-file> <wordlist>` to brute-force a weak HS256 secret offline (mode 16500 is "JWT (JSON Web Token)").
- Burp Repeater to replay a forged token against the protected endpoint and confirm the privilege change.

### Overall lesson

A valid signature only proves the token wasn't *tampered with after signing* — it says nothing about what claims are safe to trust unless the server also pins the algorithm, validates every claim it relies on (`aud`, `iss`, `exp`), and performs its own authorization check rather than assuming "has a valid JWT" means "is allowed to do this."
