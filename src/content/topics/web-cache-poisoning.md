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
    "cross-site-scripting-xss"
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
      "title": "PortSwigger: Web cache poisoning",
      "url": "https://portswigger.net/web-security/web-cache-poisoning",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Cache Poisoning",
      "url": "https://owasp.org/www-community/attacks/Cache_Poisoning",
      "kind": "official"
    },
    {
      "title": "CWE-349: Acceptance of Extraneous Untrusted Data With Trusted Data",
      "url": "https://cwe.mitre.org/data/definitions/349.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

A cache is a shop's photocopier: the first customer asks for a page, the shop makes a copy, and everyone after gets the copy instead of waiting. **Cache poisoning** is when an attacker gets the shop to photocopy a page that has been *tampered with*. Every later visitor receives the bad copy, and the attacker does not have to touch them.

## Definition

Web cache poisoning is an attack where the attacker sends a request that makes the origin server return a harmful response, and tricks the cache into storing it and serving it to other users who ask for the same cache key.

## Why it matters

One request can attack thousands of users. A harmless-looking reflected bug (for example an unkeyed header echoed into the page) becomes stored XSS for everyone, or a redirect to a malicious file.

## Core concepts

- **Cache key**: the parts of a request (usually method, path, query and `Host`) the cache uses to decide "is this the same page?".
- **Unkeyed input**: a header or parameter that changes the response but is **not** in the cache key, such as `X-Forwarded-Host`.
- **Cache hit / miss**: shown by headers like `X-Cache: hit`, `Age`, `Cache-Control`.
- **Cache buster**: a unique query string (`?cb=123`) you add while testing so you poison only your own copy.
- **Vary header**: tells the cache to include extra headers in the key.
- **Param Miner**: a Burp extension that discovers unkeyed inputs.

## How it works

The application builds an absolute URL for a script from a header:

```http
GET /home?cb=4821 HTTP/1.1
Host: shop.example.test
X-Forwarded-Host: attacker.test
```

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=300
X-Cache: miss

<script src="https://attacker.test/static/app.js"></script>
```

`X-Forwarded-Host` is not in the cache key. If the next visitor requests `/home` the cache returns this stored response, so their browser loads the attacker's script.

## Worked example: safe testing in a lab

1. Find a cacheable page (look for `X-Cache`, `Age`, `Cache-Control: public`).
2. Add a unique cache buster so only you are affected: `/home?cb=4821`.
3. Add a suspected header (`X-Forwarded-Host: test.invalid`) and see whether its value appears in the response.
4. Repeat the **same** request without the header. If the response still shows `test.invalid` and `X-Cache: hit`, the poisoned copy was stored, which proves the issue.
5. Report with the cache buster in place. Never poison a normal URL on a live site.

## Attack scenarios

- Stored XSS for all visitors through a reflected header.
- Serving a malicious JavaScript or resource URL.
- Redirecting users to an attacker site.
- Denial of service by caching an error page for a popular URL.

## Common mistakes

- Testing without a cache buster and affecting real users.
- Putting user-controlled headers into pages without checking if they are keyed.
- Caching pages that depend on request headers.

## Defences

- Do not cache responses that depend on unkeyed input, or add those headers to the cache key (`Vary`).
- Ignore or strip headers like `X-Forwarded-Host` at the edge unless needed.
- Cache only static, non-personalised resources.
- Disable caching for pages that reflect request data.

## Practical exercises

1. Do the PortSwigger lab "Web cache poisoning with an unkeyed header".
2. Find the cache headers on three sites using `curl -sI`.
3. Explain in your words why a cache buster is needed.

## Revision questions

1. What is a cache key?
2. What is an unkeyed input?
3. Why does one poisoned response affect many users?
4. What is the purpose of a cache buster?
5. Give two defences.
