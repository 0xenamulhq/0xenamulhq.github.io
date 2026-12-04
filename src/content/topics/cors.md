---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Browser security model",
  "title": "CORS",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 151,
  "prerequisites": [
    "same-origin-policy"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "same-origin-policy",
    "http-headers",
    "cross-site-request-forgery",
    "authentication",
    "api-authentication"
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
      "title": "PortSwigger Web Security Academy: CORS",
      "url": "https://portswigger.net/web-security/cors",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Cross-Origin Resource Sharing (CORS)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
      "kind": "official"
    },
    {
      "title": "OWASP HTML5 Security Cheat Sheet (CORS)",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-942: Permissive Cross-domain Policy with Untrusted Domains",
      "url": "https://cwe.mitre.org/data/definitions/942.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: CORS bypass",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

The Same-Origin Policy stops a script on site A from reading responses from site B. CORS is the controlled way a server says "actually, site A is allowed to read my responses." CORS *misconfiguration* is when a server says yes to the wrong sites — including the attacker's — so an attacker's page can read a victim's private data from the API.

Analogy: a members-only library (Same-Origin Policy) that keeps a list of guest cards it honours. CORS misconfiguration is the librarian accepting *any* card someone waves, or trusting a card that says "I'm whoever is asking."

## Definition

CORS (Cross-Origin Resource Sharing) is a mechanism using HTTP headers (notably `Access-Control-Allow-Origin` and `Access-Control-Allow-Credentials`) that lets servers relax the Same-Origin Policy for specific origins. Misconfiguration (CWE-942) occurs when a server allows untrusted origins to read responses, especially with credentials, exposing authenticated data.

## Why it matters

- A permissive CORS policy on an authenticated API lets an attacker's site read a logged-in victim's private data, and sometimes act on their behalf.
- It is a common, high-impact API bug, easy to test and frequently rewarded.
- It forces real understanding of the Same-Origin Policy, which is foundational to all client-side security.

## Mental model

> **CORS decides who may *read* a cross-origin response. The dangerous combination is "reflect/allow an attacker-controllable origin" plus "allow credentials" — then the attacker's page reads the victim's authenticated data. The Same-Origin Policy was the wall; a bad CORS policy is a door in it with a broken lock.**

Check two headers together:

1. **`Access-Control-Allow-Origin`** — does the server reflect the request's `Origin` (so *any* site is allowed), allow `null`, or use weak matching (prefix/suffix)?
2. **`Access-Control-Allow-Credentials: true`** — if this is set *and* the origin is attacker-controllable, the attacker can read authenticated responses. (Note: `ACAO: *` is not allowed together with credentials, which is why reflection is the common bug.)

## Core concepts

- **Origin**: scheme + host + port. The unit CORS reasons about.
- **`Access-Control-Allow-Origin` (ACAO)**: which origin may read the response. `*` = any, but only for non-credentialed requests.
- **`Access-Control-Allow-Credentials` (ACAC)**: whether cookies/credentials are included and the response is readable with them.
- **Preflight (`OPTIONS`)**: for non-simple requests, the browser asks permission first; the server's response headers decide.
- **Origin reflection**: the server echoes whatever `Origin` was sent into ACAO — effectively allowing everyone, and the classic bug.
- **`null` origin**: some requests (sandboxed iframes, redirects, file) send `Origin: null`; allowing `null` is exploitable.

## How it works

The victim is logged into an API that returns sensitive data. The attacker's page makes a cross-origin, credentialed request to that API. The browser includes the victim's cookie and then checks the response's CORS headers: if ACAO names the attacker's origin (because the server reflected it or uses weak matching) and ACAC is `true`, the browser lets the attacker's script read the response. The victim's private data is exfiltrated to the attacker. In a lab you confirm this by sending requests with a crafted `Origin` and seeing whether the server reflects it with credentials allowed.

## Deep dive

### Reflection is the bug, because `*` + credentials is forbidden
Browsers refuse to expose a credentialed response when ACAO is `*`. So developers who want "allow any origin with cookies" often *reflect* the incoming `Origin` into ACAO and set ACAC `true`. That reflection is precisely the vulnerability: it allows *every* origin, including the attacker's, while satisfying the browser's rule. Recognising reflected-origin-plus-credentials is the core skill.

### Weak origin matching is the subtler cousin
Instead of reflecting everything, apps try to allowlist "our domains" with sloppy matching: "ends with example.com" (so `evil-example.com` or `example.com.evil.com` passes), "contains example.com", or allowing all subdomains when one subdomain has an XSS. Each is exploitable. The fix is exact-match against a small, static allowlist.

### CORS does not stop requests, only reads
A common misconception: "CORS protects my API from being called." It does not — it governs whether the *response* can be read cross-origin. Requests still arrive (which is why CSRF is a separate concern). So CORS is not a substitute for CSRF tokens or authorization; it is specifically about cross-origin read access.

### `null` is a trap
Allowing `Origin: null` feels harmless but is attacker-reachable (e.g. via a sandboxed iframe), so it effectively allows anyone. Never allowlist `null`.

## Worked example

On PortSwigger's CORS labs:

1. Send a request with a custom `Origin` header and inspect the response's ACAO/ACAC. Is your origin reflected? Is `null` accepted? Is matching weak?
2. For a reflected-origin-with-credentials case, build the attacker page the lab provides and read the victim's data.
3. Note exactly which header combination made it exploitable.

## Attack scenarios

- Exfiltrating a logged-in victim's private API data to the attacker's site.
- Reading API keys/tokens returned by an authenticated endpoint, then reusing them.
- Chaining a subdomain XSS with an "all subdomains trusted" CORS policy.

## Whitebox: source to sink

Vulnerable (reflects origin + allows credentials):

```javascript
// SINK: reflecting the request Origin with credentials
res.setHeader('Access-Control-Allow-Origin', req.headers.origin); // any site
res.setHeader('Access-Control-Allow-Credentials', 'true');
```

Safer (exact allowlist; no credentials unless truly needed):

```javascript
const ALLOWED = new Set(['https://app.example.com']);
const origin = req.headers.origin;
if (ALLOWED.has(origin)) {
  res.setHeader('Access-Control-Allow-Origin', origin);     // exact match only
  res.setHeader('Access-Control-Allow-Credentials', 'true'); // only if required
}
// never allow null; never use weak substring/suffix matching
```

In review, find CORS header logic and check for origin reflection, `null`, weak matching, and unnecessary `Allow-Credentials`.

## Common mistakes

- **Testers**: checking only the default response and not sending a crafted `Origin`.
- **Developers**: reflecting the origin to "support everyone"; weak suffix/substring matching; allowing `null`; thinking CORS replaces CSRF/authorization.

## Defences

1. **Exact-match allowlist** of trusted origins; never reflect arbitrary origins.
2. **Only set `Allow-Credentials: true` when necessary**, and never with a reflected/`*` origin.
3. **Never allowlist `null`**; avoid trusting all subdomains.
4. Keep CORS as *read-access* control; still use CSRF tokens and server-side authorization.

## Practise this (labs, in order)

1. **PortSwigger — all CORS labs** (basic reflection, `null` origin, trusted-subdomain/XSS chain): https://portswigger.net/web-security/cors
2. **MDN CORS** to understand the headers precisely: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
3. **HackTricks — CORS bypass** for matching-logic tricks: https://book.hacktricks.wiki/

## Chains

- **Permissive CORS → read authenticated API data → steal tokens → account takeover**.
- **Subdomain XSS + "all subdomains trusted" CORS → read main-app data**.
- **CORS + CSRF → read responses of forged requests** (combine with the CSRF page).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"CORS"**, **"Access-Control-Allow-Origin"**: https://hackerone.com/hacktivity
- Note the exact header combination and what data was read.

## Interview questions

1. What does CORS actually control — requests or reads?
2. Why is reflecting the `Origin` with credentials dangerous, and why do devs do it?
3. Why is `ACAO: *` not usable with credentials?
4. Give two weak origin-matching mistakes.
5. Does CORS replace CSRF protection? Explain.

## Revision questions

1. Which two headers decide a credentialed cross-origin read?
2. What is origin reflection and why is it a bug?
3. Why is allowing `null` unsafe?
4. What is the correct origin-matching approach?
5. Does a strict CORS policy stop an API from being *called*?
