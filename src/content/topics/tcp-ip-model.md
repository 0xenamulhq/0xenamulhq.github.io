---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "TCP/IP model",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 49,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "osi-model",
    "tcp",
    "udp",
    "ipv4-and-ipv6",
    "ethernet",
    "packet-analysis"
  ],
  "written": true,
  "commands": [
    "ip-addr",
    "ss",
    "tcpdump"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 1122: Requirements for Internet Hosts, Communication Layers",
      "url": "https://www.rfc-editor.org/rfc/rfc1122",
      "kind": "standard"
    },
    {
      "title": "RFC 791: Internet Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc791",
      "kind": "standard"
    },
    {
      "title": "Wireshark User's Guide",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

OSI is the textbook map with seven floors. **TCP/IP is the building people actually live in**: four layers that describe how the internet really works. When you configure a server, capture traffic or scan ports, you are working with TCP/IP.

## Definition

The TCP/IP model (Internet protocol suite) is the layered architecture of the internet, defined through RFCs such as RFC 1122. It has four layers: **Link** (network access), **Internet**, **Transport** and **Application**. Some books show five by splitting Link into Data Link and Physical.

## Why it matters

Every tool you use as a tester or analyst speaks in these layers: `ip` configures the Internet layer, `ss` shows Transport-layer sockets, Wireshark dissects all four. Knowing which layer a protocol sits at tells you what information it can and cannot see or protect.

## Core concepts

| TCP/IP layer | OSI equivalent | Protocols | Addressing |
|---|---|---|---|
| Application | 5, 6, 7 | HTTP, DNS, SSH, SMTP, TLS | names, URLs |
| Transport | 4 | TCP, UDP (QUIC runs over UDP) | port numbers |
| Internet | 3 | IPv4, IPv6, ICMP | IP addresses |
| Link | 1, 2 | Ethernet, Wi-Fi, ARP | MAC addresses |

- **End-to-end principle**: intelligence lives at the hosts. Routers mainly forward packets.
- **Best effort**: IP does not guarantee delivery. TCP adds reliability where needed.
- **Each layer has its own address**: MAC (local link), IP (host), port (process).

## How it works

Following a DNS query from your laptop:

```text
Application: DNS query "A example.com"
Transport:   UDP src 53211 → dst 53
Internet:    IP 192.168.1.20 → 1.1.1.1
Link:        Ethernet laptop MAC → router MAC
```

Seeing the layers on Linux:

```bash
ip addr show          # Link and Internet: interfaces, MAC and IP addresses
ip route              # Internet: where packets go next
ss -tuln              # Transport: listening TCP/UDP ports
sudo tcpdump -i eth0 -n port 53   # all layers of DNS traffic
```

## Worked example: where does the problem sit?

A website will not load. Work up the layers:

1. **Link**: `ip link` shows the interface `UP`? Wi-Fi connected?
2. **Internet**: `ping 1.1.1.1` works? `ip route` has a default route?
3. **Application (DNS)**: `dig example.com` returns an address?
4. **Transport**: `nc -vz example.com 443` connects?
5. **Application (HTTP)**: `curl -I https://example.com` returns a status?

The first failing step tells you the layer and narrows the cause.

## Attack scenarios

- Link: ARP spoofing, rogue Wi-Fi access points.
- Internet: IP spoofing, ICMP-based reconnaissance and tunnelling.
- Transport: port scanning, SYN floods, session hijacking without encryption.
- Application: everything from DNS spoofing to web vulnerabilities.

## Common mistakes

- Placing TLS at the Transport layer in the TCP/IP model (it runs above TCP, inside the Application layer).
- Assuming IP gives reliability.
- Forgetting that ports identify processes, not machines.

## Defences

Protect each layer: switch security and WPA3 at Link, filtering and segmentation at Internet, firewalls and rate limits at Transport, and encryption plus secure code at Application.

## Practical exercises

1. Run the five troubleshooting commands above on your own machine and note what each layer shows.
2. Capture a DNS query with tcpdump and label each header with its TCP/IP layer.
3. Map ten protocols you know onto the four layers.

## Revision questions

1. Name the four TCP/IP layers and their OSI equivalents.
2. Which addressing scheme does each layer use?
3. Where does TLS fit in the TCP/IP model?
4. What does "best effort" mean for IP?
5. In what order would you troubleshoot a failing web request, and why?
