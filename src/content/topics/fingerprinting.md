---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Fingerprinting",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 216,
  "prerequisites": [
    "service-enumeration"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "service-enumeration",
    "reconnaissance",
    "http-headers",
    "active-reconnaissance"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl",
    "whatweb",
    "nmap",
    "httpx"
  ],
  "tools": [
    "burp-suite",
    "nmap"
  ],
  "references": [
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "OWASP WSTG: fingerprint web server and framework",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Fingerprinting works out what technology a system is using (web server, framework, language, CMS, operating system) from how it responds, even when it does not say so.

## Definition

Inferring software and versions from observable behaviour: headers, cookies, error pages, default files, response timing, TLS and protocol quirks.

## Why it matters

Knowing the stack tells you which classes of bug are likely (a PHP app, a Java deserialization surface, a specific CMS) and which documented issues to check.

## Core concepts

- **Headers and cookies**: server banners, session cookie names, framework-specific headers ([HTTP headers](../topics/http-headers/)).
- **Default files and paths**: framework static assets and admin routes.
- **Error behaviour**: how the app responds to malformed input.
- **Passive vs active**: reading what a page already shows versus sending crafted requests.
- **Confidence**: a fingerprint is evidence, not proof.

## How it works

Fetch a few pages and an error page, record headers and cookie names, check obvious default assets, compare with known signatures, then confirm with a second signal before trusting the guess.

## Worked example

A session cookie named like a particular framework's default, plus a characteristic error page, suggests that framework. You confirm by checking its default static path, then read its documented hardening guidance to compare against what you see.

## Where to learn (free resources)

OWASP WSTG fingerprinting chapter, HackTricks pages for specific stacks, WhatWeb and httpx documentation.

## Defences

Remove or genericise banners, use custom error pages, rename default cookies and paths where practical, and, more importantly, keep software patched, because hiding versions is only a speed bump.

## Revision questions

- Why confirm a fingerprint with a second signal?
- Is hiding the version a real defence?
