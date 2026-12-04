---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "API authentication",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 194,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authentication",
    "api-keys",
    "jwt",
    "oauth-2-0",
    "access-tokens",
    "refresh-tokens",
    "api-authorization",
    "rate-limiting"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "application-security-engineer",
    "web-application-penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API2 Broken Authentication",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa2-broken-authentication/",
      "kind": "official"
    },
    {
      "title": "OWASP REST Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "RFC 6750: OAuth 2.0 Bearer Token Usage",
      "url": "https://www.rfc-editor.org/rfc/rfc6750",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A web page can remember you with a cookie. An API is often called by a mobile app, a script or another server, so each request has to **show its pass** every time. API authentication is about what that pass is (an API key, a token, a certificate), how it is issued, how long it lasts, and how it is checked.

## Definition

API authentication is the process by which an API verifies the identity of the caller (a user, application or service) on each request, typically using bearer tokens (OAuth 2.0 access tokens, often JWTs), API keys, session cookies, HMAC-signed requests or mutual TLS. Weaknesses here are **API2: Broken Authentication** in the OWASP API Security Top 10 (2023).

## Why it matters

If an attacker can obtain, forge, guess or replay a valid credential, every other control works for them. APIs are also easy to automate against, so login and token endpoints face credential stuffing and brute force at scale.

## Core concepts

- **Bearer token**: "whoever bears this token is the user". Sent as `Authorization: Bearer <token>`. Must be protected like a password.
- **Access and refresh tokens**: a short-lived access token for calls, a longer-lived refresh token to get new access tokens.
- **JWT**: a signed token carrying claims (`sub`, `exp`, `aud`). The server must verify the signature, algorithm, expiry and audience.
- **API key**: identifies an application or project, not usually a person. See the API keys page.
- **mTLS**: both sides present certificates. Common between internal services.
- **HMAC request signing**: the client signs the request with a shared secret, used by some cloud and payment APIs.
- **Machine-to-machine**: the OAuth 2.0 client credentials flow, where a service authenticates as itself.

## How it works

Typical token-based flow:

```http
POST /oauth/token HTTP/1.1
Host: auth.example.test
Content-Type: application/x-www-form-urlencoded

grant_type=password&username=maria&password=...&client_id=mobile-app
```

(Modern systems use the authorization code flow with PKCE instead of sending passwords like this. The shape of the result is the same.)

```json
{"access_token":"eyJhbGciOiJSUzI1NiJ9...","token_type":"Bearer","expires_in":900,"refresh_token":"r_8c1..."}
```

Then each API call carries the token:

```bash
curl -s -H "Authorization: Bearer $ACCESS" https://api.example.test/v2/me | jq
```

The API validates on **every request**: signature, issuer, audience, expiry, and that the token has not been revoked where revocation is supported.

## Worked example: checking how a token is validated

In a lab with a JWT-based API:

1. Decode the token (paste it in Burp's Decoder or JWT editor) and read `exp`, `aud` and `alg`.
2. Change one character in the payload and resend. A correct API returns `401`.
3. Wait past `exp` and resend. A correct API returns `401`.
4. Remove the `Authorization` header entirely from each endpoint. Any endpoint that still answers with data is missing authentication.
5. Log out, then reuse the old token. Note whether the server still accepts it until expiry (a design choice you should report if sensitive).

## Attack scenarios

- **Missing authentication** on some endpoints, especially new, internal or "mobile-only" ones.
- **Credential stuffing and brute force** against login or OTP endpoints with no rate limiting.
- **JWT flaws**: unsigned tokens accepted (`alg: none`), weak HMAC secrets, algorithm confusion, missing `exp` or `aud` checks.
- **Token leakage** in URLs, logs, browser storage or error messages.
- **Long-lived tokens** that stay valid for months after a password change.
- **Weak password reset or OTP flows** reachable through the API.

## Common mistakes

- Validating the token at the gateway but not in services that can be reached directly.
- Accepting tokens issued for a different API (no audience check).
- Putting tokens in query strings.
- Using API keys as if they proved which user is calling.

## Defences

- Use a proven identity provider and standard flows (authorization code with PKCE for apps, client credentials for services).
- Validate signature, algorithm (from an allowlist), issuer, audience and expiry on every request.
- Keep access tokens short-lived. Rotate refresh tokens and revoke them on logout and password change.
- Rate-limit and monitor authentication endpoints, and require MFA for sensitive accounts.
- Send tokens only in headers over HTTPS and never log them.

## Practical exercises

1. In a lab, remove the `Authorization` header from every request in Burp's history (use the "Repeat without auth" approach or the Autorize extension) and list endpoints that still return data.
2. Complete the PortSwigger JWT labs and write which validation step each one breaks.
3. Draw the authorization code with PKCE flow from memory.

## Revision questions

1. What does "bearer" mean in "bearer token"?
2. Which five things should an API check when it receives a JWT?
3. Why are access tokens short-lived while refresh tokens last longer?
4. Why should tokens never be placed in URLs?
5. What is the difference between authenticating a user and authenticating an application?
