---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "UDP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 59,
  "prerequisites": [
    "tcp-ip-model"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tcp",
    "dns",
    "dhcp",
    "ports-and-sockets",
    "icmp",
    "ddos"
  ],
  "written": true,
  "commands": [
    "ss",
    "nc",
    "nmap",
    "tcpdump",
    "dig"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "labs": [
    "capture-dns-traffic"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 768: User Datagram Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc768",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: UDP Scan (-sU)",
      "url": "https://nmap.org/book/scan-methods-udp-scan.html",
      "kind": "official"
    },
    {
      "title": "RFC 9000: QUIC (a transport built on UDP)",
      "url": "https://www.rfc-editor.org/rfc/rfc9000",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

If TCP is registered mail, **UDP is throwing postcards**. No handshake, no tracking, no confirmation: you send and hope. That sounds bad, but it is fast and simple, which is perfect for DNS lookups, voice and video calls, games and streaming, where a late packet is useless anyway.

## Definition

UDP (User Datagram Protocol, RFC 768) is a connectionless transport protocol that sends independent datagrams between ports with only a small 8-byte header (source port, destination port, length, checksum). It provides no delivery guarantee, ordering or congestion control. Applications that need reliability build it themselves (as QUIC does for HTTP/3).

## Why it matters

- Critical services run on UDP: DNS (53), DHCP (67/68), NTP (123), SNMP (161), syslog (514), VPNs (WireGuard, IPsec NAT traversal), QUIC/HTTP3 (443).
- UDP services are **often forgotten in scans** because UDP scanning is slow, and some of them leak a lot of information (SNMP).
- Because the source address is not verified by a handshake, UDP is used for **reflection and amplification DDoS**.

## Core concepts

- **Connectionless**: each datagram stands alone.
- **No handshake → spoofable source**: a reply goes wherever the (possibly fake) source address says.
- **Amplification**: a small request causes a large response (DNS, NTP, memcached, CLDAP have been abused).
- **Scanning ambiguity**: no reply can mean open or filtered; ICMP port unreachable means closed.
- **Stateless firewalls**: track UDP "connections" by timers, not by handshakes.

## How it works

```bash
ss -uln                          # listening UDP sockets
dig @1.1.1.1 example.com A       # a DNS query over UDP
sudo tcpdump -n udp port 53
nc -u -v 192.168.56.10 161       # send to a UDP port (no handshake, so no "connected" proof)
```

How nmap reads UDP:

| Reply | Result |
|---|---|
| UDP response | open |
| ICMP port unreachable (type 3 code 3) | closed |
| other ICMP unreachable | filtered |
| nothing | open\|filtered |

```bash
sudo nmap -sU --top-ports 50 192.168.56.10
sudo nmap -sU -sV -p 53,123,161 192.168.56.10    # version probes help decide open vs filtered
```

## Worked example: a forgotten SNMP service

An internal test shows only ports 22 and 443 over TCP. A UDP scan adds:

```text
161/udp open  snmp  SNMPv1 server; public community string
```

With the default community string `public`, an SNMP query could list interfaces, routes, running processes and installed software. The TCP-only scan would have missed the most informative service on the host.

## Attack scenarios

- **Reflection/amplification DDoS** using spoofed sources and open UDP services.
- **Information disclosure** from SNMP, NTP or misconfigured DNS.
- **DNS spoofing and cache poisoning**, made easier by UDP's lack of a handshake.
- **UDP floods** against servers or game services.
- **Covert channels and exfiltration** over DNS.

## Common mistakes

- Skipping UDP scans in assessments.
- Leaving SNMP v1/v2c with default community strings.
- Running open resolvers or open NTP/memcached servers on the internet.

## Defences

- Expose only required UDP services, and filter at the firewall.
- Use SNMPv3 with authentication and encryption, or disable SNMP.
- Disable open recursion on DNS servers and rate-limit responses.
- Apply anti-spoofing (ingress filtering, BCP 38) at network edges.
- Monitor UDP traffic volumes and DNS query patterns.

## Practical exercises

1. Run `ss -uln` and identify each listening UDP service.
2. Capture a `dig` query and its answer and compare the headers with a TCP capture.
3. Scan a lab VM with `nmap -sU --top-ports 20` and explain each `open|filtered` result.

## Revision questions

1. What fields are in the UDP header?
2. Why can UDP be used for reflection attacks while TCP is much harder to abuse that way?
3. Why do UDP scans often show `open|filtered`?
4. Name five services that use UDP and their ports.
5. Why is SNMP over UDP a valuable finding in internal tests?
