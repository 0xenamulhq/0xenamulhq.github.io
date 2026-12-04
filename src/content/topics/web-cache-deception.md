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
    "path-traversal"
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
      "title": "PortSwigger: Web cache deception",
      "url": "https://portswigger.net/web-security/web-cache-deception",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Cache Poisoning and deception context",
      "url": "https://owasp.org/www-community/attacks/Cache_Poisoning",
      "kind": "official"
    },
    {
      "title": "CWE-524: Use of Cache Containing Sensitive Information",
      "url": "https://cwe.mitre.org/data/definitions/524.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Cache poisoning puts something bad **into** a cache. Cache **deception** tricks the cache into storing something **private** (like your account page) as if it were a public file, so the attacker can then fetch your page from the cache. The cache thinks "this looks like a picture, save it for everyone".

## Definition

Web cache deception is an attack where the attacker lures a logged-in victim to a crafted URL so that a cache stores the victim's sensitive, personalised response, which the attacker then retrieves without authentication.

## Why it matters

It leaks private data (profile details, tokens, API keys, CSRF tokens) without any code execution. It exists when the cache and the origin server disagree about what the URL means.

## Core concepts

- **Static-looking path**: caches often decide by extension or folder (`.css`, `.js`, `/static/`).
- **Path mapping discrepancy**: the cache sees `/account/x.css` (static), but the origin treats it as `/account` and returns the private page.
- **Delimiters**: characters like `;`, `%00`, `%23` or `?` that one system treats as the end of the path and the other does not.
- **Cache rules**: "cache by extension", "cache by directory", "cache by file name".
- **Normalisation**: how each side decodes `%2f` and `..`.

## How it works

```http
GET /account/profile/wcd.css HTTP/1.1
Host: app.example.test
Cookie: session=VICTIM
```

The origin ignores the trailing `/wcd.css` and returns the profile page. The cache sees `.css` and stores it for anyone. The attacker then requests the same URL with no cookie and receives the victim's page.

## Worked example: testing in a lab

1. Log in to your **own** test account and find a page with private data.
2. Add a fake static extension to the path (`/account/profile/test.css`). If the private page still loads, the origin is tolerant.
3. Look for cache evidence (`X-Cache: miss` then `hit`, or an `Age` header).
4. Open the same URL in a private window with no session. If your own data appears, a cache stored it. That proves the flaw. Use only your own account.

## Attack scenarios

- A phishing link sends the victim to the crafted URL.
- Stealing CSRF tokens, personal data or API keys.
- Combining delimiter tricks to confuse the cache's normalisation.

## Common mistakes

- Caching by file extension alone.
- Letting the origin return a 200 for unknown path suffixes.
- Missing `Cache-Control: private` or `no-store` on personalised pages.

## Defences

- Send `Cache-Control: no-store` (or `private`) on all pages with personal data.
- Make the origin return 404 for unexpected path suffixes.
- Configure caches to respect the origin's cache headers and to cache only by exact, known static paths.
- Make sure the cache and origin interpret URLs the same way.

## Practical exercises

1. Do the PortSwigger "Exploiting path mapping" lab.
2. Write down three URLs on an app you own and what a cache would think of each.

## Revision questions

1. How is cache deception different from cache poisoning?
2. What is a path mapping discrepancy?
3. Which header stops private pages being cached?
4. Why does the attacker not need the victim's cookie to read the page?
5. How can delimiters cause trouble?
