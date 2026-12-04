---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Request and response structure",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 136,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "http-methods",
    "http-headers",
    "http-status-codes"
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
      "title": "MDN: Messages in HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Messages",
      "kind": "official"
    },
    {
      "title": "RFC 9110: HTTP Semantics",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Think of HTTP as two letters going back and forth. The browser writes a **request** ("please give me the page at this address") and the server writes back a **response** ("here it is", or "sorry, not found"). Both letters follow the same layout, so any browser can talk to any server. If you can read that layout, you can read every web attack in this knowledge base, because each one is just a letter with something unexpected written in it.

## Definition

An HTTP message is plain text (in HTTP/1.1) made of three parts, always in this order: a **start line**, **headers**, and an optional **body**. A request message goes from client to server. A response message comes back. HTTP/2 and HTTP/3 carry the same ideas in a binary form, but tools such as Burp Suite and your browser's developer tools show them to you in this familiar text layout.

## Why it matters

Almost every web vulnerability is a mismatch between what the developer expected in one part of this message and what an attacker actually sent. SQL injection lives in the URL or body. Header attacks live in the headers. Access control bugs hide in IDs in the path. When you can name each part, you can ask the right question: "which part of this message does the server trust?"

## Core concepts

- **Start line**: for a request, it is `METHOD target VERSION`. For a response it is `VERSION status-code reason`.
- **Headers**: one `Name: value` per line. They describe the message, the client, the cookies, the format of the body and more.
- **Blank line**: a single empty line separates the headers from the body. This tiny detail matters: a parser that gets confused about where the headers end causes bugs such as request smuggling.
- **Body**: optional data, such as a form or JSON document. A `GET` usually has none. A `POST` usually does.
- **Request target**: the path and query string, for example `/search?q=shoes`. The scheme (`https`) and the host are not in the start line. The host travels in the `Host` header.
- **Query string**: everything after `?`, written as `name=value` pairs joined by `&`.

## How it works

A complete request, as you would see it in Burp Repeater:

```http
POST /login?next=/account HTTP/1.1
Host: shop.example.test
User-Agent: Mozilla/5.0
Content-Type: application/x-www-form-urlencoded
Content-Length: 29
Cookie: theme=dark

username=maria&password=hunter2
```

Reading it line by line:

1. `POST /login?next=/account HTTP/1.1` asks to send data to the path `/login`. The query string `next=/account` is part of the target.
2. `Host:` says which website on the server we mean. One server can host many sites.
3. `Content-Type` tells the server how to read the body. Here it is a classic HTML form.
4. `Content-Length` is the body size in bytes. The server uses it to know where the request ends.
5. `Cookie:` carries data the server set earlier.
6. The empty line ends the headers.
7. The last line is the body, two form fields.

A matching response:

```http
HTTP/1.1 302 Found
Location: /account
Set-Cookie: session=7f3a9c; HttpOnly; Secure; SameSite=Lax
Content-Length: 0

```

`302 Found` means "go somewhere else", and `Location` says where. `Set-Cookie` gives the browser a session cookie.

## Worked example: reading a message like a tester

Open any site, press F12, go to the Network tab and click a request. Ask these five questions in order:

1. **What does the method promise?** A `GET` should only read. If it changes data, that is already a smell.
2. **Which values come from me?** Path segments, query parameters, body fields, headers and cookies are all user-controlled. List them.
3. **Which values does the server treat as trusted?** An `id`, a `role`, a `price` or a `redirect` parameter deserves attention.
4. **What does the response reveal?** Status code, `Server` header, error text, cookie flags.
5. **What would change if I changed one value?** That is your first test.

## Attack scenarios

- **Parameter tampering**: changing `price=100` to `price=1` in the body because the server trusts it.
- **Header injection**: putting a new line inside a value the server copies into a header, to add headers or split the response.
- **Parser disagreement**: sending both `Content-Length` and `Transfer-Encoding` so a front-end proxy and the back-end disagree about where the body ends (request smuggling).
- **Host header abuse**: changing `Host` to make the server build links or password reset emails with an attacker's domain.

## Common mistakes

- Thinking only form fields are user input. Headers and cookies are too.
- Trusting `Content-Length` or `Content-Type` without checking the real body.
- Assuming the browser sets safe values. A proxy lets you send anything.

## Defences

- Validate every input on the server, whatever part of the message it came from.
- Reject messages with ambiguous framing and keep front-end and back-end servers on the same parsing rules.
- Never build URLs, redirects or emails from the `Host` header without checking it against an allow-list.
- Strip carriage-return and line-feed characters from any value copied into a header.

## Practical exercises

1. Run `curl -i https://example.com` and label the start line, headers and body in the output.
2. Run `curl -v -d 'a=1&b=2' https://httpbin.org/post` (a public testing service meant for this) and find the `Content-Type` curl chose on its own.
3. In your browser's Network tab, find one request that sends a cookie and one that does not. Why do they differ?

## Revision questions

1. What are the three parts of an HTTP message, in order?
2. Which header tells the server how to read the body?
3. Why is the blank line between headers and body important?
4. Name four places where a user can supply input in a single request.
5. Why does the `Host` header matter when one server hosts several sites?
