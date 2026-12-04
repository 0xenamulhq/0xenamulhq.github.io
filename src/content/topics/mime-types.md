---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "MIME types",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 141,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http-headers",
    "file-upload-vulnerabilities",
    "cross-site-scripting-xss",
    "csp"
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
      "title": "MDN: MIME types",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/MIME_types",
      "kind": "official"
    },
    {
      "title": "MDN: X-Content-Type-Options",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options",
      "kind": "official"
    },
    {
      "title": "RFC 6838: Media Type Specifications",
      "url": "https://www.rfc-editor.org/rfc/rfc6838",
      "kind": "standard"
    }
  ]
}
---
## In plain words

A MIME type (also called content type or media type) is the label on a parcel that says what is inside: `text/html`, `image/png`, `application/json`. The browser trusts the label to decide whether to **show it, run it or download it**. A wrong label can turn a harmless file into running code.

## Definition

A MIME type is a two-part identifier (`type/subtype`) sent in the `Content-Type` header that tells the client how to interpret the bytes of a message.

## Why it matters

Serving user files with the wrong type can cause XSS (an uploaded `.html` shown as `text/html`), and browsers that guess the type ("MIME sniffing") may execute content that was meant as plain text or an image.

## Core concepts

- **Common types**: `text/html`, `text/plain`, `text/css`, `application/javascript`, `application/json`, `image/png`, `application/pdf`, `application/octet-stream`.
- **Sniffing**: the browser looks inside the file to guess its real type.
- **`X-Content-Type-Options: nosniff`**: tells the browser to obey the declared type.
- **`Content-Disposition: attachment`**: force a download instead of display.
- **Request `Content-Type`**: tells the server how to parse the body (`application/json`, `multipart/form-data`).
- **Polyglot files**: a file valid as two formats, for example an image that is also a script.

## How it works

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
X-Content-Type-Options: nosniff
```

The browser renders the response as a web page. If it said `text/plain`, the same bytes would be shown as text.

## Worked example: upload served as HTML

1. A profile page lets users upload "photos". The server stores `avatar.html` and serves it from the main domain with `Content-Type: text/html`.
2. A tester uploads an HTML file containing a harmless script marker and opens the URL. The script runs in the site's origin: stored XSS.
3. Fix: allow only image types, check content, serve user content from a separate domain with `Content-Disposition: attachment` and `nosniff`.

## Attack scenarios

- XSS through uploaded HTML or SVG.
- Sniffing a text file as HTML.
- Parser confusion between JSON and form content types.
- Bypassing upload checks by faking `Content-Type`.

## Common mistakes

- Allowing HTML or SVG uploads.
- Omitting `nosniff`.
- Trusting the client-supplied `Content-Type` of an upload.

## Defences

- Send the correct `Content-Type` and `X-Content-Type-Options: nosniff` everywhere.
- Serve user uploads from a different origin as downloads.
- Validate file content, not just the declared type.

## Practical exercises

1. Run `curl -I` on five URLs and read their content types.
2. Explain what `nosniff` changes with an example.

## Revision questions

1. What does a MIME type tell the browser?
2. What is MIME sniffing?
3. What does `nosniff` do?
4. Why is serving uploaded HTML dangerous?
5. What does `Content-Disposition: attachment` do?
