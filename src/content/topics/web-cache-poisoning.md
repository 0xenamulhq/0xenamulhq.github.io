---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "Web cache poisoning",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 184,
  "prerequisites": [
    "http-headers",
    "caching"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "web-cache-deception",
    "http-headers",
    "host-header-attacks",
    "cross-site-scripting-xss",
    "http-request-smuggling",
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
      "title": "PortSwigger Web Security Academy: Web cache poisoning",
      "url": "https://portswigger.net/web-security/web-cache-poisoning",
      "kind": "tutorial"
    },
    {
      "title": "CWE-444: Inconsistent Interpretation of HTTP Requests",
      "url": "https://cwe.mitre.org/data/definitions/444.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Research: web cache poisoning",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: cache poisoning",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

To be fast, sites cache responses and serve the same stored copy to many users. Web cache poisoning is tricking the cache into storing a **malicious** response, which it then serves to everyone who requests that page. You send one crafted request; thousands of other users receive your payload. It turns a reflected, one-victim bug into a mass attack.

Analogy: a café writes the day's special on one board that all customers read. Poisoning is getting the café to chalk up *your* message on that board, so every customer that day acts on it.

## Definition

Web cache poisoning is an attack where an attacker causes a caching system (CDN or reverse-proxy cache) to store a harmful response, which is then served to other users. It exploits a mismatch between the inputs that affect a response and the inputs used to build the cache **key**.

## Why it matters

- It converts a reflected issue (normally one victim) into a **widespread** one served to all cache users — high impact.
- It is an advanced, research-rich class (prominent in PortSwigger research), respected in bounty and BSCP.
- It deepens your "chain of servers" thinking, alongside request smuggling and host header attacks.

## Mental model

> **A cache serves a stored response to anyone whose request produces the same *cache key*. Poisoning works when an input that is NOT in the key still changes the response. You make that unkeyed input carry a payload, the cache stores the poisoned response under the normal key, and every normal user gets it.**

Two halves:

1. **An unkeyed input that affects the response** — a header or parameter the cache ignores for keying but the app reflects/uses (e.g. `X-Forwarded-Host`, some custom headers).
2. **A cacheable, keyed request** — the normal URL other users will request, under which the poisoned response is stored.

## Core concepts

- **Cache key**: the subset of the request (usually method + URL + a few headers) the cache uses to decide "same request → same stored response."
- **Keyed vs unkeyed inputs**: unkeyed inputs are the attack surface — they change the response but not the key.
- **Cache buster**: a unique value testers add during research so they do not poison the real cache for actual users.
- **Cacheability signals**: `Cache-Control`, `Age`, `X-Cache: hit/miss`, and vendor headers that reveal caching.
- **Relationship to host header / smuggling**: host-header reflection and request smuggling are common ways to inject the harmful, cacheable response.

## How it works

The attacker finds an input the cache ignores for keying but the application reflects into the response (a common example is a forwarded-host header that ends up in an absolute URL or script source). They send a request where that unkeyed input carries a payload, to a cacheable URL. The cache stores the resulting poisoned response under the normal key. Subsequent users requesting that URL receive the poisoned copy until the cache expires. Crucially, responsible testing uses a **cache buster** so research does not poison the cache served to real users. The PortSwigger labs give a safe environment to practise this.

## Deep dive

### The key/response mismatch is the whole bug
Caches are safe when the key includes everything that changes the response. Poisoning exists precisely where it does not: an unkeyed header or parameter alters the body/headers but not the key. So finding poisoning is finding unkeyed inputs that influence the response — which is why experts systematically probe headers (especially forwarding/host-related and custom ones) with a cache buster and watch for reflection plus a cache hit.

### Responsible testing is mandatory
Because a successful poison affects *other users*, careless testing can serve malicious content to real people. The professional method: always add a unique cache buster so your experiments are stored under a key only you request, confirm the behaviour in isolation, and only reason about impact. This ethical discipline is expected in BSCP and bug bounty, and mirrors the care needed for request smuggling.

### It pairs with host header and smuggling
Two frequent delivery mechanisms: a **host/forwarded-host** value that the app reflects into cacheable content (host header attack → cache poisoning), and **request smuggling** used to make the back end produce a poisoned response that the cache stores. Thinking across the server chain is what unlocks these chains.

### Impact is whatever you can reflect
If the unkeyed input can inject script into a cached page, you get cache-served XSS to all users. If it injects a redirect or a resource URL, you can mass-redirect or load attacker resources. The ceiling depends on what the reflected input controls, so you assess the sink as carefully as the cache behaviour.

## Worked example

On PortSwigger's web cache poisoning labs:

1. Add a cache buster and probe headers (e.g. forwarded-host, custom headers) for ones that are reflected in the response but not in the cache key (watch `X-Cache`/`Age`).
2. When you find an unkeyed, reflected input, craft a payload that would harm other users (e.g. inject a script/resource) and confirm it is cached — all under your cache-buster key.
3. Reason about the real impact; do not poison the shared key used by real users.
Write the unkeyed input, the sink, and the resulting impact.

## Attack scenarios

- Serving stored XSS to all users of a cached page.
- Mass redirection to an attacker site.
- Causing all users to load attacker-controlled scripts/resources.
- Denial of service by caching an error or broken response.

## Whitebox: source to sink

The defensive view is architectural (cache configuration + app behaviour):

```text
Problem:  an unkeyed header (e.g. X-Forwarded-Host) is reflected into a cacheable response.
Fix 1:    do not reflect untrusted headers into responses (build URLs from trusted config).
Fix 2:    include every response-affecting input in the cache key, or mark such responses uncacheable.
Fix 3:    strip unexpected/unkeyed headers at the edge before they reach the app or cache.
```

In review, find inputs that influence responses, confirm they are either in the cache key or not reflected, and that untrusted headers are not used to build cached content.

## Common mistakes

- **Testers**: testing without a cache buster and poisoning real users; not watching cache-status headers.
- **Operators/developers**: reflecting untrusted headers into cacheable responses; cache keys that omit response-affecting inputs; caching responses that contain user/host-specific or sensitive data.

## Defences

1. **Don't reflect untrusted input (headers) into cacheable responses**; build URLs from trusted config.
2. **Make the cache key include everything that changes the response**, or mark such responses uncacheable.
3. **Strip unexpected headers at the edge**; normalise requests (also helps against smuggling).
4. **Don't cache responses with user/host-specific or sensitive content.**

## Practise this (labs, in order)

1. **PortSwigger — all web cache poisoning labs** (use cache busters), then the advanced ones: https://portswigger.net/web-security/web-cache-poisoning
2. **PortSwigger Research — web cache poisoning** for methodology and real findings: https://portswigger.net/research
3. **HackTricks — cache poisoning** for a technique index: https://book.hacktricks.wiki/

## Chains

- **Host header reflection → cache poisoning → mass XSS/redirect** (combine with host header page).
- **Request smuggling → poisoned response cached → mass impact** (combine with smuggling page).
- **Unkeyed input → cached XSS → account actions at scale**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"cache poisoning"**, and PortSwigger research write-ups for responsibly described real cases: https://hackerone.com/hacktivity

## Interview questions

1. What is a cache key, and why is the key/response mismatch the root of poisoning?
2. What is an unkeyed input, and why does it matter?
3. Why must you use a cache buster when testing?
4. How do host header attacks and request smuggling relate to cache poisoning?
5. Name two defences.

## Revision questions

1. Poisoning makes the cache serve a harmful response to whom?
2. What two properties must an input have to be useful for poisoning?
3. What tool/technique keeps testing from harming real users?
4. Which headers reveal caching behaviour?
5. What is the core defensive principle for the cache key?
