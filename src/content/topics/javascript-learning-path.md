---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: essential",
  "title": "JavaScript learning path",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 114,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals",
    "browser-security-model"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MDN: JavaScript Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Every XSS payload, every DOM-based vulnerability, and most frontend security bugs are written in and exploit JavaScript — you can't seriously study web security without reading it comfortably.

## Definition

A learning path for the JavaScript needed to understand client-side web vulnerabilities: core syntax, how the DOM and browser APIs work, and how untrusted data flows into dangerous sinks (innerHTML, eval, document.write).

## Why it matters

XSS, DOM clobbering, prototype pollution, and most client-side vulnerability classes require reading or writing JavaScript to understand, exploit, or even just recognise in source code during a review.

## Core concepts

- **Core syntax**: variables, functions, objects/arrays, closures.
- **The DOM**: how JavaScript reads and modifies a page's structure at runtime.
- **Dangerous sinks**: `innerHTML`, `document.write`, `eval` — where untrusted data becomes a vulnerability.
- **`fetch`/XHR**: how JavaScript makes network requests, relevant to CORS and SSRF-adjacent client bugs.
- **Browser dev tools console**: the fastest place to experiment with and test small snippets live.

## How it works

1. Learn core syntax via a free interactive course.
2. Open browser dev tools and practise manipulating a page's DOM live in the console.
3. Study the list of dangerous DOM sinks and what makes each one dangerous.
4. Work through PortSwigger's XSS labs, reading the vulnerable JavaScript in each lab's source.
5. Write a tiny browser extension or userscript to consolidate DOM-manipulation skills.

## Worked example

In browser dev tools, open any page, and in the console run `document.body.innerHTML += '<b>test</b>'` to see firsthand how directly JavaScript can alter what a page displays — the same primitive behind many XSS payloads.

## Attack scenarios

A developer rendering a URL parameter via `element.innerHTML = userInput` has written a textbook reflected-XSS sink, regardless of any other security controls around it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is `innerHTML` considered a dangerous sink while `textContent` is not?
- What's the practical difference between a DOM-based and a reflected XSS, in terms of where the vulnerable code runs?
- Why does browser dev tools matter as a learning tool, not just a debugging one?
