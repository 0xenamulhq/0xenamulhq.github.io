---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "Sockets",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 94,
  "prerequisites": [
    "ports-and-sockets"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "client-server-architecture",
    "tcp",
    "linux-networking",
    "multithreading"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nc",
    "ss"
  ],
  "tools": [],
  "references": [
    {
      "title": "Python socket HOWTO",
      "url": "https://docs.python.org/3/howto/sockets.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A socket is a programmer's endpoint for network communication: connect, send, receive, close.

## Definition

Operating-system API for network communication over TCP/UDP with addresses and ports, in client and server roles.

## Why it matters

Understanding sockets explains scanners, proxies, reverse connections and network service bugs.

## Core concepts

- **TCP vs UDP sockets**.
- **Bind, listen, accept, connect**.
- **Blocking vs non-blocking**.
- **Ports and interfaces**.
- **TLS wrapping**.

## How it works

1. Server binds and listens.
2. Client connects.
3. Both read and write.
4. Close frees the connection.

## Worked example

Write a 15-line Python echo server and connect with `nc` to see raw bytes.

## Attack scenarios

Services bound to all interfaces, unauthenticated protocols and malformed input handling bugs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Bind only where needed, authenticate, validate framing, use TLS.

## Revision questions

- What do bind and listen do?
- Why bind to 127.0.0.1?
