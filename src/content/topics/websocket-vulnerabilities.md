---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "WebSocket vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 187,
  "prerequisites": [
    "websockets"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "websockets",
    "cross-site-request-forgery",
    "cross-site-scripting-xss",
    "same-origin-policy"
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
      "title": "PortSwigger: WebSockets security",
      "url": "https://portswigger.net/web-security/websockets",
      "kind": "tutorial"
    },
    {
      "title": "OWASP WebSocket Security Cheat Sheet (HTML5 Security)",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "RFC 6455: The WebSocket Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc6455",
      "kind": "standard"
    }
  ]
}
---
## In plain words

A normal web request is a letter: send, get a reply, done. A WebSocket is a **phone call** that stays open so both sides can talk any time (chat, live prices, games). The call starts with an HTTP request that asks to "upgrade". Most WebSocket bugs are the usual web bugs, just sent through the call, plus one special problem: the browser does not apply the same-origin policy to who may open the call.

## Definition

WebSocket vulnerabilities are security flaws in WebSocket handshakes and messages, including missing origin checks (cross-site WebSocket hijacking), unauthenticated messages, and injection through message content.

## Why it matters

Developers often forget that WebSocket messages are user input. Handshakes carry cookies automatically, so a malicious site can open a socket as the logged-in victim.

## Core concepts

- **Handshake**: an HTTP `GET` with `Upgrade: websocket`.
- **Messages**: text or binary frames, often JSON.
- **CSWSH** (cross-site WebSocket hijacking): a CSRF-like attack on the handshake.
- **Origin header**: sent by browsers; the server must verify it.
- **`ws://` vs `wss://`**: wss is TLS-protected.

## How it works

```http
GET /chat HTTP/1.1
Host: app.example.test
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Origin: https://evil.test
Cookie: session=VICTIM
```

If the server accepts this and authenticates by cookie only, a page on `evil.test` can open the socket with the victim's cookie and read the messages.

## Worked example: testing

1. In Burp, find the handshake and the messages in the WebSockets history.
2. Resend the handshake with a different `Origin` (for example `https://evil.test`). If the connection still succeeds with your session, there is no origin check.
3. Check whether the handshake has any unguessable token. If none, hijacking is possible.
4. In messages, try a harmless marker in JSON fields and see if it is reflected unencoded in the page (stored XSS) or changes behaviour on the back end (injection).

Fix: verify `Origin` against an allow-list and require a CSRF token (or authenticated token) in the handshake.

## Attack scenarios

- CSWSH that reads or sends messages as the victim.
- XSS through chat messages rendered unsafely.
- Injection into back-end queries from message fields.
- Missing authorisation on specific message types.
- Denial of service with large or many frames.

## Common mistakes

- Trusting cookies alone for the handshake.
- Skipping input validation on messages.
- Using `ws://` for sensitive data.

## Defences

- Check the `Origin` header and use anti-CSRF tokens in the handshake.
- Authenticate and authorise every message type.
- Validate and encode all message data; set size and rate limits.
- Use `wss://`.

## Practical exercises

1. Do the PortSwigger lab "Cross-site WebSocket hijacking".
2. Capture a WebSocket in DevTools Network (WS filter) and read the messages.

## Revision questions

1. How does a WebSocket start?
2. What is CSWSH?
3. Why is the Origin header important?
4. Why must messages be validated?
5. Which scheme should be used?
