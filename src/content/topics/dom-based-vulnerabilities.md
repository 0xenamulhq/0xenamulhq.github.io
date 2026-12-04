---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "DOM-based vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 161,
  "prerequisites": [
    "dom",
    "cross-site-scripting-xss"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cross-site-scripting-xss",
    "javascript",
    "dom",
    "open-redirects",
    "prototype-pollution",
    "client-side-security"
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
      "title": "PortSwigger Web Security Academy: DOM-based vulnerabilities",
      "url": "https://portswigger.net/web-security/dom-based",
      "kind": "tutorial"
    },
    {
      "title": "OWASP DOM based XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-79: Improper Neutralization of Input During Web Page Generation",
      "url": "https://cwe.mitre.org/data/definitions/79.html",
      "kind": "standard"
    },
    {
      "title": "MDN: Document Object Model (DOM)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
      "kind": "official"
    },
    {
      "title": "HackTricks: DOM XSS / client-side",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Most web bugs happen on the server. DOM-based vulnerabilities happen entirely in the **browser**: JavaScript already on the page takes something you control (part of the URL, a message, storage) and does something dangerous with it, like writing it into the page as HTML or using it to redirect. The server may never even see your payload, because the part after `#` in a URL never leaves the browser.

Analogy: the server handed everyone a safe, blank notebook. But a pen left on the desk (the page's own JavaScript) copies whatever is written on the cover (the URL) straight onto a page that then gets read aloud. The danger was never in the notebook the server printed; it was in the pen already on the desk.

## Definition

DOM-based vulnerabilities are client-side flaws where attacker-controllable data (a **source**) flows into a dangerous browser API (a **sink**) via JavaScript, without a safe transformation. The best-known is DOM-based XSS (a client-side form of CWE-79), but the same source-to-sink idea produces DOM-based open redirection, cookie manipulation, and more.

## Why it matters

- Single-page apps and heavy client-side JS make these increasingly common, and scanners that only read server responses miss them.
- Finding them is a code-reading skill (trace source to sink), which is exactly the senior/AppSec skill employers want.
- They underpin modern client-side security, including the prototype-pollution-to-DOM-XSS chains.

## Mental model

> **Follow the data in the browser: a *source* is where JavaScript reads attacker-controllable input; a *sink* is where it does something dangerous with it. A DOM vulnerability is any source that reaches a dangerous sink without safe handling. The server is irrelevant; the whole bug lives in client JS.**

So you ask:

1. **What are the sources?** `location` (URL, `hash`, `search`), `document.referrer`, `postMessage` data, `localStorage`/`sessionStorage`, cookies.
2. **What are the sinks?** HTML sinks (`innerHTML`, `document.write`), execution sinks (`eval`, `setTimeout(string)`), navigation sinks (`location`/`location.href`), and others.
3. **Does a source reach a sink unsafely?** That path is the vulnerability.

## Core concepts

- **Source**: attacker-influenceable input read by JS.
- **Sink**: an API whose misuse causes XSS, redirection, or other harm.
- **Sink categories**: HTML-injection sinks, JS-execution sinks, URL/navigation sinks, and ones that set cookies/storage.
- **The URL fragment (`#...`)**: never sent to the server, so fragment-based DOM XSS is invisible server-side — a key distinction.
- **Taint tracking**: the mental (or tool-assisted) process of following tainted data from source to sink. Burp's **DOM Invader** automates much of it.

## How it works

Page JavaScript reads a source and passes it to a sink. For DOM XSS, input from `location` is written via `innerHTML`, so attacker markup becomes live DOM and executes. For DOM open redirect, input is assigned to `location`, sending the user off-site. For DOM cookie/storage issues, input is written into cookies or storage that other code trusts. Because this happens in the browser, you confirm it by reading the page's JS (DevTools, DOM Invader) and tracing the path, not by inspecting server responses. In a lab you identify the source, the sink, and craft input that reaches the sink to prove the flaw (an alert, for XSS).

## Deep dive

### It is a code-reading discipline, not a request-fuzzing one
Server-side bugs often fall to fuzzing parameters. DOM bugs usually do not, because the vulnerable logic is client JS and the payload may live in the fragment. The reliable method is to enumerate sources and sinks in the page's scripts and connect them. This is why DOM vulnerabilities reward people who can read JavaScript, and why tools like DOM Invader (which instruments sources and sinks) are so effective.

### The fragment is the stealth channel
`https://site/#<payload>` sends nothing after `#` to the server, so server logs, WAFs and server-side tests never see it. Many DOM XSS live here. Internalising "the fragment is client-only" explains why some XSS is impossible to find from the server side and must be found in the browser.

### Safe sinks make the fix easy
Just as with reflected/stored XSS, the fix is choosing a safe sink or encoding for the context: `textContent` instead of `innerHTML`; avoiding `eval`/string `setTimeout`; validating before assigning to `location`; using a trusted sanitiser when HTML truly must be rendered. Frameworks that bind data safely by default move the risk to their explicit "dangerous" APIs — audit those.

### `postMessage` and storage widen the source list
Beyond the URL, cross-window `postMessage` handlers that trust `event.data` without checking `event.origin`, and code that reads attacker-influenced `localStorage`, are rich DOM sources. A thorough tester checks message handlers and storage reads, not just the URL.

## Worked example

On PortSwigger's DOM-based labs (use DOM Invader):

1. Let DOM Invader flag sources/sinks as you interact, or read the JS and list them yourself.
2. For a DOM XSS lab, connect a `location`-based source to an `innerHTML`-style sink and prove execution.
3. Do the DOM open-redirection and `postMessage` labs to see the same source-to-sink pattern with different sinks.
Write the exact source → sink path for each; that is the finding.

## Attack scenarios

- DOM-based XSS running as the victim's origin (then the XSS chains apply: session/actions/ATO).
- DOM-based open redirection enabling phishing or OAuth code capture.
- `postMessage` handlers accepting attacker data cross-origin.
- Client-side logic trusting attacker-controlled storage/cookies.

## Whitebox: source to sink

Vulnerable (source → dangerous sink):

```javascript
// SOURCE: location.hash   SINK: innerHTML (HTML injection → DOM XSS)
document.querySelector('#out').innerHTML = decodeURIComponent(location.hash.slice(1));
```

Safer (safe sink; validate navigation; check message origin):

```javascript
document.querySelector('#out').textContent = decodeURIComponent(location.hash.slice(1)); // no markup
// navigation: only assign location to an allowlisted destination
// postMessage: if (event.origin !== 'https://trusted') return;
```

In review, grep the client JS for sinks (`innerHTML`, `document.write`, `eval`, `setTimeout(`, `location`, `postMessage`) and trace each back to a source.

## Common mistakes

- **Testers**: only testing server responses; missing fragment-based and `postMessage` sinks.
- **Developers**: using `innerHTML`/`eval` with any input; `postMessage` handlers without origin checks; assuming the framework protects their explicit dangerous-API calls.

## Defences

1. **Use safe sinks**: `textContent` over `innerHTML`; avoid `eval` and string-based timers.
2. **Validate before navigation/storage writes**; allowlist redirect destinations.
3. **Check `event.origin`** in `postMessage` handlers.
4. **Sanitise** with a trusted library (e.g. DOMPurify) when rendering HTML is required.
5. **CSP** as defence in depth.

## Practise this (labs, in order)

1. **PortSwigger — all DOM-based vulnerability labs** (DOM XSS, open redirection, cookie manipulation, `postMessage`), with **DOM Invader**: https://portswigger.net/web-security/dom-based
2. Re-read the **Cross-site scripting** deep-dive here for the context model.
3. **HackTricks — client-side / DOM XSS** for sink lists and tricks: https://book.hacktricks.wiki/

## Chains

- **DOM XSS → account actions / token theft → account takeover**.
- **Prototype pollution → DOM XSS** (client-side gadget) — see the prototype-pollution page.
- **DOM open redirect → OAuth code capture → ATO**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"DOM XSS"**, **"DOM based"** — note the source and sink each report used: https://hackerone.com/hacktivity

## Interview questions

1. What are a source and a sink, and what is a DOM vulnerability in those terms?
2. Why can DOM XSS be invisible to server-side testing?
3. Why is the URL fragment special here?
4. How do you find DOM vulnerabilities reliably?
5. Name three dangerous sinks and their safe alternatives.

## Revision questions

1. Where do DOM-based vulnerabilities execute?
2. Give two sources and two sinks.
3. What does the `#` fragment never do?
4. Which Burp feature helps trace source to sink?
5. What is the safe alternative to `innerHTML`?
