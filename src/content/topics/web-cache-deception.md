---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "Web cache deception",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 185,
  "prerequisites": [
    "caching"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "web-cache-poisoning",
    "sessions",
    "http-headers",
    "path-traversal",
    "reverse-proxies",
    "sensitive-information-disclosure"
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
      "title": "PortSwigger Web Security Academy: Web cache deception",
      "url": "https://portswigger.net/web-security/web-cache-deception",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Web Cache Deception",
      "url": "https://owasp.org/www-community/attacks/Web_Cache_Deception",
      "kind": "official"
    },
    {
      "title": "PortSwigger Research: web cache deception",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: cache deception",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Web cache deception is the mirror image of cache poisoning. Instead of putting bad content *into* the cache, you trick the cache into storing a victim's **private** page (their account details) as if it were a public static file, then you fetch that cached copy and read their data. You abuse the rule "static files like `.css`/`.js` are cacheable" to make the cache save something personal.

Analogy: the café keeps copies of anything labelled "public notice." You hand the victim's private letter to the café in an envelope labelled "public notice." The café files it on the public shelf, and you walk over and read it.

## Definition

Web cache deception is an attack where an attacker causes a cache to store a response containing another user's sensitive data by requesting a URL crafted to look cacheable (e.g. appending a static-looking path/extension), exploiting a mismatch between how the cache and the origin interpret the URL.

## Why it matters

- It leaks **other users' private data** from the cache — a high-impact confidentiality breach, with no need to inject anything.
- It is subtle and often overlooked, making it a good bounty differentiator.
- It reinforces the "two components interpreting one request differently" theme (shared with smuggling and poisoning).

## Mental model

> **The cache decides what to store by looking at the URL (often the extension); the origin decides what to serve by looking at the path (ignoring the fake suffix). Deception lives in that disagreement: a URL the cache thinks is a cacheable static file but the origin serves as the victim's dynamic private page.**

Two conditions:

1. **The cache caches based on a cacheable-looking URL** (e.g. ends in `.css`, `.js`, is in a static path).
2. **The origin ignores the extra suffix** and returns the real (private) page for that path.

## Core concepts

- **Path confusion**: appending something like `/account/profile.css` or `/account/profile/nonexistent.js`, which the origin maps back to `/account/profile` but the cache treats as a static file.
- **Cache rules by extension/path**: caches often store responses for URLs ending in static extensions or under static directories, regardless of actual content type.
- **Origin URL mapping**: frameworks that ignore trailing path segments or extensions serve the base resource.
- **The victim must trigger caching**: the sensitive response is cached when *someone authenticated* requests the crafted URL; the attack often involves getting the victim to do so, or the attacker exploiting shared caching behaviour.

## How it works

The attacker crafts a URL for a private page with a cacheable-looking suffix. If the origin serves the private page (ignoring the suffix) while the cache stores it (seeing a "static file"), then that private response sits in the cache under the crafted URL. The attacker then requests the same crafted URL and receives the cached copy of the victim's private data. The disagreement between cache rules and origin routing is the bug. PortSwigger's labs let you practise identifying and exploiting the mismatch safely.

## Deep dive

### Deception vs poisoning
Poisoning puts attacker content *in* the cache to serve to others (integrity attack). Deception gets *others' private content* into the cache to read it (confidentiality attack). Same underlying theme — cache and origin disagree — but opposite direction. Keeping the two straight is a common interview point.

### It hinges on content-type vs URL-based caching
Safer caches decide cacheability by the response's actual `Content-Type` and `Cache-Control`, not by the URL's apparent extension. Deception thrives where the cache trusts the URL suffix over the real content type. So a key defence is caching based on the origin's explicit cache headers and real content type, not on "it ends in `.css`."

### Path-mapping quirks are the enabler
Different frameworks and servers normalise paths differently: some ignore an appended `/x.css`, some treat `foo.css` as `foo`, some collapse trailing segments. Deception exploits these quirks so the origin returns the private page while the URL still *looks* static to the cache. Recognising these normalisation differences is the practical skill.

### Impact is direct data theft
No injection, no payload — just other users' account pages, tokens, or personal data pulled from the cache. That directness is why it is rated high when it works, and why caches in front of authenticated apps must be configured conservatively.

## Worked example

On PortSwigger's web cache deception labs:

1. Identify a private, dynamic page (e.g. the account page) and the cache's behaviour (what it treats as cacheable).
2. Craft a URL with a cacheable-looking suffix that the origin still maps to the private page; confirm the origin returns private content and the cache stores it.
3. Retrieve the cached copy to demonstrate another user's data would be exposed (in the lab, your own test data proves the mechanism).
Write the path-confusion technique and the cache rule it abused.

## Attack scenarios

- Stealing other users' account details, personal data, or tokens from the cache.
- Capturing sensitive dynamic responses served as "static."
- Broad exposure if many users' private pages get cached under predictable crafted URLs.

## Whitebox: source to sink

Defensive/architectural view:

```text
Problem:  cache stores a response because the URL looks static (e.g. ends .css),
          while the origin serves a private dynamic page for that path.
Fix 1:    cache based on the response's real Content-Type and Cache-Control, not the URL suffix.
Fix 2:    origin sets Cache-Control: no-store (or private) on authenticated/dynamic responses.
Fix 3:    normalise/validate paths so appended suffixes don't map to private resources;
          return 404 for unexpected extensions on dynamic routes.
```

In review, confirm the cache honours origin cache headers and content type, and that authenticated responses are explicitly non-cacheable.

## Common mistakes

- **Testers**: confusing deception with poisoning; not testing path-confusion suffixes on authenticated pages.
- **Operators/developers**: caching by URL extension; not setting `Cache-Control: no-store`/`private` on dynamic/authenticated responses; framework path normalisation that maps fake suffixes to real pages.

## Defences

1. **Cache by real content type and explicit `Cache-Control`**, never by URL extension alone.
2. **Mark authenticated/dynamic responses non-cacheable** (`no-store`/`private`).
3. **Normalise paths**; reject unexpected extensions/suffixes on dynamic routes (return 404).
4. **Configure the CDN/cache conservatively** in front of authenticated apps.

## Practise this (labs, in order)

1. **PortSwigger — all web cache deception labs**: https://portswigger.net/web-security/web-cache-deception
2. **PortSwigger Research / OWASP** for the mechanics and real-world patterns: https://portswigger.net/research
3. **HackTricks — cache deception** for path-confusion variants: https://book.hacktricks.wiki/

## Chains

- **Web cache deception → steal another user's session token/data → account takeover**.
- Pairs conceptually with **web cache poisoning** (opposite direction) and **host header/smuggling** (cache-related chains) in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"web cache deception"**, **"cache deception"** — note the path-confusion trick and the data exposed: https://hackerone.com/hacktivity

## Interview questions

1. How does cache deception differ from cache poisoning (direction and impact type)?
2. What two-component disagreement makes it work?
3. Why is caching by URL extension dangerous?
4. What single response header prevents caching of private pages?
5. What role do framework path-normalisation quirks play?

## Revision questions

1. Deception steals what, from where?
2. The cache decides by the URL; the origin decides by the what?
3. Poisoning vs deception: integrity or confidentiality for each?
4. What should caching decisions be based on instead of the extension?
5. How should authenticated responses be marked?
