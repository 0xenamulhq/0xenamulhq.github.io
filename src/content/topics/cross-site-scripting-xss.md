---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Cross-Site Scripting (XSS)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 154,
  "prerequisites": [
    "javascript",
    "dom",
    "html-encoding"
  ],
  "subtopics": [
    {
      "id": "reflected-xss",
      "title": "Reflected XSS"
    },
    {
      "id": "stored-xss",
      "title": "Stored XSS"
    },
    {
      "id": "dom-based-xss",
      "title": "DOM-based XSS"
    },
    {
      "id": "blind-xss",
      "title": "Blind XSS"
    },
    {
      "id": "output-encoding-by-context",
      "title": "Output encoding by context"
    }
  ],
  "alsoIn": [],
  "related": [
    "dom-based-vulnerabilities",
    "csp",
    "cookies",
    "same-origin-policy",
    "html-encoding"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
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
      "title": "PortSwigger: Cross-site scripting",
      "url": "https://portswigger.net/web-security/cross-site-scripting",
      "kind": "tutorial"
    },
    {
      "title": "OWASP XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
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
## Definition

Cross-site scripting (XSS) happens when an application includes untrusted data in a page without correct handling, so the browser runs attacker-supplied script in the context of the victim site.

## Why it matters

Script running in the site's origin can read page content, act as the user and call the site's APIs. XSS is one of the most common web flaws and often the first link in a chain, for example XSS plus a missing HttpOnly flag leading to account takeover.

## Core concepts

- **Reflected**: the input comes from the current request and is echoed straight back.
- **Stored**: the input is saved (a comment, profile, ticket) and shown to later visitors.
- **DOM-based**: client-side JavaScript reads data from a source (URL, storage) and writes it to a dangerous sink (`innerHTML`, `document.write`).
- **Context matters**: HTML body, attribute, JavaScript string, URL and CSS each need different encoding.
- **Source and sink** is the whiteboard model: where untrusted data enters, and where it becomes code.

## How it works

A vulnerable server template places a search term in the page without encoding:

```php
<!-- Whitebox view: source (GET parameter) reaches a sink (HTML output) -->
<p>Results for: <?php echo $_GET['q']; ?></p>
```

If `q` contains HTML such as a script element, the browser treats it as markup rather than text. In a lab, the classic proof of concept is a harmless `alert` call to show that script ran.

A raw request to test an input in your own lab looks like:

```http
GET /search?q=lab-test-marker HTTP/1.1
Host: lab.example.test
```

Look at where the marker lands in the response (body, attribute, script) to decide which context rules apply.

## Attack scenarios

- Stealing data or session tokens that script can read when cookies lack HttpOnly.
- Performing actions as the user, such as changing an email address.
- Showing fake login forms inside the trusted site.
- Chaining: XSS in a page that sends authenticated API requests can bypass CSRF tokens, because the script reads them.

## Defences

- Encode output for the right context (HTML, attribute, JavaScript, URL). Prefer template engines that escape by default.
- Avoid dangerous sinks such as `innerHTML`; use `textContent`.
- Sanitise HTML only with a maintained library when rich text is required.
- Content Security Policy that disallows inline scripts reduces impact.
- HttpOnly and SameSite cookies limit what stolen script access can do.

Patched version of the earlier example:

```php
<p>Results for: <?php echo htmlspecialchars($_GET['q'], ENT_QUOTES, 'UTF-8'); ?></p>
```

## Practical exercises

1. Work the PortSwigger reflected and stored XSS labs in the Web Security Academy.
2. For each of these, name the context and the correct encoding: text in a `<p>`; a value inside `value="..."`; a value inside a JavaScript string.

## Revision questions

1. What is the difference between reflected, stored and DOM-based XSS?
2. Why is escaping for HTML not enough inside a JavaScript string?
3. How does a strict CSP reduce the damage of XSS?
