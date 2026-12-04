---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "WebSockets",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 145,
  "prerequisites": [
    "http",
    "cookies",
    "same-origin-policy"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "websocket-vulnerabilities",
    "http",
    "cors",
    "same-origin-policy",
    "sessions",
    "json"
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
    "web-security-specialist",
    "application-security-engineer"
  ],
  "references": [
    {
      "title": "RFC 6455: The WebSocket Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc6455",
      "kind": "standard"
    },
    {
      "title": "MDN: The WebSocket API",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
      "kind": "official"
    },
    {
      "title": "PortSwigger: WebSockets security vulnerabilities",
      "url": "https://portswigger.net/web-security/websockets",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

Normal HTTP is like sending letters: the browser writes, the server answers, and the conversation ends. A **WebSocket** is like a phone call. After a short HTTP "hello", the line stays open and **both sides can talk at any time**. Chat apps, live dashboards, multiplayer games and trading screens use it so the server can push updates instantly.

## Definition

WebSocket (RFC 6455) is a protocol that upgrades an HTTP/1.1 connection into a long-lived, full-duplex channel. Data travels as small **frames** (text or binary) in both directions over a single TCP connection. `ws://` is unencrypted and `wss://` runs over TLS.

## Why it matters

- Every message after the handshake bypasses many controls built for normal HTTP requests, such as per-request CSRF tokens and some WAF rules.
- Testers often forget WebSocket traffic because it does not appear as separate requests in the proxy history.
- Messages carry the same kinds of input as forms (JSON, IDs, commands), so injection and access-control bugs live there too.

## Core concepts

- **Handshake**: an HTTP `GET` with `Upgrade: websocket` and `Connection: Upgrade`. The server replies `101 Switching Protocols`.
- **`Sec-WebSocket-Key` / `Sec-WebSocket-Accept`**: a random value and its hashed answer. They prove the server speaks WebSocket. They are **not** authentication or CSRF protection.
- **Origin header**: the browser sends the page's origin with the handshake. The server must check it, because **the Same-Origin Policy does not block cross-site WebSocket connections**.
- **Cookies are sent automatically** with the handshake, just like any request to that site.
- **Frames and opcodes**: text, binary, ping, pong, close. Client-to-server frames are masked (to protect proxies, not for secrecy).
- **Subprotocols** (`Sec-WebSocket-Protocol`): an agreed message format on top, such as STOMP or a custom JSON scheme.

## How it works

1. The browser runs `new WebSocket("wss://chat.example.test/ws")`.
2. It sends the upgrade request:

```http
GET /ws HTTP/1.1
Host: chat.example.test
Upgrade: websocket
Connection: Upgrade
Origin: https://chat.example.test
Sec-WebSocket-Version: 13
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Cookie: session=7f3a...
```

3. The server checks the cookie and origin, then answers:

```http
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

4. Now either side sends frames whenever it wants:

```json
→ {"action":"join","room":"general"}
← {"event":"message","from":"maria","text":"hello"}
```

5. Either side closes with a close frame.

## Worked example: watching a chat in the browser

1. Open a chat demo in a lab, press F12, go to **Network**, filter by **WS**.
2. Click the connection. The **Headers** tab shows the `101` handshake. The **Messages** tab shows every frame, with arrows for direction.
3. Send a message and watch a new frame appear. No new HTTP request is created, which is why the normal request list misses it.
4. In Burp, open **Proxy → WebSockets history** to see the same frames. Send one to Repeater and edit it.

## Attack scenarios

- **Cross-Site WebSocket Hijacking (CSWSH)**: an attacker's page opens a WebSocket to the victim site. The browser attaches the victim's cookie. If the server does not check `Origin` and has no token, the attacker's script reads the victim's private messages. This is CSRF with a two-way channel.
- **Injection in messages**: SQL, NoSQL or command injection through message fields, and **XSS** when a received message is inserted into the page as HTML.
- **Missing authorization per message**: the handshake checked login, but `{"action":"read","room":"admins"}` is never checked against the user's rights.
- **Handshake manipulation**: trusting headers like `X-Forwarded-For` during the upgrade to bypass IP limits.
- **Denial of service**: no limits on message size or rate.

## Common mistakes

- Treating `Sec-WebSocket-Key` as a security feature.
- Authenticating only at connection time and never again, so a logged-out or demoted user keeps access on an open socket.
- Using `ws://` on a public network.
- Assuming the Same-Origin Policy protects the socket.

## Defences

- Check the `Origin` header against an allowlist during the handshake.
- Use a per-session token (in the first message or handshake URL over `wss://`) in addition to cookies, or use `SameSite` cookies.
- Authorize **every** message action, not just the connection.
- Validate and encode message data exactly as you would form input. Insert received text with `textContent`, not `innerHTML`.
- Use `wss://` only. Limit message size, rate and idle time.
- Re-check sessions on sensitive actions and close sockets on logout.

## Practical exercises

1. In a lab app, find the WebSocket connection in DevTools and list every message type the client sends.
2. In Burp Repeater, change a room or user ID inside a message and see if the server checks your rights.
3. Complete the PortSwigger WebSocket labs, including the cross-site WebSocket hijacking lab.
4. Write two sentences on why CSWSH is possible even though the Same-Origin Policy exists.

## Revision questions

1. What status code does the server return to accept a WebSocket upgrade?
2. Why is `Sec-WebSocket-Key` not a security control?
3. What is cross-site WebSocket hijacking and which header check prevents it?
4. Why must authorization be checked per message, not only during the handshake?
5. How does XSS happen through WebSocket messages, and how do you prevent it?
