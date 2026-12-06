---
{
  "domain": "b15-cryptography",
  "subject": "PKI and TLS",
  "title": "TLS handshake",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 410,
  "prerequisites": [
    "key-exchange",
    "certificates"
  ],
  "subtopics": [
    {
      "id": "clienthello-and-serverhello",
      "title": "ClientHello and ServerHello"
    },
    {
      "id": "key-exchange",
      "title": "Key exchange"
    },
    {
      "id": "certificate-verification",
      "title": "Certificate verification"
    }
  ],
  "alsoIn": [],
  "related": [
    "key-exchange",
    "certificates"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "openssl",
    "curl"
  ],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "RFC 8446: TLS 1.3",
      "url": "https://www.rfc-editor.org/rfc/rfc8446",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

The TLS handshake is the few milliseconds of negotiation where two parties who've never met agree on a cipher, authenticate the server's identity, and derive a shared session key — all before a single byte of your actual traffic is sent.

## Definition

The protocol exchange that establishes a secure TLS connection: negotiating protocol version and cipher suite, authenticating the server (and optionally the client) via certificates, and deriving a shared symmetric session key via key exchange.

## Why it matters

Nearly every real-world 'TLS vulnerability' headline (downgrade attacks, weak cipher negotiation, certificate validation bypass) is actually a handshake-stage failure, which is why understanding this exchange step by step matters more for a security review than understanding AES internals.

## Core concepts

- **ClientHello and ServerHello**: the client proposes supported versions/ciphers; the server picks one and responds, beginning negotiation.
- **Certificate verification**: the server (and in mutual TLS, the client) presents a certificate, validated via PKI as covered in the certificates topic.
- **Key exchange**: TLS 1.3 uses (EC)DHE exclusively for forward secrecy, deriving the session's symmetric keys without ever transmitting them.
- **Downgrade protection**: TLS 1.3 includes specific mechanisms to detect and reject an attacker trying to force negotiation down to a weaker, older protocol version.
- **0-RTT in TLS 1.3**: a performance optimization allowing some data to be sent before the handshake fully completes, with specific replay-risk tradeoffs worth knowing about.

## How it works

1. Client sends ClientHello: supported TLS versions, cipher suites, and a random value.
2. Server responds with ServerHello (chosen version/cipher), its certificate, and its own key-exchange contribution.
3. Client validates the certificate chain, and both sides complete the key exchange to derive a shared session key.
4. Both sides send a Finished message (encrypted under the new session key) confirming the handshake succeeded; application data follows.

## Worked example

Run `openssl s_client -connect example.com:443 -tls1_3` against a real site and read the handshake output, identifying the negotiated cipher suite and the certificate chain presented.

## Attack scenarios

A client library that accepts a ServerHello proposing TLS 1.0 from a server that actually supports TLS 1.3, with no downgrade-detection check, is exactly the condition a protocol-downgrade attack exploits to force weaker, more attackable cryptography onto the connection.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Disable support for deprecated TLS versions entirely, ensure downgrade-protection mechanisms are active (default in modern libraries), and keep certificate validation logic (chain, hostname, revocation) fully enabled, never bypassed for convenience.

## Revision questions

- What does ClientHello/ServerHello actually negotiate?
- Why does TLS 1.3 require forward-secret key exchange rather than allowing static RSA key exchange?
- What's the security tradeoff TLS 1.3's 0-RTT mode introduces?
