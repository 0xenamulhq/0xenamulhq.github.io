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
    "same-origin-policy",
    "authentication"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "PortSwigger Web Security Academy: WebSockets labs",
      "url": "https://portswigger.net/web-security/websockets",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: WebSocket testing guidance",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

WebSockets keep a two-way connection open so a page can push and receive messages live (chat, trading, games). Because they sit outside normal request/response habits, developers often forget to protect them the same way.

## Definition

WebSocket vulnerabilities are flaws in handshake validation, message handling and authorisation of WebSocket connections, including cross-site WebSocket hijacking, injection through messages and missing per-message access control.

## Why it matters

Real-time features often carry sensitive data and actions, and legacy security controls (CSRF tokens, input filters) may not apply to them.

## Mental model

A WebSocket is a phone call that stays connected after the initial handshake; most web security controls were built for one-shot letters (HTTP requests), so developers often forget the call itself needs guarding too.

## Deep dive

Cross-site WebSocket hijacking (CSWSH) exists because the handshake that opens a WebSocket is just an HTTP request, and like any HTTP request, the browser attaches cookies to it automatically — including when a malicious page on another origin initiates it. If the server's only check at handshake time is 'does a valid session cookie exist', and it never validates the `Origin` header, a page the victim merely visits can open a socket authenticated as the victim and read or send whatever flows through it. The second common gap is per-message authorization: once a socket is open, each message that arrives is often trusted at the connection's original authorization level forever, rather than being re-checked — so a user who was authorized to subscribe to their own notification channel at connect time might later send a message asking for someone else's channel, and get it, because nothing re-validates per message.

## Core concepts

- **Upgrade handshake**: HTTP request that starts the socket; includes `Origin` and cookies.
- **Cross-site WebSocket hijacking (CSWSH)**: another site opens a socket as the victim because only cookies authenticate it.
- **Message injection**: XSS or SQLi through message content.
- **Per-message authorization**: checks on each action, not only at connect.
- **Origin validation**: server should verify `Origin`.

## How it works

1. Client sends an HTTP upgrade request with cookies.
2. Server accepts and keeps the socket.
3. Messages flow both ways without new HTTP requests.
4. Server must validate and authorise each message.

## Worked example

In Burp, intercept the handshake and messages. If the server accepts a handshake from an unexpected `Origin` and authenticates only by cookie, a malicious page could connect as the victim. PortSwigger's WebSocket labs show this safely.

## Attack scenarios

CSWSH reads or sends messages as the victim; message fields reach a database or the DOM unsanitised; a user subscribes to another user's channel by changing an ID in a message.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Validate `Origin`, use anti-CSRF tokens or token in the handshake, authenticate and authorise every message, validate and encode message content, rate-limit, use `wss://`.

## Whitebox: source to sink

```javascript
// Vulnerable: handshake trusts the cookie alone, never checks Origin
wss.on('connection', (ws, req) => {
    const session = getSessionFromCookie(req.headers.cookie);
    ws.user = session.user;      // any origin that has the victim's cookie gets in
});

// Fixed: validate Origin at handshake, and re-check authorization per message
wss.on('connection', (ws, req) => {
    if (!isAllowedOrigin(req.headers.origin)) return ws.close();
    ws.user = getSessionFromCookie(req.headers.cookie);
});
ws.on('message', (msg) => {
    const { channel } = JSON.parse(msg);
    if (!userCanAccess(ws.user, channel)) return ws.close();   // checked every message
});
```

## Practise this (labs, in order)

1. **PortSwigger — WebSockets labs** (CSWSH specifically): https://portswigger.net/web-security/websockets
2. In Burp, intercept a lab app's handshake and try replaying it with a forged `Origin` header.

## Chains

CSWSH plus a chat feature that echoes messages into the DOM unsanitised turns 'open a socket as the victim' into 'read the victim's private messages and inject content back into their session' in two steps.

## Study real reports

**HackerOne Hacktivity**, search **"websocket"**, **"CSWSH"**: https://hackerone.com/hacktivity

## Interview questions

1. Why doesn't a CSRF token automatically protect a WebSocket handshake?
2. What should the server check at handshake time to prevent CSWSH?
3. Why must authorization be re-checked per message, not just at connect?

## Revision questions

- What is CSWSH?
- Why authorise each message?
