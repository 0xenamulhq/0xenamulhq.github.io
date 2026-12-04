---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "DOM",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 129,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "javascript",
    "html",
    "dom-based-vulnerabilities",
    "cross-site-scripting-xss"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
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
      "title": "MDN: Document Object Model",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
      "kind": "official"
    },
    {
      "title": "MDN: Introduction to the DOM",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
      "kind": "official"
    },
    {
      "title": "PortSwigger: DOM-based vulnerabilities",
      "url": "https://portswigger.net/web-security/dom-based",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

When the browser loads HTML it builds a **tree of objects** in memory: the page, its sections, paragraphs, buttons. That live tree is the DOM (Document Object Model). JavaScript edits the tree, and the screen changes. What you see in DevTools "Elements" is the DOM, which may differ from the HTML file the server sent.

## Definition

The DOM is a programming interface that represents an HTML document as a tree of nodes that scripts can read and change.

## Why it matters

Many attacks work by changing the DOM: injected elements, altered forms, hidden fields turned visible. Understanding the DOM explains why "view source" and "inspect element" show different things, and where DOM XSS comes from.

## Core concepts

- **Node types**: elements (`<p>`), text, attributes.
- **Selectors**: `document.getElementById`, `querySelector`.
- **Reading and writing**: `.textContent` (safe text), `.innerHTML` (parses HTML, dangerous with input).
- **Events**: click, input, submit, message.
- **Mutation**: scripts can add forms, links and frames at any time.
- **Forms**: values are in the DOM and are sent when submitted.

## How it works

Server sends:

```html
<h1 id="title">Hello</h1>
<script>document.getElementById("title").textContent = "Hello, Sam";</script>
```

View Source still shows "Hello". The DOM, which you see in the Elements tab, shows "Hello, Sam".

## Worked example: inspect and edit

1. Open any page, press F12, choose Elements.
2. Right-click a text element, Edit as HTML, change the text. Only your local DOM changed; the server and other users are unaffected.
3. Find a form with a hidden input (`type="hidden"`), and note that you can see and edit it. This is why hidden fields are never a security control.

## Attack scenarios

- Injecting elements through `innerHTML`.
- Altering hidden fields (price, role) before submit.
- DOM clobbering: HTML elements with `id` or `name` that overwrite script variables.
- Overlaying fake forms in the DOM (phishing after XSS).

## Common mistakes

- Treating client-side changes as security.
- Confusing view-source with the live DOM.
- Using `innerHTML` with untrusted text.

## Defences

- Use `textContent` or safe creation APIs.
- Validate all values on the server again.
- Sanitise any HTML you must insert; use CSP and Trusted Types.

## Practical exercises

1. Use DevTools to change a hidden field on a practice page and submit.
2. Compare View Source and the Elements tab on a modern site.

## Revision questions

1. What is the DOM?
2. How does View Source differ from the Elements panel?
3. Why are hidden fields not secure?
4. What is the difference between `textContent` and `innerHTML`?
5. What is DOM clobbering?
