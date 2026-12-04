---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "TCP three-way handshake",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 60,
  "prerequisites": [
    "tcp"
  ],
  "subtopics": [
    {
      "id": "syn",
      "title": "SYN"
    },
    {
      "id": "syn-ack",
      "title": "SYN-ACK"
    },
    {
      "id": "ack",
      "title": "ACK"
    }
  ],
  "alsoIn": [],
  "related": [
    "tcp",
    "ports-and-sockets",
    "tcp-flags"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "nmap",
    "nc",
    "ss",
    "ping"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "roles": [
    "soc-analyst",
    "network-penetration-tester",
    "security-analyst"
  ],
  "references": [
    {
      "title": "RFC 9293: Transmission Control Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc9293",
      "kind": "standard"
    },
    {
      "title": "Wireshark documentation",
      "url": "https://www.wireshark.org/docs/",
      "kind": "official"
    }
  ]
}
---
## Definition

The TCP three-way handshake is the exchange of three segments that sets up a TCP connection before any application data is sent. The two sides agree that they are both reachable and choose starting sequence numbers.

## Why it matters

Almost every web, SSH and database connection starts this way. Port scanners, firewalls, load balancers and intrusion detection all reason about the handshake, so it is the foundation for reading packet captures and understanding scan results.

## Core concepts

- **SYN**: "I want to open a connection" and my starting sequence number is X.
- **SYN-ACK**: "I agree", with my own starting sequence number Y, and I acknowledge X+1.
- **ACK**: "I received Y", acknowledging Y+1. The connection is now established.
- **Sequence numbers** let each side order bytes and detect loss. They start at an initial value rather than zero.
- **Connection states** such as LISTEN, SYN_SENT, SYN_RECEIVED and ESTABLISHED describe where each side is.

## How it works

1. The client sends a segment with only the SYN flag set and enters SYN_SENT.
2. A server with a process listening on that port replies with SYN and ACK set and enters SYN_RECEIVED.
3. The client replies with ACK and both sides are ESTABLISHED.

If nothing listens on the port, the server answers the first SYN with a reset (RST), which the client sees as "connection refused". If a firewall silently drops the SYN, the client gets no answer and the connection attempt times out. This difference is how scanners tell closed ports from filtered ones.

In a capture, the first three packets of a flow look like this:

```text
10.0.0.5:51322 -> 10.0.0.9:443  [SYN]      seq=1000
10.0.0.9:443  -> 10.0.0.5:51322 [SYN, ACK] seq=5000 ack=1001
10.0.0.5:51322 -> 10.0.0.9:443  [ACK]      seq=1001 ack=5001
```

## Attack scenarios

- **SYN flood**: an attacker sends many SYN segments and never completes the handshake, filling the server's table of half-open connections so real users cannot connect.
- **Scanning**: a SYN (half-open) scan sends only the first segment and reads the answer. A connect scan completes the handshake. Both are used to map exposed services on systems you are authorised to test.
- **Sequence prediction**: if initial sequence numbers are guessable, an off-path attacker may be able to inject data. Modern systems randomise them.

## Defences

- SYN cookies and larger or smarter backlog handling on servers.
- Rate limiting and upstream DDoS protection.
- Randomised initial sequence numbers (default on current operating systems).
- Firewalls that only expose the ports a service needs, and monitoring for many half-open connections.

## Practical exercises

1. In your own lab, capture traffic in Wireshark while running `nc -vz` against a listening and a closed port, and find the SYN, SYN-ACK and RST packets.
2. Use `ss -tan` while connecting to see the states change.

## Revision questions

1. What does each of the three segments carry, and why is a third message needed?
2. How does a closed port behave differently from a filtered port?
3. Why does a SYN flood fill the server even though the attacker never sends data?
