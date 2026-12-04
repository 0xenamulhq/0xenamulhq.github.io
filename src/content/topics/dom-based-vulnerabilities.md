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
    "prototype-pollution"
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
      "title": "PortSwigger: DOM-based vulnerabilities",
      "url": "https://portswigger.net/web-security/dom-based",
      "kind": "tutorial"
    },
    {
      "title": "OWASP DOM based XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-79: Cross-site Scripting",
      "url": "https://cwe.mitre.org/data/definitions/79.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

With normal XSS the server writes the attacker's text into the page. With **DOM-based** bugs the server's page is clean, but the page's own JavaScript reads something controllable (like the URL) and puts it somewhere dangerous in the browser. The mistake lives entirely in client-side code.

## Definition

DOM-based vulnerabilities occur when client-side JavaScript takes data from an attacker-controllable **source** and passes it to a dangerous **sink** without proper handling, causing XSS, open redirects, cookie manipulation and similar issues.

## Why it matters

They may never show up in server logs or scanners that only read responses. Modern single-page apps do most work in the browser, so source-to-sink flows are common.

## Core concepts

- **Sources**: `location.hash`, `location.search`, `document.referrer`, `window.name`, `postMessage` data, web storage.
- **Sinks**: `innerHTML`, `outerHTML`, `document.write`, `eval`, `setTimeout(string)`, `location = ...`, jQuery `$()` and `.html()`.
- **Taint flow**: following data from source to sink.
- **Safe sinks**: `textContent`, `setAttribute` for harmless attributes, `createElement`.

## How it works

```html
<div id="welcome"></div>
<script>
  const name = new URLSearchParams(location.search).get("name");
  document.getElementById("welcome").innerHTML = "Hello " + name;   // source -> sink
</script>
```

Visiting `/?name=<img src=x onerror=alert(document.domain)>` runs the handler. The server just returned the static page; the browser built the attack.

## Worked example: finding the flow

1. Open DevTools, search the loaded JavaScript for sinks (`innerHTML`, `document.write`, `eval`).
2. For each sink, read backwards: where does its input come from?
3. If a source such as `location.search` reaches it, test with a harmless marker (`?name=TESTMARK`) and use the Elements panel to see where it lands.
4. Then try a minimal payload in a lab to prove script execution. Burp's DOM Invader automates tracing.

Fix: choose a safe sink.

```javascript
document.getElementById("welcome").textContent = "Hello " + name;
```

## Attack scenarios

- DOM XSS through the URL hash.
- Open redirect via `location = params.get("next")`.
- `postMessage` handlers that trust any sender.
- Cookie or storage manipulation leading to later flaws.

## Common mistakes

- Using `innerHTML` for text.
- Believing server-side encoding protects client-side rendering.
- Not checking `event.origin` in message handlers.

## Defences

- Prefer `textContent` and DOM creation APIs over HTML strings.
- Sanitise needed HTML with a vetted library (for example DOMPurify).
- Use Trusted Types and a strict CSP.
- Validate `event.origin` and data structure in `postMessage` listeners.

## Practical exercises

1. Do the PortSwigger lab "DOM XSS in document.write sink using source location.search".
2. Make a list of five sinks and the safe alternative to each.

## Revision questions

1. What are a source and a sink?
2. Why might server logs never show a DOM XSS?
3. Why is `textContent` safe where `innerHTML` is not?
4. Which checks belong in a `postMessage` handler?
5. How does CSP help?
