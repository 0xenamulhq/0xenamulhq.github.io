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
  "depth": "standard"
}
---
## In plain words

WebSockets keep a two-way connection open so a page can push and receive messages live (chat, trading, games). Because they sit outside normal request/response habits, developers often forget to protect them the same way.

## Definition

WebSocket vulnerabilities are flaws in handshake validation, message handling and authorisation of WebSocket connections, including cross-site WebSocket hijacking, injection through messages and missing per-message access control.

## Why it matters

Real-time features often carry sensitive data and actions, and legacy security controls (CSRF tokens, input filters) may not apply to them.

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

## Revision questions

- What is CSWSH?
- Why authorise each message?
