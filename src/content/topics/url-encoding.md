---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "URL encoding",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 142,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "html-encoding",
    "path-traversal",
    "http",
    "cross-site-scripting-xss"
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
      "title": "MDN: Percent-encoding",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding",
      "kind": "official"
    },
    {
      "title": "RFC 3986: URI Generic Syntax",
      "url": "https://www.rfc-editor.org/rfc/rfc3986",
      "kind": "standard"
    },
    {
      "title": "PortSwigger: Obfuscating attacks using encodings",
      "url": "https://portswigger.net/web-security/essential-skills/obfuscating-attacks-using-encodings",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

A URL can only safely carry a small set of characters. Anything else (a space, `&`, `/`, an accented letter) is written as a percent sign plus two hex digits: a space becomes `%20`. This is "URL encoding" or "percent-encoding". Think of it as writing a special character in a code the address system can carry safely.

## Definition

URL encoding (percent-encoding) represents a byte as `%HH`, where HH is its hexadecimal value, so that reserved or unsafe characters can be placed inside a URL without changing its structure.

## Why it matters

Security filters and applications decode input at different times. When one layer checks the encoded text and another layer decodes and uses it, attackers hide dangerous characters (`../`, `<script>`, quotes) inside encoding and slip past the check.

## Core concepts

- **Reserved characters** with meaning in a URL: `/ ? # & = : @`.
- **Common codes**: `%20` space, `%2f` `/`, `%2e` `.`, `%3c` `<`, `%3e` `>`, `%22` `"`, `%27` `'`, `%25` `%`.
- **Double encoding**: `%252f` decodes to `%2f`, which decodes to `/` on a second pass.
- **Form encoding**: `application/x-www-form-urlencoded` uses `+` for space.
- **Unicode**: non-ASCII characters become UTF-8 bytes, each percent-encoded.
- **Decode-after-check bug**: validate, then decode, then use.

## How it works

```http
GET /search?q=red%20shoes%26size%3D42 HTTP/1.1
```

The server decodes `q` as `red shoes&size=42`. The `&` was encoded, so it is part of the value rather than a new parameter.

## Worked example: a filter that decodes too late

A filter blocks any path containing `../`. The app then decodes the path before opening the file.

```text
/image?file=../../etc/passwd        -> blocked by the filter
/image?file=..%2f..%2fetc%2fpasswd  -> filter sees no "../", app decodes it, file is read
/image?file=..%252f..%252fetc%252fpasswd -> works if the app decodes twice
```

Fix: decode once, normalise the value, then validate it, and use a canonical path check rather than text matching.

## Attack scenarios

- Path traversal and filter bypass.
- XSS payloads encoded to pass WAF rules.
- Parameter pollution using encoded `&` and `=`.
- Open redirects using encoded characters.
- Cache and routing confusion between proxy and app.

## Common mistakes

- Validating the encoded form.
- Decoding more than once without noticing.
- Using different decoders at different layers.

## Defences

- Decode exactly once, as early as possible, then validate the decoded value.
- Use a single well-tested parsing library.
- Validate with allow-lists after normalisation.

## Practical exercises

1. Encode `<script>` and `../` by hand using the table above, then check with CyberChef or Burp Decoder.
2. Try a double-encoded `/` against a lab path traversal exercise.

## Revision questions

1. What does `%20` mean?
2. What is double encoding?
3. Why must validation happen after decoding?
4. What is the difference between `+` and `%20`?
5. Why do encodings help bypass filters?
