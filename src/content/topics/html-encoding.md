---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTML encoding",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 143,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "html",
    "url-encoding",
    "cross-site-scripting-xss",
    "dom-based-vulnerabilities"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "browser-devtools",
    "burp-suite"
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
      "title": "OWASP XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "MDN: Character reference (HTML entities)",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/Character_reference",
      "kind": "official"
    },
    {
      "title": "CWE-116: Improper Encoding or Escaping of Output",
      "url": "https://cwe.mitre.org/data/definitions/116.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

In HTML, `<` means "a tag starts here". To show a literal `<` on the page you must write `&lt;`. HTML encoding is the act of turning characters that have special meaning into harmless text forms, so user data stays **data** and never becomes page structure.

## Definition

HTML encoding (output encoding) replaces characters such as `<`, `>`, `&`, `"` and `'` with HTML entities (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#x27;`) before untrusted data is placed into an HTML document.

## Why it matters

It is the main defence against reflected and stored XSS. Frameworks do it automatically, and most XSS bugs appear where someone bypassed that (for example `innerHTML`, `|safe`, `dangerouslySetInnerHTML`).

## Core concepts

- **Encode on output**, for the exact context it enters.
- **Contexts**: HTML body, attribute value, JavaScript string, URL, CSS. Each needs a different encoding.
- **Entities**: named (`&amp;`) or numeric (`&#60;`, `&#x3c;`).
- **Decoding by the browser**: the browser decodes entities in HTML text and attributes, which attackers can use to hide payloads from naive filters.
- **Input validation is not encoding**: both are needed.

## How it works

Search term: `<b>hi</b>`.

```html
<!-- without encoding -->
<p>Results for <b>hi</b></p>                    <!-- the tag runs -->
<!-- with encoding -->
<p>Results for &lt;b&gt;hi&lt;/b&gt;</p>      <!-- shown as text -->
```

Template engines like Jinja2 and React do this by default.

## Worked example: unsafe bypass of auto-escaping

```python
# Jinja2: safe by default
<p>{{ comment }}</p>
# Unsafe: marks text as already safe
<p>{{ comment | safe }}</p>
```

A tester submits `<img src=x onerror=alert(document.domain)>` as a comment. With `| safe`, the page contains a real image tag, and the handler runs for each visitor (stored XSS). Removing `| safe` shows the text instead.

## Attack scenarios

- Missing encoding in one template.
- Encoding for HTML body but placing data in a script or attribute.
- Double-decoding that turns safe text back into markup.
- Rich text editors that allow raw HTML.

## Common mistakes

- Encoding on input and storing encoded text (then double encoding later).
- Using one encoder for every context.
- Disabling auto-escaping for convenience.

## Defences

- Use framework auto-escaping and avoid raw HTML sinks.
- Choose an encoder per context (HTML, attribute, JS, URL).
- Sanitise allowed rich HTML with a trusted library.
- Add CSP as a second layer.

## Practical exercises

1. Encode `"><script>alert(1)</script>` for an HTML body by hand.
2. Search a project for `|safe`, `innerHTML`, `v-html`, `dangerouslySetInnerHTML`.

## Revision questions

1. Which five characters must be encoded in HTML text?
2. Why does the context matter?
3. Why is input validation not enough?
4. Why is `| safe` dangerous?
5. Where should encoding happen?
