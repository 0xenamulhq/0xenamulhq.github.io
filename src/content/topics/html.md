---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "HTML",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 126,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dom",
    "javascript",
    "html-encoding",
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
      "title": "MDN: HTML basics",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics",
      "kind": "official"
    },
    {
      "title": "MDN: HTML reference",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML",
      "kind": "official"
    },
    {
      "title": "OWASP XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

HTML is the **skeleton** of a web page: headings, paragraphs, links, images, forms. A browser reads it top to bottom and builds the page. For a security person, HTML is the place where text (data) can accidentally become structure (code), which is the root of XSS.

## Definition

HTML (HyperText Markup Language) is the markup language that describes the structure and content of web pages using elements written as tags, with attributes that configure them.

## Why it matters

Injection into HTML is XSS. Forms define what the browser sends. Tags like `<script>`, `<iframe>`, `<form>` and `<meta>` have special power, and where text lands (between tags, inside an attribute, inside a script) decides which characters are dangerous.

## Core concepts

- **Elements and attributes**: `<a href="/home">Home</a>`.
- **Forms**: `<form action="/login" method="POST">` with `<input name="user">`.
- **Context matters**: HTML body, attribute value, URL attribute (`href`), JavaScript, CSS.
- **Special characters**: `<`, `>`, `&`, `"`, `'` must be encoded as `&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;` when used as text.
- **Event attributes**: `onclick`, `onerror` run script.
- **`<script>`, `<iframe>`, `<object>`, `<base>`, `<meta http-equiv>`**: high-impact tags.

## How it works

```html
<form action="/login" method="POST">
  <input type="text" name="username">
  <input type="password" name="password">
  <input type="hidden" name="csrf" value="a8f3c1">
  <button type="submit">Sign in</button>
</form>
```

On submit the browser sends: `POST /login` with a body `username=...&password=...&csrf=a8f3c1`.

## Worked example: why context matters

A search page prints the term in two places:

```html
<h2>Results for: TERM</h2>                 <!-- HTML body context -->
<input type="text" value="TERM">           <!-- attribute context -->
```

- In the body, `<img src=x onerror=...>` could create a tag.
- In the attribute, `" onfocus="..." autofocus="` closes the attribute and adds a handler.

The same input needs the right encoding for each place. Encoding `<`, `>`, `&`, `"` and `'` as HTML entities handles both when you put data into HTML.

## Attack scenarios

- XSS from unencoded output.
- Form injection and phishing overlays.
- Clickjacking with iframes.
- `<base>` tag injection to redirect relative URLs.
- Dangling markup that sends page data to another host.

## Common mistakes

- Encoding for the wrong context.
- Allowing raw HTML in user content.
- Trusting `type="hidden"` or `maxlength` as security.

## Defences

- Encode output for its context, using a framework's auto-escaping.
- Sanitise rich text with a vetted library.
- Use CSP and `frame-ancestors`.
- Validate on the server.

## Practical exercises

1. Write a login form, then inspect the request it sends in DevTools.
2. Identify the context (body, attribute, script) of ten places where a site prints your input.

## Revision questions

1. What does HTML describe?
2. Why is context important for encoding?
3. Which characters are special in HTML?
4. Name three high-impact tags.
5. Why is `maxlength` not a security control?
