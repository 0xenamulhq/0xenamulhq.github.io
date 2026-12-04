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
    "cross-site-request-forgery",
    "oauth-2-0",
    "openid-connect-security",
    "jwt",
    "authentication"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "PortSwigger Web Security Academy: OAuth 2.0 authentication vulnerabilities",
      "url": "https://portswigger.net/web-security/oauth",
      "kind": "tutorial"
    },
    {
      "title": "OAuth 2.0 Security Best Current Practice (RFC 9700)",
      "url": "https://www.rfc-editor.org/rfc/rfc9700",
      "kind": "standard"
    }
  ],
  "depth": "standard"
}
---
## In plain words

The OAuth 2.0 bugs — `redirect_uri` flaws, missing `state`, token validation gaps, "log in with X" takeovers — are covered in full on the **[OAuth 2.0](../topics/oauth-2-0/)** deep-dive page. This is a short pointer; go there for the mental model, labs, chains and interview questions.

## Definition

OAuth 2.0 vulnerabilities are flaws in the authorization/authentication flow between the resource owner, client, authorization server and resource server — most commonly loose `redirect_uri` validation, missing/unchecked `state`, accepting tokens without audience checks, and unsafe use of OAuth for authentication. Detailed on the **[OAuth 2.0](../topics/oauth-2-0/)** page.

## Why it matters

"Log in with X" is everywhere, so these bugs often mean account takeover across many apps. They are logic bugs scanners miss — strong bounty value. Full treatment on the OAuth page.

## Core concepts

Levers (expanded on the OAuth page): `redirect_uri` (exact-match or capturable?), `state` (present, bound, verified?), token validation (audience/issuer/expiry), and whether OAuth access is wrongly used as proof of identity without OpenID Connect.

## How it works

The flow passes a code/token between parties; each bug is a step that failed to validate who the request came from, where the response may go, or whether a token belongs to this user and app. See the **[OAuth 2.0](../topics/oauth-2-0/)** page.

## Attack scenarios

Authorization-code capture via loose `redirect_uri` or an open redirect on an allowed domain, login CSRF via missing `state`, and token reuse across apps — all with labs on the OAuth page.

## Defences

Exact-match `redirect_uri`; authorization code + PKCE; mandatory bound `state`; full token validation; OIDC for authentication. Full list on the **[OAuth 2.0](../topics/oauth-2-0/)** page.

## Revision questions

1. Which OAuth parameter is the most attacked, and why?
2. What is `state` for?
3. Which page here covers this topic in depth?
