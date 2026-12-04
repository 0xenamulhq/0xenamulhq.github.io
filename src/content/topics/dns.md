---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "DNS",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 63,
  "prerequisites": [
    "udp"
  ],
  "subtopics": [
    {
      "id": "record-types",
      "title": "Record types"
    },
    {
      "id": "resolution-process",
      "title": "Resolution process"
    },
    {
      "id": "caching",
      "title": "Caching"
    }
  ],
  "alsoIn": [],
  "related": [
    "udp",
    "dns-enumeration",
    "subdomain-discovery"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "dig",
    "nmap"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "soc-analyst",
    "network-penetration-tester",
    "security-analyst"
  ],
  "references": [
    {
      "title": "RFC 1035: Domain names, implementation and specification",
      "url": "https://www.rfc-editor.org/rfc/rfc1035",
      "kind": "standard"
    },
    {
      "title": "MDN: DNS glossary entry",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/DNS",
      "kind": "official"
    }
  ]
}
---
## Definition

The Domain Name System (DNS) is the distributed directory that turns names such as `example.test` into the records computers need, most often IP addresses.

## Why it matters

Nearly every connection starts with a DNS lookup. Attackers abuse it for redirection and data theft, defenders read it for early signs of compromise, and testers use it to discover what an organisation exposes.

## Core concepts

- **Resolver**: the server your device asks (often your router or an ISP or company server).
- **Authoritative server**: the server that holds the real records for a zone.
- **Record types**: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (name servers), TXT (free text such as SPF), PTR (reverse lookup).
- **TTL**: how many seconds a cached answer may be reused.
- **Recursion and caching**: resolvers do the work of asking several servers and remember the result.

## How it works

1. The application asks the local resolver for `www.example.test`.
2. If it has no cached answer, the resolver asks a root server, which points to the `.test` servers, which point to the authoritative server for `example.test`.
3. The authoritative server returns the record. The resolver caches it for the TTL and returns it to the application.

Most queries use UDP port 53. TCP is used for large answers and zone transfers. Encrypted transports such as DNS over HTTPS and DNS over TLS hide queries from the local network.

```text
$ dig example.test A +noall +answer
example.test.   300  IN  A  192.0.2.10
```

## Attack scenarios

- **Cache poisoning or spoofing**: a forged answer is accepted by a resolver, sending users to the wrong address.
- **DNS tunnelling**: data is hidden inside queries and answers to leave a network or to control malware.
- **Zone transfer exposure**: a misconfigured server hands the entire zone to anyone who asks, revealing internal host names.
- **Subdomain takeover**: a DNS record points to a service that no longer exists and someone else claims it.
- **Amplification**: small spoofed queries produce large answers aimed at a victim.

## Defences

- Authoritative servers allow zone transfers only to named secondary servers.
- DNSSEC signs records so tampering can be detected; resolvers should validate it.
- Remove dangling records when a service is retired.
- Monitor for unusually long or frequent queries and for newly registered or odd domains.
- Disable open recursion on servers that should not answer the world.

## Practical exercises

1. With `dig`, look up the A, MX, NS and TXT records of a domain you own and explain each.
2. Capture a lookup in Wireshark and find the query and the answer.

## Revision questions

1. What is the difference between a resolver and an authoritative server?
2. Why can a short TTL help during an incident but also increase load?
3. How would you notice DNS tunnelling in logs?
