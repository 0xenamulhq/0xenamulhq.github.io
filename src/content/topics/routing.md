---
{
  "domain": "b3-computer-networking",
  "subject": "Switching and routing",
  "title": "Routing",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 68,
  "prerequisites": [
    "ipv4-and-ipv6"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "static-and-dynamic-routing",
    "default-gateway",
    "subnetting-and-cidr",
    "nat-and-pat",
    "network-troubleshooting"
  ],
  "written": true,
  "commands": [
    "ip-route",
    "traceroute",
    "mtr",
    "tracert"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "network-security-architect"
  ],
  "references": [
    {
      "title": "RFC 1812: Requirements for IP Version 4 Routers",
      "url": "https://www.rfc-editor.org/rfc/rfc1812",
      "kind": "standard"
    },
    {
      "title": "man7.org: ip-route(8)",
      "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html",
      "kind": "official"
    },
    {
      "title": "RFC 4632: CIDR (longest-prefix matching)",
      "url": "https://www.rfc-editor.org/rfc/rfc4632",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Routing is **choosing the next road at each junction**. No router knows the whole journey. Each one looks at the destination address, checks its table of "for these addresses, go that way", and passes the packet to the next router. Hop by hop, the packet crosses the internet.

## Definition

Routing is the process by which hosts and routers select the next hop for an IP packet, using a **routing table** of destination prefixes, next-hop addresses and outgoing interfaces. Selection uses **longest-prefix match**, then route preference (administrative distance) and metric.

## Why it matters

- Every pivot during an internal test is a routing question: "which networks can this compromised host reach?"
- Route tables reveal internal networks during post-exploitation and incident response.
- Routing attacks (route injection, BGP hijacks) can redirect traffic at large scale.

## Core concepts

- **Routing table entry**: prefix, next hop, interface, metric, source (connected, static, dynamic).
- **Longest-prefix match**: `10.1.2.0/24` beats `10.0.0.0/8` beats `0.0.0.0/0`.
- **Connected routes**: subnets on the router's own interfaces.
- **TTL decrement**: each hop reduces TTL; at zero the packet is dropped with ICMP time exceeded.
- **Forwarding vs routing**: routing builds the table; forwarding uses it per packet.
- **Asymmetric routing**: the return path may differ, which can confuse stateful firewalls.

## How it works

```bash
ip route
# default via 10.0.0.1 dev eth0
# 10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.15
# 172.16.50.0/24 via 10.0.0.254 dev eth0

ip route get 172.16.50.9     # → via 10.0.0.254
ip route get 8.8.8.8         # → via 10.0.0.1 (default)
traceroute -n 172.16.50.9
```

Windows: `route print`, `tracert`.

The `172.16.50.0/24 via 10.0.0.254` line tells you there is another internal network reachable through a second router. During an authorised test, that is a pivot target you would not have known about from the host's own IP.

## Worked example: following a packet

Host `10.0.0.15` → `172.16.50.9`:

1. Host table: longest match `172.16.50.0/24 via 10.0.0.254`. ARP for `.254`, send frame.
2. Router `.254` table: `172.16.50.0/24` directly connected on interface eth1. ARP for `172.16.50.9`, deliver.
3. Reply uses `172.16.50.9`'s default gateway. If that gateway is not `.254`, the path is asymmetric.

## Attack scenarios

- **Pivoting** through a dual-homed or routing-enabled compromised host.
- **Route injection** by rogue routers speaking unauthenticated routing protocols.
- **BGP hijacking** at internet scale (announcing someone else's prefixes).
- **ICMP redirect abuse** to change a host's route.
- **Enumerating** internal networks from route tables after compromise.

## Common mistakes

- Enabling IP forwarding on hosts that should not route.
- Overly broad static routes.
- Forgetting the return route, so "it can't connect" really means "the reply has no route back".

## Defences

- Disable IP forwarding on end hosts; reject ICMP redirects.
- Authenticate dynamic routing protocols and filter routes at boundaries.
- RPKI and prefix filtering for BGP.
- Segment with firewalls between routed zones, not just routers.

## Practical exercises

1. Run `ip route` and `ip route get` for three destinations and explain each choice.
2. Build a three-VM lab with a Linux router between two subnets and make them communicate.
3. Read a traceroute to a website and identify where your ISP's network ends.

## Revision questions

1. What is longest-prefix match?
2. What fields does a routing table entry contain?
3. How can a route table on a compromised host help an attacker?
4. What is asymmetric routing and why can it break stateful firewalls?
5. Name two attacks against routing.
