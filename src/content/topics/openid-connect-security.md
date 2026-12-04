---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "OpenID Connect security",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 173,
  "prerequisites": [
    "openid-connect"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "oauth-2-0-vulnerabilities",
    "jwt-vulnerabilities",
    "open-redirects",
    "authentication-vulnerabilities"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "browser-devtools",
    "burp-suite"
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
      "title": "RFC 7519: JSON Web Token",
      "url": "https://www.rfc-editor.org/rfc/rfc7519",
      "kind": "standard"
    },
    {
      "title": "PortSwigger: OAuth authentication",
      "url": "https://portswigger.net/web-security/oauth",
      "kind": "tutorial"
    },
    {
      "title": "OWASP OAuth 2.0 Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

OAuth answers "may this app access my data?". OpenID Connect (OIDC) adds "who is this person?". It gives the app a signed **ID token**, a small JWT saying "this is user 123, authenticated by this provider at this time". Security depends on the app checking that token properly.

## Definition

OpenID Connect is an identity layer on top of OAuth 2.0 that lets a client verify a user's identity using an ID token (a signed JWT) issued by an identity provider, and obtain basic profile claims.

## Why it matters

Single sign-on is everywhere. Mistakes in token validation or flow handling let attackers log in as someone else.

## Core concepts

- **ID token**: JWT with claims `iss` (issuer), `sub` (user), `aud` (client), `exp`, `iat`, `nonce`.
- **Validation**: verify signature, `iss`, `aud`, `exp`, `nonce`.
- **`nonce`**: ties the token to the login request (replay protection).
- **`sub`** is the stable user identifier; email can change or be unverified.
- **Authorization code flow with PKCE** is recommended.
- **Discovery**: `/.well-known/openid-configuration`.

## How it works

Decoded ID token payload:

```json
{"iss":"https://auth.provider.test","sub":"248289761001","aud":"APP123",
 "exp":1767225600,"iat":1767222000,"nonce":"n-0S6_WzA2Mj","email":"alice@example.test"}
```

The app must check that `aud` is its own client ID and `iss` is the expected provider.

## Worked example: mistakes to test for

1. **Missing `aud` check**: a token issued to another app is accepted. Test in a lab by using a token minted for a different client.
2. **Using email as the identity**: if the app matches users by `email` and the provider does not verify it, an attacker registers with a victim's email at a weak provider.
3. **No signature check or `alg: none`**: the token content is trusted without verification.
4. **Missing nonce or state checks**: replayed or injected logins.

Report each with the exact token claims and what the app accepted.

## Attack scenarios

- Token substitution across clients.
- Account takeover via unverified email.
- Accepting unsigned or wrongly signed tokens.
- Login CSRF without `state`.

## Common mistakes

- Skipping any of the standard validations.
- Using `email` instead of `iss` + `sub`.

## Defences

- Use a maintained OIDC library and validate every claim.
- Identify users by the pair `iss` and `sub`.
- Use the code flow with PKCE, `state` and `nonce`.
- Require verified email before linking accounts.

## Practical exercises

1. Decode an ID token in a lab and list each claim's purpose.
2. Read the discovery document of a public provider.

## Revision questions

1. What does OIDC add to OAuth?
2. Which claims must be validated?
3. What does `nonce` prevent?
4. Why not use email as the identifier?
5. What is `aud`?
