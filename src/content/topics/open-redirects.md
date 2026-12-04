---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Open redirects",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 164,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http-status-codes",
    "server-side-request-forgery",
    "cross-site-scripting-xss",
    "authentication-vulnerabilities",
    "oauth-2-0",
    "input-validation",
    "http-headers",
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
      "title": "PortSwigger Web Security Academy: DOM-based open redirection",
      "url": "https://portswigger.net/web-security/dom-based/open-redirection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Unvalidated Redirects and Forwards Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-601: URL Redirection to Untrusted Site (Open Redirect)",
      "url": "https://cwe.mitre.org/data/definitions/601.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: open redirect",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Many sites redirect you after an action: log in and get sent to where you were, click a tracking link and get forwarded on. An open redirect is when *you* control where it sends the user, to any site. On its own it just bounces someone to another page. Its real value is as a **chain link**: it makes phishing look legitimate and, combined with login/OAuth flows, it can steal tokens and take over accounts.

Analogy: a helpful signpost at the mall that anyone can relabel. Alone, it just points somewhere. But if the signpost is at the exit where people hand over their valet ticket, relabelling it sends tickets to a thief.

## Definition

An open redirect (CWE-601) is a flaw where an application redirects the user to a URL taken from untrusted input without validating it against an allowlist, letting an attacker send users (or their browser's in-flight tokens) to an arbitrary destination.

## Why it matters

- Low severity alone, but a **force-multiplier**: it is the quiet enabler behind many high-impact OAuth and reset-flow account takeovers.
- It makes phishing links start on the real, trusted domain, defeating "check the domain" advice.
- It teaches the chaining mindset: a "nothing" bug that becomes critical in combination.

## Mental model

> **An open redirect is a controllable destination. By itself it moves a user; chained, it moves *something valuable* (a victim, a token, an OAuth code) to where the attacker wants. Always ask: what flows through this redirect that I could steer?**

Two questions:

1. **Can I control the final destination?** Via a parameter (`?next=`, `?url=`, `?returnUrl=`), a header, or client-side JS (DOM-based).
2. **Does anything sensitive travel with the redirect?** An OAuth code/token in the URL, a referrer carrying secrets, or just the user's trust.

## Core concepts

- **Redirect sources**: server-side (`Location` header from a parameter) and **DOM-based** (client JS sets `location` from input).
- **Allowlist validation**: the only robust check — the destination must match a known-good set, not a blocklist.
- **Weak checks that fail**: "starts with /" (bypassed by `//evil.com`, which browsers treat as a host), "contains our domain" (`evil.com?x=example.com`, `example.com.evil.com`), scheme tricks.
- **Chaining targets**: OAuth `redirect_uri`, password-reset links, SSRF (server-side fetch following redirects), referrer-based token leaks.

## How it works

The app takes a destination from input and redirects there. If it does not validate against an allowlist, an attacker crafts a link on the trusted domain that forwards to their site. A victim sees a legitimate domain, clicks, and lands on the attacker's page (phishing), or — more dangerously — the redirect occurs *inside* a flow that carries a secret, and that secret follows the redirect to the attacker. In a lab you confirm by supplying an external URL in the redirect parameter and seeing the browser sent off-site; the exact bypass depends on how the (weak) validation was written.

## Deep dive

### The value is almost always in the chain
On its own, bouncing a user to another site is barely a vulnerability (some programs even mark it informational). Its importance is as glue. The canonical example: OAuth uses a `redirect_uri` to return the authorization code; if an allowed domain has an open redirect, the attacker can satisfy "exact-match `redirect_uri`" *and* still bounce the code to themselves, achieving account takeover. Learning to spot "what sensitive thing passes through here" is the real lesson.

### Why "starts with /" and "contains our domain" fail
Browsers treat `//evil.com` and `https:/\evil.com` and similar as off-site hosts, so "must start with /" is bypassable. "Contains example.com" is defeated by `https://evil.com/?x=example.com` or `https://example.com.evil.com`. These recurring bypasses are why the only sound approach is matching the parsed destination against an allowlist of exact hosts/paths.

### DOM-based open redirect hides from server tests
When the redirect is performed by client-side JavaScript reading `location` and assigning it back, nothing appears in server responses. You must read the JS and trace source (e.g. `location.hash`) to sink (`location = ...`). This is the same source-to-sink skill as DOM XSS.

### Referrer and token leakage
Even without a flow, redirecting through the attacker's site can leak the `Referer` header (which may contain tokens) or other in-URL secrets. So the data that "passes through" a redirect includes headers, not just explicit parameters.

## Worked example

On PortSwigger's DOM-based open-redirection lab (and OAuth labs that use redirects):

1. Find the redirect mechanism and whether its destination comes from a parameter or client JS.
2. Try an external URL and the classic `//host` bypass; confirm off-site redirection.
3. For the chain, look at the OAuth labs: use an open redirect on an allowed domain to capture the authorization code (see the OAuth page).
Write what passed through the redirect — that is the impact.

## Attack scenarios

- Convincing phishing: links that start on the real domain, then forward to a clone.
- OAuth account takeover: capturing the authorization code via a redirect on an allowed domain.
- Token/referrer leakage to the attacker's site.
- Assisting SSRF when a server-side fetch follows redirects to internal addresses.

## Whitebox: source to sink

Vulnerable (redirects to a parameter without validation):

```python
# SOURCE: ?next=   SINK: redirect(Location)
return redirect(request.args["next"])    # anywhere
```

Safer (allowlist of permitted paths/hosts; default to a safe page):

```python
dest = request.args.get("next", "/")
if not is_allowed_destination(dest):   # exact path allowlist, or host in a small allowlist
    dest = "/"
return redirect(dest)
```

In review, find redirect sinks (`Location` header set from input; client `location`/`location.href`/`location.replace` from a source) and confirm allowlist validation.

## Common mistakes

- **Testers**: dismissing it as low severity instead of hunting the chain (OAuth, reset, SSRF).
- **Developers**: "starts with /" or "contains our domain" checks; allowing full URLs when only internal paths are needed; DOM redirects from untrusted sources.

## Defences

1. **Allowlist destinations** (prefer relative paths only; if external is needed, an exact host allowlist).
2. **Avoid user-controlled full URLs**; store an identifier that maps to a safe destination instead.
3. **For DOM redirects**, validate the source before assigning to `location`.
4. Where a redirect to an external site is unavoidable, show an interstitial warning.

## Practise this (labs, in order)

1. **PortSwigger — DOM-based open redirection** lab: https://portswigger.net/web-security/dom-based/open-redirection
2. **PortSwigger — OAuth labs** that abuse redirects for account takeover (the real impact): https://portswigger.net/web-security/oauth
3. **HackTricks — open redirect** for bypass payloads: https://book.hacktricks.wiki/

## Chains

- **Open redirect + OAuth → capture authorization code → account takeover** (the headline chain).
- **Open redirect + password reset → reset link/token to attacker → ATO**.
- **Open redirect → SSRF escalation** when a server follows redirects.
Drill these in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"open redirect"** — read the ones chained into OAuth/ATO to see how a "low" bug became critical: https://hackerone.com/hacktivity

## Interview questions

1. Why is an open redirect often considered low severity alone, and when is it critical?
2. Why do "starts with /" and "contains our domain" checks fail?
3. How does an open redirect enable OAuth account takeover?
4. How is DOM-based open redirect different to find?
5. What is the only robust validation approach?

## Revision questions

1. What does an attacker control in an open redirect?
2. Give two weak validation checks and their bypasses.
3. What sensitive things can "pass through" a redirect?
4. Which high-impact flow most famously chains with open redirect?
5. What is the safest redirect design?
