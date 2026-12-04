---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Cross-Site Request Forgery",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 157,
  "prerequisites": [
    "cookies",
    "same-origin-policy"
  ],
  "subtopics": [
    {
      "id": "anti-csrf-tokens",
      "title": "Anti-CSRF tokens"
    },
    {
      "id": "samesite-cookies",
      "title": "SameSite cookies"
    },
    {
      "id": "origin-and-referer-checks",
      "title": "Origin and Referer checks"
    }
  ],
  "alsoIn": [],
  "related": [
    "cookies",
    "same-origin-policy",
    "sessions",
    "cors",
    "broken-access-control",
    "oauth-2-0"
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
      "title": "PortSwigger Web Security Academy: Cross-site request forgery (CSRF)",
      "url": "https://portswigger.net/web-security/csrf",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Cross-Site Request Forgery Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-352: Cross-Site Request Forgery (CSRF)",
      "url": "https://cwe.mitre.org/data/definitions/352.html",
      "kind": "standard"
    },
    {
      "title": "MDN: SameSite cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite",
      "kind": "official"
    },
    {
      "title": "HackTricks: CSRF",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Your browser automatically attaches your cookies to any request to a site you are logged into — even a request triggered by a *different* site. CSRF abuses that: an attacker's page quietly makes your browser send a state-changing request to a site where you are logged in (change your email, transfer money), and the site, seeing your valid cookie, does it. You never clicked "confirm" on the real site.

Analogy: you are logged into your bank in one tab. You visit a booby-trapped page in another. That page whispers an instruction in your browser's ear — "tell the bank to send $500 to me" — and because your browser still carries your bank wristband, the teller obeys.

## Definition

CSRF (CWE-352) is an attack that forces an authenticated user's browser to send an unwanted state-changing request to a web application in which they are authenticated, exploiting the browser's automatic inclusion of credentials (cookies) with cross-site requests.

## Why it matters

- It performs actions **as the victim** without stealing anything, so the impact is whatever the victim can do: change account details, make purchases, escalate privileges.
- It is a rite-of-passage web bug and a common bounty finding on actions that lack proper tokens.
- Understanding it forces you to understand cookies, the Same-Origin Policy and `SameSite`, which underpin a lot of web security.

## Mental model

> **CSRF works only when three things are all true: (1) a cookie-based action the attacker can fully construct, (2) no unpredictable per-request value the attacker cannot guess, and (3) a request the browser will send cross-site. Remove any one and CSRF dies.**

So testing/defending is checking those three:

1. **Relevant action** with a cookie-based session.
2. **No CSRF token** (or a token that is not validated / is predictable / can be removed).
3. **No other barrier** — `SameSite` cookies, custom-header requirements, or re-authentication would stop it.

## Core concepts

- **Ambient authority**: the browser sends cookies automatically, so the request is authenticated by default.
- **CSRF token**: a random, per-session (or per-request) value the server issues and checks; the attacker's cross-site page cannot read or guess it.
- **`SameSite` cookies**: a cookie attribute (`Lax`/`Strict`) that tells the browser not to send the cookie on cross-site requests; a strong, modern baseline defence.
- **Same-Origin Policy**: stops the attacker's JS from *reading* responses, but not from *sending* many request types.
- **Simple vs preflighted requests**: some content types send without a CORS preflight, which is why certain requests are CSRF-able and others are not.

## How it works

The attacker crafts a page that, when the victim visits it, makes the victim's browser issue the target request (often an auto-submitting form). The browser attaches the victim's session cookie, the server sees a valid session and performs the action. The attacker never sees the response (the Same-Origin Policy blocks reading it) and does not need to — the action is the goal. In a lab you confirm CSRF by taking a state-changing request, checking whether it has an unpredictable token that is actually validated, and whether `SameSite` would allow it cross-site.

## Deep dive

### SameSite changed the landscape, but did not end CSRF
Browsers increasingly default cookies to `SameSite=Lax`, which blocks the cookie on most cross-site *writes*, cutting classic CSRF dramatically. But it is not a complete fix: `Lax` still allows top-level `GET` navigations, some flows use methods or timing that slip through, subdomains and `SameSite=None` reintroduce risk, and not all browsers/configs behave identically. So you still test for a validated token; `SameSite` is defence in depth, not a reason to drop tokens.

### Token mistakes are where real CSRF lives today
Few modern apps have *no* token. The bugs are in how the token is handled: it is present but never validated; validation happens only when the token is present (so removing it bypasses the check); the token is tied to no session (so the attacker uses their own); it is in a cookie *and* a field and only the pair is compared (double-submit done wrong); or it leaks (in a URL, to a subdomain). Testing CSRF well means probing these, not just checking a token exists.

### The response is invisible, which shapes impact
Because SOP blocks reading the response, CSRF is a *write* primitive: it changes state blindly. That is why it pairs so well with other bugs — a CSRF that changes your email enables a password reset to the attacker's address (account takeover), turning a "blind write" into full control.

### Not every request is CSRF-able
Requests that require a custom header, or a content type that triggers a CORS preflight, cannot be forged by a simple cross-site page (the attacker's JS cannot set those cross-origin without the server's CORS permission). This is why some APIs are naturally CSRF-resistant, and why a misconfigured permissive CORS policy can *re-enable* CSRF-like attacks.

## Worked example

On PortSwigger's CSRF labs:

1. Take a state-changing request (e.g. change email). Check for a token and whether removing/altering it still works.
2. Build the auto-submitting attacker page the lab provides and confirm the action happens as the victim.
3. Do the labs where the token is present but mis-validated (not tied to session, validation skipped when absent, duplicated in a cookie). Each teaches a specific token mistake.
4. Note which single one of the three mental-model conditions the app failed to break.

## Attack scenarios

- Changing the victim's email/password → account takeover (especially chained with a reset).
- Making purchases, transfers, or privilege changes as the victim.
- Enabling a feature or adding an attacker as a collaborator/recovery contact.

## Whitebox: source to sink

Vulnerable (state-changing action with no token check):

```python
@app.post("/account/email")
@login_required
def change_email():
    user.email = request.form["email"]   # no CSRF token validated
    db.save(user)
```

Safer (validate a session-bound token; set SameSite cookies):

```python
@app.post("/account/email")
@login_required
def change_email():
    if not csrf_valid(request.form.get("csrf"), session):  # random, per-session, checked ALWAYS
        abort(403)
    user.email = request.form["email"]
    db.save(user)
# and: Set-Cookie: session=...; SameSite=Lax; Secure; HttpOnly
```

In review, find every state-changing endpoint and confirm it validates an unpredictable, session-bound token on *every* request, and that session cookies use `SameSite`.

## Common mistakes

- **Testers**: assuming a token's mere presence means safety; not trying to remove the token or reuse their own.
- **Developers**: validating the token only when present; tokens not tied to the session; relying on `Referer` alone; assuming `SameSite` default makes tokens unnecessary; CSRF protection on some endpoints but not others.

## Defences

1. **Anti-CSRF tokens**: random, session-bound, validated on every state-changing request (frameworks provide this — use it everywhere).
2. **`SameSite=Lax` (or `Strict`) + `Secure` + `HttpOnly`** on session cookies, as defence in depth.
3. **Require custom headers / JSON content types** for sensitive APIs (not forgeable cross-site without CORS permission) — and keep CORS strict.
4. **Re-authenticate or use step-up** for the most sensitive actions.

## Practise this (labs, in order)

1. **PortSwigger — all CSRF labs**: no-defence, then the token-mistake labs, then `SameSite` and `Referer` bypass labs: https://portswigger.net/web-security/csrf
2. **OWASP CSRF Prevention Cheat Sheet** for the defence patterns: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
3. **HackTricks — CSRF** for bypass tricks: https://book.hacktricks.wiki/

## Chains

- **CSRF change-email → password reset to attacker → account takeover** (the classic high-impact chain).
- **CSRF + permissive CORS → read responses too**.
- **Login CSRF → victim uses attacker's account → captured data** (combine with OAuth `state`).
Drill these in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **Cross-Site Request Forgery (CSRF)**: https://hackerone.com/hacktivity
- Note how reporters turned a single state-changing CSRF into account takeover.

## Interview questions

1. What browser behaviour makes CSRF possible?
2. Name the three conditions all required for CSRF.
3. Does `SameSite=Lax` fully prevent CSRF? Why or why not.
4. Give three ways a CSRF token can be present but still bypassable.
5. How does CSRF become account takeover?

## Revision questions

1. What does CSRF exploit about cookies?
2. Why can the attacker not read the response, and does it matter?
3. What makes a CSRF token effective?
4. Which cookie attribute is the modern baseline defence?
5. Why are some JSON/custom-header APIs naturally CSRF-resistant?
