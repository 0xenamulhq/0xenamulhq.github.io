---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Caching",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 108,
  "prerequisites": [
    "databases"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "databases",
    "web-cache-poisoning",
    "web-cache-deception",
    "client-server-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl"
  ],
  "tools": [],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Web cache poisoning labs",
      "url": "https://portswigger.net/web-security/web-cache-poisoning",
      "kind": "tutorial"
    },
    {
      "title": "MDN Web Docs",
      "url": "https://developer.mozilla.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A cache remembers answers so it can reply faster next time. It is also a place where one user's data can be shown to another.

## Definition

Temporary storage of computed or fetched data at the browser, proxy/CDN, application and database layers, governed by keys and expiry.

## Why it matters

Cache key mistakes create poisoning and deception bugs, and cached sensitive data leaks.

## Core concepts

- **Cache keys**.
- **TTL and invalidation**.
- **Cache-Control headers**.
- **Shared vs private caches**.
- **Unkeyed inputs**.

## How it works

1. Request arrives.
2. Cache computes a key.
3. Hit returns stored response; miss goes to origin.
4. Response is stored per policy.

## Worked example

Inspect `Cache-Control` and `Age` headers on a lab site with `curl -I` and identify what is cached.

## Attack scenarios

Poisoning via unkeyed headers; deception by caching authenticated pages under public URLs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Mark private responses `no-store`, key on all inputs that affect output, restrict caching of dynamic pages.

## Revision questions

- What is an unkeyed input?
- Which header stops caching of private pages?
