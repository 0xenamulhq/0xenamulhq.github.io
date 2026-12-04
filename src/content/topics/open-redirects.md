---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Open redirects",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 164,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http-status-codes",
    "server-side-request-forgery",
    "cross-site-scripting-xss",
    "authentication-vulnerabilities"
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
      "title": "PortSwigger: DOM-based open redirection",
      "url": "https://portswigger.net/web-security/dom-based/open-redirection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Unvalidated Redirects and Forwards Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-601: URL Redirection to Untrusted Site",
      "url": "https://cwe.mitre.org/data/definitions/601.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Many sites send you onward after an action: "log in, then take me back to the page I was on". An **open redirect** is when that "take me back to" address can be set by anyone. Then a link that starts on a trusted site (`https://bank.example.test/login?next=...`) can finish on an attacker's site. People trust the first part of a link, so they click.

## Definition

An open redirect is a flaw where an application redirects the user to a location taken from untrusted input without checking that the destination is allowed.

## Why it matters

On its own it is usually rated low. In real attacks it is a helper:

- **Phishing**: the link really starts at your domain, so filters and users trust it.
- **Breaking OAuth and SSO**: if a redirect address is not strictly matched, tokens can be sent to the attacker.
- **Bypassing allow-lists**: a server-side feature that only fetches your own domain can be pointed elsewhere through your own redirect (see SSRF).

## Core concepts

- **Server-side redirect**: the response is `302` with a `Location` header taken from input.
- **Client-side redirect**: JavaScript sets `location = ` from a URL parameter (a DOM-based open redirect).
- **Common parameter names**: `next`, `url`, `redirect`, `return`, `returnTo`, `continue`, `dest`.
- **Weak validation** includes "starts with `https://bank.example.test`" (which matches `https://bank.example.test.evil.test`) and "contains the domain" (which matches `https://evil.test/?bank.example.test`).
- **Scheme tricks**: protocol-relative `//evil.test` and `javascript:` URLs.

## How it works

```http
GET /login?next=https://evil.test/fake-login HTTP/1.1
Host: bank.example.test
```

After a successful login the server answers:

```http
HTTP/1.1 302 Found
Location: https://evil.test/fake-login
```

The victim sees a normal login on the real site, then lands on a page that looks like the bank and asks for the password again, "because the session expired".

## Worked example: a check that is not strong enough

The developer wrote:

```python
next_url = request.args.get("next", "/")
if next_url.startswith("https://bank.example.test"):
    return redirect(next_url)
```

A tester tries three values:

```text
next=https://bank.example.test.evil.test/    -> passes (the domain only STARTS with the trusted text)
next=https://bank.example.test@evil.test/    -> passes (text before @ is a username, the real host is evil.test)
next=//evil.test                             -> blocked here, but works in many other apps
```

A better fix is to accept **only relative paths** that you control, or to parse the URL and compare the host exactly:

```python
from urllib.parse import urlparse
def safe_next(value):
    u = urlparse(value)
    if u.scheme or u.netloc:          # any absolute or protocol-relative address is rejected
        return "/"
    if not value.startswith("/") or value.startswith("//"):
        return "/"
    return value
```

## Attack scenarios

- Phishing links on a trusted domain.
- Stealing an OAuth `code` or token through a loose `redirect_uri`.
- Using the redirect to reach internal addresses in an SSRF chain.
- Showing a fake "session expired" page after a real login.

## Common mistakes

- Checking with `startswith` or `contains`.
- Allowing any scheme.
- Validating before decoding, then decoding after.
- Forgetting client-side redirects.

## Defences

- Prefer not to redirect to user-supplied locations. Use a fixed list of destination keys (`next=dashboard`).
- If a URL is needed, accept only relative paths, or parse it and compare the full host to an allow-list.
- Show an interstitial "You are leaving this site" page for external links.
- For OAuth, require an exact match of registered redirect URIs.

## Practical exercises

1. Find three sites you use that redirect after login. Which parameter carries the destination?
2. Write a `safe_next` function in your language and test it with `//evil.test`, `https://evil.test`, `/ok` and `/\evil.test`.
3. Explain how an open redirect helps a phishing email pass a spam filter.

## Revision questions

1. What is an open redirect?
2. Why does `startswith("https://bank.example.test")` fail as a check?
3. Which two other attacks can use an open redirect as a helper?
4. What is the difference between a server-side and a DOM-based redirect?
5. What is the safest way to design a "return to" feature?
