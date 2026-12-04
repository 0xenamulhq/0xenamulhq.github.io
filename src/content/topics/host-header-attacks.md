---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Host header attacks",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 180,
  "prerequisites": [
    "http-headers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "password-reset-vulnerabilities",
    "web-cache-poisoning",
    "http-headers",
    "server-side-request-forgery",
    "reverse-proxies"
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
      "title": "PortSwigger Web Security Academy: HTTP Host header attacks",
      "url": "https://portswigger.net/web-security/host-header",
      "kind": "tutorial"
    },
    {
      "title": "CWE-644: Improper Neutralization of HTTP Headers for Scripting Syntax",
      "url": "https://cwe.mitre.org/data/definitions/644.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Testing for Host Header Injection",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "HackTricks: host header injection",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Every HTTP request carries a `Host` header saying which site you want (`Host: shop.example.com`). Some apps trust that header and use it to build things — the links in a password-reset email, cached pages, absolute URLs. Host header attacks are setting `Host` to a value you control so the app builds those things pointing at *your* server. The classic result: a password-reset link that goes to the attacker.

Analogy: a receptionist who addresses the reply envelope using the return address *you* wrote on your letter. Write your own address as the "company HQ," and the confidential reply gets mailed to you.

## Definition

HTTP Host header attacks exploit applications that trust the user-supplied `Host` (or related headers like `X-Forwarded-Host`) when generating content, links, or routing decisions, leading to password-reset poisoning, web cache poisoning, SSRF-like routing, and access-control bypasses.

## Why it matters

- The headline impact is **account takeover via password-reset poisoning**, a high-severity, well-paid bug.
- It also enables cache poisoning and can bypass front-end routing controls.
- It teaches you that *headers are user input*, a lesson many developers forget.

## Mental model

> **The `Host` header is attacker-controlled input, like any parameter. Any place the app uses it to build a URL, a link, a cache key, or a routing/trust decision is a potential bug. Ask: "where does the server echo or act on the host I sent?"**

Questions:

1. **Does the app reflect/use the Host?** In emails (reset links), page content (absolute URLs), redirects, or caching.
2. **Does it trust `X-Forwarded-Host` / other forwarding headers?** Often an easier injection point behind proxies.
3. **Does routing/trust depend on Host?** E.g. "admin only on the internal hostname."

## Core concepts

- **Host header**: names the intended virtual host; required in HTTP/1.1, but client-controlled.
- **Forwarding headers**: `X-Forwarded-Host`, `X-Host`, etc., added by proxies but often honoured if sent by the client.
- **Password-reset poisoning**: the reset email's link is built from the Host, so a spoofed Host sends the token to the attacker.
- **Routing/trust by Host**: front ends that grant access based on hostname can be tricked.
- **Cache key**: if the Host influences cached content but is not part of the key, it enables cache poisoning (see that page).

## How it works

The server builds something using the `Host` value from the request. If an attacker sets `Host` (or an honoured forwarding header) to their domain, the generated artifact points there. For password-reset poisoning: the victim requests a reset (or the attacker triggers it for the victim's account), the email's link is built with the attacker's host, and when the victim clicks, the token is delivered to the attacker, who resets the password. You confirm in a lab by changing the `Host`/`X-Forwarded-Host` and observing whether generated links/content reflect it.

## Deep dive

### Password-reset poisoning is the money bug
The most impactful Host header attack: the app generates the reset link's domain from the request Host. An attacker triggers a reset for the victim and sets the Host to their own server; the victim receives a genuine email from the real site, but the link carries the reset token to the attacker's domain. One click (or an email client that pre-fetches links) leaks the token → account takeover. The fix is to build such links from a **trusted, server-configured** host, never the request Host.

### Forwarding headers are the easy door
Directly changing `Host` sometimes breaks routing at the front end. Attackers then try `X-Forwarded-Host` and similar, which many frameworks trust as the "real" host when present. Testing both is essential; trusting client-supplied forwarding headers is a common misconfiguration.

### Routing and trust decisions
Some apps expose extra functionality on an "internal" hostname and gate it by Host. Since Host is client-controlled, such gates can be bypassed by spoofing the hostname — an access-control failure dressed as infrastructure. Trust must come from the network/authentication layers, not a header.

### Host header + caching
If the Host (or a forwarding header) influences a cached response but is not part of the cache key, an attacker can poison the cache so other users receive host-poisoned content — the link to web cache poisoning.

## Worked example

On PortSwigger's Host header labs:

1. Change the `Host` header and watch whether generated URLs/content reflect it; if routing breaks, try `X-Forwarded-Host`.
2. For reset poisoning, trigger a reset and see whether the email link's domain follows your header.
3. For routing/cache labs, test access bypass and cache poisoning via the host.
Note exactly where the server trusted the header.

## Attack scenarios

- Password-reset poisoning → account takeover.
- Web cache poisoning via host-influenced responses.
- Bypassing host-based access controls (reaching "internal only" features).
- Injecting attacker URLs into emails/pages (phishing, secondary XSS in some cases).

## Whitebox: source to sink

Vulnerable (builds a reset link from the request Host):

```python
# SOURCE: request Host header   SINK: link in the reset email
link = f"https://{request.headers['Host']}/reset?token={token}"
send_email(user.email, link)      # attacker-controlled domain
```

Safer (use a trusted, configured base URL; validate Host against an allowlist):

```python
BASE = "https://app.example.com"   # server configuration, not the request
link = f"{BASE}/reset?token={token}"
# and: validate the request Host against an allowlist of expected domains; ignore X-Forwarded-Host unless from a trusted proxy
```

In review, find uses of the request Host / forwarding headers in link generation, redirects, routing and caching, and replace them with trusted configuration.

## Common mistakes

- **Testers**: only changing `Host` and giving up when routing breaks, instead of trying `X-Forwarded-Host`.
- **Developers**: building absolute URLs/emails from the request Host; trusting `X-Forwarded-Host` from clients; gating access by hostname; host influencing cache without being in the key.

## Defences

1. **Build URLs/links from a trusted, configured base**, never the request Host.
2. **Validate the Host against an allowlist**; reject unexpected hosts.
3. **Do not trust `X-Forwarded-Host`** unless set by a trusted proxy you control.
4. **Do not make security/routing decisions from the Host header.**
5. Ensure caches include the host in the key where it affects responses.

## Practise this (labs, in order)

1. **PortSwigger — all Host header attack labs** (reset poisoning, routing, cache): https://portswigger.net/web-security/host-header
2. Read the **Password reset vulnerabilities** and **Web cache poisoning** deep-dives here for the chains.
3. **HackTricks — host header injection** for header variants: https://book.hacktricks.wiki/

## Chains

- **Host header → password-reset poisoning → account takeover** (the headline chain).
- **Host header → web cache poisoning → mass impact** (combine with cache poisoning).
- **Host spoofing → bypass host-based access control**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"host header"**, **"password reset poisoning"**: https://hackerone.com/hacktivity
- Note which generated artifact (email link, cache, redirect) trusted the header.

## Interview questions

1. Why is the Host header untrusted input?
2. Explain password-reset poisoning end to end.
3. Why test `X-Forwarded-Host` as well as `Host`?
4. Why is gating access by hostname unsafe?
5. What is the correct way to build absolute URLs server-side?

## Revision questions

1. What does the Host header tell the server?
2. What is the highest-impact Host header attack?
3. Which forwarding header is a common alternative injection point?
4. Where should link domains come from instead of the request Host?
5. How does Host relate to cache poisoning?
