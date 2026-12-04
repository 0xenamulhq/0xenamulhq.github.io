---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Session management vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 170,
  "prerequisites": [
    "sessions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sessions",
    "cookies",
    "cross-site-request-forgery",
    "jwt",
    "authentication-vulnerabilities",
    "cross-site-scripting-xss",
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
      "title": "PortSwigger Web Security Academy: Authentication (session handling)",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Session Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-384: Session Fixation",
      "url": "https://cwe.mitre.org/data/definitions/384.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Session Management Testing",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "HackTricks: cookies & sessions",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

After you log in, the site gives you a session token (usually a cookie) that says "this is the logged-in Maria". From then on, that token *is* your identity to the site. Session management vulnerabilities are all the ways that token can be stolen, guessed, fixed in advance, or kept alive too long — any of which lets an attacker become you without knowing your password.

Analogy: a wristband you get after showing ID at the door. If the wristbands are easy to copy, can be slipped onto you before you arrive, are never cut off, or fall off where others can grab them, the ID check at the door stops mattering.

## Definition

Session management vulnerabilities are weaknesses in how an application creates, transmits, stores, validates and ends session tokens, enabling attacks such as session hijacking (stealing a token), session fixation (CWE-384, forcing a known token onto a victim), and session prediction (guessing tokens). They sit alongside authentication: authentication proves identity once; session management maintains it afterwards.

## Why it matters

- The session token is a password-equivalent after login; compromise it and you skip authentication entirely.
- These bugs chain with XSS (token theft), CSRF (riding the session), and poor cookie flags, tying several topics together.
- Correct session handling is a staple of secure-coding reviews and exams.

## Mental model

> **The session token is the keys to the account for its whole lifetime. Attack/defend it across five moments: how it is created (random? predictable?), transmitted (HTTPS? leaking in URLs?), stored (HttpOnly? reachable by JS?), bound (to the user/context?), and destroyed (on logout? on privilege change? ever?).**

Walk the token's life:

1. **Creation** — unpredictable, high-entropy, server-generated.
2. **Transmission** — only over HTTPS; never in URLs or logs.
3. **Storage** — `HttpOnly` (not readable by JS), `Secure`, sensible `SameSite`.
4. **Binding & rotation** — issued fresh at login (defeats fixation); rotated on privilege change.
5. **Destruction** — invalidated server-side on logout and after inactivity/expiry.

## Core concepts

- **Session hijacking**: using someone else's token (stolen via XSS, network sniffing, logs, or a leak).
- **Session fixation**: setting a known token on the victim *before* they log in, so after login the attacker already knows their session token. Defeated by issuing a new token at login.
- **Session prediction**: tokens with low entropy or patterns that can be guessed/brute-forced.
- **Cookie flags**: `HttpOnly` (blocks JS access), `Secure` (HTTPS only), `SameSite` (cross-site behaviour).
- **Lifecycle**: idle and absolute timeouts; server-side invalidation on logout; rotation on authentication-state changes.

## How it works

The server issues a token at login and trusts it on every later request. Vulnerabilities appear at each lifecycle moment: a predictable token can be guessed; a token sent over HTTP or placed in a URL can be captured; a token readable by JavaScript can be stolen by XSS; a token the app accepts *before* login (and does not rotate at login) enables fixation; a token that stays valid forever, or after logout, extends an attacker's window. You test by inspecting the token's randomness, its cookie flags, whether it changes at login, and whether logout actually invalidates it server-side.

## Deep dive

### Fixation is about *when* the token is set, not stolen
Session fixation is subtle: the attacker does not steal the victim's token afterwards; they *plant* a token they already know (via a URL parameter the app accepts, a subdomain cookie, or similar) and get the victim to log in with it. If the app keeps the same token across the login boundary, the attacker now shares the authenticated session. The one-line fix — **always issue a brand-new session token at login** — kills the entire class. Recognising "does the token change at login?" is the key test.

### Logout must invalidate server-side
A common real bug: "logout" just deletes the cookie in the browser, but the token still works if replayed. True logout invalidates the session on the server. Test by capturing a token, logging out, then replaying the token — if it still works, that is a finding.

### Cookie flags are small but decisive
`HttpOnly` is what stops XSS from reading the session cookie (turning many XSS-to-ATO chains into merely XSS-acts-as-user). `Secure` stops it leaking over HTTP. `SameSite` reduces CSRF. Missing flags are quick, common findings, and they interact with other bugs — which is why session and XSS/CSRF are taught together.

### Tokens in URLs leak everywhere
A session identifier in a URL ends up in browser history, server and proxy logs, and the `Referer` header sent to other sites. Session tokens belong in cookies (or appropriate headers for APIs), never in URLs.

## Worked example

On PortSwigger's authentication/session labs:

1. Capture your session token. Check randomness (does it look high-entropy?) and cookie flags (`HttpOnly`, `Secure`, `SameSite`).
2. Fixation test: see whether the token changes when you log in. If not, reason about the fixation risk.
3. Logout test: log out, replay the old token — does the server still accept it?
4. Note which lifecycle moment failed.

## Attack scenarios

- Hijacking a session via XSS (no `HttpOnly`), network capture (no HTTPS), or a leaked URL token.
- Session fixation: pre-setting a token so the attacker shares the victim's post-login session.
- Guessing predictable tokens.
- Replaying a token after the user "logged out" because the server never invalidated it.

## Whitebox: source to sink

Vulnerable (keeps the same session across login; weak cookie flags):

```python
# does not rotate the session id at login → fixation; cookie missing flags
session['user_id'] = user.id
response.set_cookie('session', sid)            # no HttpOnly/Secure/SameSite
```

Safer (new token at login; strong flags; real logout):

```python
rotate_session()                               # issue a brand-new session id at login
response.set_cookie('session', new_sid,
                    httponly=True, secure=True, samesite='Lax')
# logout: delete the session server-side, not just the cookie
```

In review, confirm: tokens are server-generated and high-entropy; the session id rotates at login and privilege change; cookies use `HttpOnly`/`Secure`/`SameSite`; logout and timeouts invalidate server-side; tokens never appear in URLs.

## Common mistakes

- **Testers**: not testing fixation (token change at login) or server-side logout invalidation; ignoring cookie flags.
- **Developers**: reusing the pre-login token; missing cookie flags; client-only logout; infinite session lifetime; tokens in URLs; home-grown token generation with low entropy.

## Defences

1. **High-entropy, server-generated tokens**; use the framework's session manager, not a custom one.
2. **Rotate the session id at login** (and on privilege change) to defeat fixation.
3. **`HttpOnly` + `Secure` + `SameSite`** cookies; never put tokens in URLs.
4. **Invalidate server-side** on logout; enforce idle and absolute timeouts.
5. HTTPS everywhere.

## Practise this (labs, in order)

1. **PortSwigger — authentication labs** (session handling, token weaknesses) and the **JWT** labs for token-based sessions: https://portswigger.net/web-security/authentication
2. **OWASP Session Management Cheat Sheet** for the full control list: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
3. **HackTricks — cookies & sessions** for testing tricks: https://book.hacktricks.wiki/

## Chains

- **XSS (no HttpOnly) → steal session token → session hijack → account takeover**.
- **Session fixation → shared session → access victim's account**.
- **Weak logout + shared/public device → session replay**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"session fixation"**, **"session"**, **"HttpOnly"** — note which lifecycle failure each exploited: https://hackerone.com/hacktivity

## Interview questions

1. What is the difference between authentication and session management?
2. Explain session fixation and the one-line fix.
3. Why must logout invalidate the session server-side?
4. What does `HttpOnly` protect, and how does it change XSS impact?
5. Why should session tokens never appear in URLs?

## Revision questions

1. What is the session token equivalent to after login?
2. Name the five lifecycle moments to test.
3. What single change prevents session fixation?
4. Which three cookie flags matter and what does each do?
5. How do you test whether logout really works?
