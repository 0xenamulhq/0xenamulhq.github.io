---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "HTTP request smuggling",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 183,
  "prerequisites": [
    "http-headers",
    "reverse-proxies"
  ],
  "subtopics": [
    {
      "id": "cl-te-and-te-cl-desync",
      "title": "CL.TE and TE.CL desync"
    },
    {
      "id": "http-2-downgrade",
      "title": "HTTP/2 downgrade"
    },
    {
      "id": "detection-with-timing",
      "title": "Detection with timing"
    }
  ],
  "alsoIn": [],
  "related": [
    "http",
    "http-headers",
    "web-cache-poisoning",
    "request-and-response-structure"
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
      "title": "PortSwigger: HTTP request smuggling",
      "url": "https://portswigger.net/web-security/request-smuggling",
      "kind": "tutorial"
    },
    {
      "title": "RFC 9112: HTTP/1.1 message framing",
      "url": "https://www.rfc-editor.org/rfc/rfc9112",
      "kind": "standard"
    },
    {
      "title": "CWE-444: Inconsistent Interpretation of HTTP Requests",
      "url": "https://cwe.mitre.org/data/definitions/444.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Many sites have two servers in a row: a **front-end** (proxy or CDN) and a **back-end**. They share one long connection, and each must decide where one request ends and the next begins. If the two disagree on that boundary, an attacker can write a request so that the front-end sees **one** request, but the back-end sees **two**. The hidden second request is glued onto the start of the next person's request. Think of two postal workers splitting one stack of letters at different points.

## Definition

HTTP request smuggling is an attack that exploits differences in how a front-end and a back-end server determine where an HTTP request ends, allowing an attacker to prepend data to other users' requests on a shared connection.

## Why it matters

It bypasses front-end security controls, steals other users' requests (including cookies), poisons caches and can lead to full account compromise. It needs a deep understanding of HTTP, so it is a high-value skill for senior testers.

## Core concepts

- **`Content-Length` (CL)**: the body length in bytes.
- **`Transfer-Encoding: chunked` (TE)**: the body is sent in chunks, each prefixed with its size in hex, ending with a `0` chunk.
- The standard says that if both are present, TE wins. Not every server follows it.
- **CL.TE**: front-end uses Content-Length, back-end uses Transfer-Encoding.
- **TE.CL**: front-end uses Transfer-Encoding, back-end uses Content-Length.
- **TE.TE**: both support TE, but one can be tricked into ignoring an obfuscated header.
- **HTTP/2 downgrading** can create smuggling when the front-end rewrites HTTP/2 to HTTP/1.1 and mishandles length.
- **Connection reuse** (keep-alive) is what makes leftover bytes affect the next request.

## How it works

A CL.TE probe (the front-end reads 13 bytes of body; the back-end reads chunks):

```http
POST / HTTP/1.1
Host: shop.example.test
Content-Length: 13
Transfer-Encoding: chunked

0

SMUGGLED
```

- The front-end forwards the whole thing as one request (13 bytes of body).
- The back-end reads the chunked body, finds the terminating `0` chunk, and treats `SMUGGLED` as the **start of the next request** on the connection.
- The next user's request is appended to `SMUGGLED`, giving something like `SMUGGLEDGET /home HTTP/1.1...`, which the back-end rejects or misreads.

## Worked example: detecting it safely

In an authorised lab:

1. Use Burp (the HTTP Request Smuggler extension or a manual Repeater setup) and turn off "Update Content-Length" so the length you write is the length sent.
2. Send a timing probe. For CL.TE, claim a bigger length than the data you provide. If the back-end is waiting for the missing bytes, the response is delayed, which suggests a CL.TE parser mismatch.
3. Confirm with a differential response: smuggle a prefix that makes a **second** request of yours receive a `404`, proving the leftover bytes were glued onto it.
4. Do this only on a lab you control, or an engagement that explicitly allows it. Real users' requests can be affected on shared production connections.

## Attack scenarios

- Bypassing front-end access controls on paths like `/admin`.
- Capturing another user's request, including their cookies.
- Turning a reflected XSS into one that needs no victim interaction.
- Cache poisoning or cache deception.
- Response queue poisoning that gives users each other's responses.

## Common mistakes

- Testing on production with real traffic.
- Letting the tool recompute `Content-Length`.
- Forgetting the trailing blank lines that the request format requires.

## Defences

- Use HTTP/2 end to end between the front-end and the back-end.
- Make the front-end normalise ambiguous requests and reject any request with both CL and TE.
- Configure servers to reject malformed or obfuscated headers.
- Disable connection reuse between proxy and back-end if upgrading is not possible.
- Keep proxies and servers patched.

## Practical exercises

1. Draw how a CL.TE request is split by each server.
2. Complete the PortSwigger "basic CL.TE" and "basic TE.CL" labs.
3. Write down, in your own words, why both servers must agree on message length.

## Revision questions

1. Why do two servers need to agree on where a request ends?
2. What is the difference between CL.TE and TE.CL?
3. Why does connection reuse matter?
4. What can an attacker gain by smuggling a request prefix?
5. What is the most reliable fix?
