---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "Internet architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 124,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dns",
    "tcp-three-way-handshake",
    "http",
    "tls"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "wireshark",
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
      "title": "MDN: How the Internet works",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work",
      "kind": "official"
    },
    {
      "title": "RFC 1122: Requirements for Internet Hosts",
      "url": "https://www.rfc-editor.org/rfc/rfc1122",
      "kind": "standard"
    },
    {
      "title": "NIST SP 800-82 (network concepts context)",
      "url": "https://csrc.nist.gov/pubs/sp/800/82/r3/final",
      "kind": "standard"
    }
  ]
}
---
## In plain words

The internet is a huge set of networks joined together. Your message is cut into small **packets**, each carries an address, and routers pass them along from network to network until they arrive. Layers split the job: one layer moves bits, another finds the path, another makes the delivery reliable, another speaks HTTP.

## Definition

Internet architecture is the layered design of networks, addressing, routing and protocols (link, IP, TCP/UDP, application) that lets independent networks exchange data.

## Why it matters

Each layer has its own attacks and defences. Knowing where a protocol lives tells you what an attacker on the path can see, and what scanners like Nmap and Wireshark show you.

## Core concepts

- **Layers** (TCP/IP model): Link (Ethernet, Wi-Fi), Internet (IP), Transport (TCP, UDP), Application (HTTP, DNS, SSH).
- **IP address**: where a device is; **port**: which service on it.
- **DNS**: turns names into IP addresses.
- **Routing**: routers forward packets using tables; the path may cross many networks (ISPs).
- **NAT**: many devices share one public IP.
- **Encapsulation**: each layer wraps the one above in its own header.

## How it works

```text
Application:  GET / HTTP/1.1 ...
Transport:    TCP  src 51544 -> dst 443
Internet:     IP   203.0.113.5 -> 198.51.100.20
Link:         Ethernet frame to the next hop
```

You can trace the path:

```bash
traceroute shop.example.test      # Linux/macOS (tracert on Windows)
```

## Worked example: who can see what?

You visit `http://shop.example.test` (no TLS) on café Wi-Fi.

- The Wi-Fi owner sees: your IP, the destination IP, the DNS name, the full HTTP request, including cookies.
- With `https://`, they still see IPs and usually the hostname, but not the path, cookies or body.

This is why TLS matters, and why DNS privacy and VPNs are separate topics.

## Attack scenarios

- Sniffing on shared networks.
- ARP spoofing and rogue access points (link layer).
- IP spoofing and DDoS (internet and transport layers).
- DNS poisoning.
- Port scanning of exposed services.

## Common mistakes

- Thinking HTTPS hides everything.
- Forgetting that routers and ISPs are untrusted.

## Defences

- Encrypt with TLS, VPN where needed.
- Segment networks and filter with firewalls.
- Use DNSSEC and secure resolvers where possible.

## Practical exercises

1. Run `traceroute` to a site and count the hops.
2. Capture one HTTP request in Wireshark on a lab network and find each layer's header.

## Revision questions

1. Name the four TCP/IP layers.
2. What do an IP address and a port identify?
3. What is encapsulation?
4. What can an on-path observer see over HTTPS?
5. What does NAT do?
