---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "OSI model",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 48,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tcp-ip-model",
    "ethernet",
    "ipv4-and-ipv6",
    "tcp",
    "udp",
    "packet-analysis"
  ],
  "written": true,
  "commands": [
    "tcpdump",
    "tshark",
    "wireshark"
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
      "title": "Wireshark User's Guide",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/",
      "kind": "official"
    },
    {
      "title": "MDN Glossary: OSI model",
      "url": "https://developer.mozilla.org/en-US/docs/Glossary/OSI_model",
      "kind": "official"
    },
    {
      "title": "RFC 1122: Requirements for Internet Hosts, Communication Layers",
      "url": "https://www.rfc-editor.org/rfc/rfc1122",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Sending data across a network is like posting a parcel. You write a letter (the application data), put it in an envelope with a name (transport), add a street address (network), hand it to the local courier (data link), who drives it along a road (physical). The **OSI model** names these jobs as seven layers so engineers can say exactly where something happens or breaks.

## Definition

The Open Systems Interconnection (OSI) model is a seven-layer conceptual framework, published by ISO, that divides network communication into: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical. Real networks use the TCP/IP suite, but OSI layer numbers remain the common vocabulary ("a Layer 7 firewall", "a Layer 2 attack").

## Why it matters

- Troubleshooting: "Is it cable, IP, port or application?" follows the layers.
- Security: attacks and defences are described by layer (ARP spoofing at L2, IP spoofing at L3, SYN floods at L4, SQL injection at L7).
- Interviews: SOC and network roles nearly always ask about it.

## Core concepts

| # | Layer | Job | Unit | Examples | Example attack |
|---|---|---|---|---|---|
| 7 | Application | What the program says | data | HTTP, DNS, SMTP | SQLi, XSS |
| 6 | Presentation | Format, encoding, encryption | data | TLS (often placed here), JPEG | weak ciphers |
| 5 | Session | Conversation control | data | sessions, RPC | session hijacking |
| 4 | Transport | Process to process, ports | segment / datagram | TCP, UDP | SYN flood, port scan |
| 3 | Network | Host to host across networks | packet | IP, ICMP | IP spoofing, ICMP tunnelling |
| 2 | Data Link | Device to device on one link | frame | Ethernet, Wi-Fi, ARP | ARP spoofing, MAC flooding |
| 1 | Physical | Signals on the medium | bits | cables, radio | wiretapping, jamming |

- **Encapsulation**: each layer wraps the one above with its own header on the way down. The receiver unwraps on the way up.
- **PDU names**: data, segment, packet, frame, bits.
- A mnemonic from layer 7 down: "All People Seem To Need Data Processing".

## How it works

When your browser requests a page:

1. L7: browser builds `GET / HTTP/1.1`.
2. L6: TLS encrypts it.
3. L4: TCP adds source port 51514, destination port 443, sequence numbers.
4. L3: IP adds source 192.168.1.20, destination 93.184.216.34.
5. L2: Ethernet adds source and destination MAC (the router's MAC, not the web server's).
6. L1: the network card turns the frame into signals.

Every router removes the L2 frame and builds a new one for the next hop. The L3 packet stays the same end to end (except NAT and TTL).

## Worked example: seeing the layers in Wireshark

Capture one page load and click a packet. Wireshark's middle pane lists the layers top to bottom in reverse order:

```text
Frame 42: 74 bytes on wire                     ← L1 summary
Ethernet II, Src: aa:bb:.., Dst: 11:22:..      ← L2
Internet Protocol Version 4, Src: 192.168.1.20 ← L3
Transmission Control Protocol, Dst Port: 443   ← L4
Transport Layer Security                       ← L6/L7
```

## Attack scenarios

- L2: ARP spoofing, MAC flooding, VLAN hopping.
- L3: IP spoofing, route manipulation, ICMP redirects.
- L4: SYN floods, port scanning, TCP reset injection.
- L7: injection, authentication and logic flaws, HTTP floods.
A defence at one layer does not cover another: a network firewall that allows port 443 does nothing about SQL injection inside HTTPS.

## Common mistakes

- Thinking OSI is how the internet literally works (TCP/IP is).
- Mixing up which layer a device works at: switches L2, routers L3, WAFs L7.
- Forgetting that the destination MAC changes at every hop.

## Defences

Use defence in depth across layers: port security and dynamic ARP inspection (L2), ingress filtering and segmentation (L3), firewalls and SYN cookies (L4), TLS (L6), and secure coding plus WAFs (L7).

## Practical exercises

1. Capture a page load in Wireshark and identify each layer's header in one packet.
2. For ten attacks you know, write the OSI layer they target.
3. Explain encapsulation to a friend using the parcel analogy.

## Revision questions

1. Name the seven layers in order with one protocol each.
2. What is the PDU called at layers 2, 3 and 4?
3. Which layer do switches and routers mainly operate at?
4. Why does a network firewall allowing 443 not stop SQL injection?
5. Which header changes at each router hop, and which stays the same?
