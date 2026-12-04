---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "OAuth 2.0 vulnerabilities",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 172,
  "prerequisites": [
    "oauth-2-0"
  ],
  "subtopics": [
    {
      "id": "redirect-uri-validation",
      "title": "Redirect URI validation"
    },
    {
      "id": "state-parameter",
      "title": "State parameter"
    },
    {
      "id": "implicit-flow-weaknesses",
      "title": "Implicit-flow weaknesses"
    }
  ],
  "alsoIn": [],
  "related": [
    "authentication-vulnerabilities",
    "open-redirects",
    "jwt-vulnerabilities",
    "cross-site-request-forgery"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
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
      "title": "PortSwigger: OAuth 2.0 authentication vulnerabilities",
      "url": "https://portswigger.net/web-security/oauth",
      "kind": "tutorial"
    },
    {
      "title": "RFC 9700: OAuth 2.0 Security Best Current Practice",
      "url": "https://www.rfc-editor.org/rfc/rfc9700",
      "kind": "standard"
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

"Sign in with Google" is OAuth in everyday use. Instead of giving a new website your password, you are sent to Google, you approve, and Google hands the website a **temporary pass** (a code, then a token). The website never sees your password. Attacks target the hand-over: if the pass can be sent to the wrong place or reused, an attacker gets into your account.

## Definition

OAuth 2.0 is an authorisation framework that lets a client application obtain limited access to a user's resources on a server without receiving the user's credentials. It is often (mis)used for login; OpenID Connect adds a proper identity layer on top.

## Why it matters

OAuth flaws lead directly to **account takeover**. The protocol has many options, and implementation mistakes in redirect handling, state and token storage are common.

## Core concepts

- **Roles**: resource owner (you), client (the website), authorisation server (Google), resource server (API).
- **Authorization code flow**: the browser returns with a short-lived `code`, which the client's server exchanges for tokens.
- **`redirect_uri`**: where the code or token is delivered after approval.
- **`state`**: a random value that ties the response to the user's own request (protects against CSRF).
- **PKCE**: an extra proof that the app that asked for the code is the one exchanging it.
- **Scopes**: the permissions requested.
- **Implicit flow**: tokens returned in the URL fragment. Older and discouraged.

## How it works

Step 1, the client sends the user to the provider:

```http
GET /authorize?response_type=code&client_id=APP123
    &redirect_uri=https://app.example.test/callback
    &scope=openid%20email&state=9f8a7b6c HTTP/1.1
Host: auth.provider.test
```

Step 2, after approval the browser returns:

```http
GET /callback?code=SplxlOBeZQQYbYS6WxSbIA&state=9f8a7b6c HTTP/1.1
Host: app.example.test
```

Step 3, the app exchanges the code on the server side, over a back channel, for tokens.

## Worked example: a loose redirect_uri

1. The provider only checks that `redirect_uri` **starts with** `https://app.example.test`.
2. The tester finds an open redirect on `app.example.test` (`/go?url=...`).
3. The crafted authorisation link uses `redirect_uri=https://app.example.test/go?url=https://evil.test/collect`.
4. After the victim approves, the `code` is delivered to the redirect and forwarded to `evil.test`.
5. The attacker uses the code (if the client secret or PKCE is not enforced) to log in as the victim.

In a lab report: show the accepted `redirect_uri` and state that it must be matched exactly. Do not use a real person's account.

## Attack scenarios

- Stealing the code or token through a weak `redirect_uri` plus an open redirect.
- Missing or unchecked `state`, allowing a login CSRF that links the attacker's account to the victim.
- Authorization code reuse or a code without PKCE.
- Implicit flow tokens leaking through the browser history or Referer.
- Trusting identity data the client supplied instead of validating the token (account mix-ups).
- Excess scopes that give the app more than it needs.

## Common mistakes

- Pattern matching on `redirect_uri` instead of exact match.
- Not generating and verifying `state` per request.
- Putting tokens in URLs.
- Using OAuth access tokens as proof of identity without OpenID Connect checks.

## Defences

- Register exact redirect URIs and compare them exactly.
- Use the authorization code flow with PKCE, never implicit.
- Generate a random `state` for each request and verify it.
- Validate tokens (issuer, audience, expiry, signature) and request minimum scopes.
- Keep codes short-lived and single use.

## Practical exercises

1. Draw the authorization code flow and mark where `state` and `redirect_uri` are checked.
2. Complete the PortSwigger OAuth lab on an unprotected `redirect_uri`.
3. Read the scopes an app has requested on one of your own accounts and remove what it does not need.

## Revision questions

1. What problem does OAuth solve?
2. Why must `redirect_uri` be matched exactly?
3. What does `state` protect against?
4. What does PKCE add?
5. Why is an OAuth access token alone not proof of who the user is?
