---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "IPv4 and IPv6",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 52,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "public-and-private-ip",
    "subnetting-and-cidr",
    "default-gateway",
    "nat-and-pat",
    "icmp",
    "dhcp"
  ],
  "written": true,
  "commands": [
    "ip-addr",
    "ip-route",
    "ping",
    "ipcalc"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "labs": [
    "inspect-network-interfaces"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 791: Internet Protocol (IPv4)",
      "url": "https://www.rfc-editor.org/rfc/rfc791",
      "kind": "standard"
    },
    {
      "title": "RFC 8200: Internet Protocol, Version 6 (IPv6) Specification",
      "url": "https://www.rfc-editor.org/rfc/rfc8200",
      "kind": "standard"
    },
    {
      "title": "RFC 4291: IP Version 6 Addressing Architecture",
      "url": "https://www.rfc-editor.org/rfc/rfc4291",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

An IP address is a **postal address for a device on a network**. IPv4 addresses look like `192.168.1.20` and there are only about 4.3 billion of them, which ran out. IPv6 addresses look like `2001:db8:85a3::8a2e:370:7334` and there are enough for every grain of sand many times over. Today most networks run **both at the same time** (dual stack).

## Definition

The Internet Protocol (IP) delivers packets between hosts across networks. **IPv4** (RFC 791) uses 32-bit addresses written in dotted decimal. **IPv6** (RFC 8200) uses 128-bit addresses written as eight groups of hexadecimal, with a simplified header, built-in autoconfiguration and no need for NAT.

## Why it matters

- Every scan, firewall rule, log entry and investigation uses IP addresses.
- IPv6 is often enabled by default but **forgotten by defenders**: firewall rules and monitoring may cover IPv4 only.
- Recognising special ranges (private, loopback, link-local, metadata) is key for SSRF testing and log analysis.

## Core concepts

| | IPv4 | IPv6 |
|---|---|---|
| Size | 32 bits | 128 bits |
| Notation | `192.168.1.20` | `2001:db8::20` |
| Loopback | `127.0.0.1` | `::1` |
| Private / local | 10/8, 172.16/12, 192.168/16 | `fc00::/7` (ULA) |
| Link-local | `169.254.0.0/16` | `fe80::/10` |
| Address config | static or DHCP | SLAAC, DHCPv6 or static |
| Neighbour discovery | ARP | NDP (ICMPv6) |
| Broadcast | yes | no (multicast instead) |

- **IPv6 shortening**: drop leading zeros in a group, and replace one run of all-zero groups with `::`. `2001:0db8:0000:0000:0000:0000:0000:0001` → `2001:db8::1`.
- **TTL / Hop Limit**: decreases at each router. Stops loops and powers traceroute.
- **Header fields to know**: source, destination, protocol (6 TCP, 17 UDP, 1 ICMP), TTL.

## How it works

```bash
ip -4 addr show          # IPv4 addresses
ip -6 addr show          # IPv6 addresses (note the fe80:: link-local one)
ip route                 # IPv4 routes
ip -6 route              # IPv6 routes
ping -c 2 1.1.1.1
ping -6 -c 2 2606:4700:4700::1111
```

Every IPv6 interface automatically has a link-local `fe80::` address even when no IPv6 network exists, so it is "on" more often than people think.

## Worked example: why IPv6 matters in a test

A server's firewall blocks SSH on IPv4. During an authorised internal test you notice it also has a global IPv6 address:

```bash
nmap -6 -p 22 2001:db8:10::25
```

Port 22 is open over IPv6 because the firewall rules were written only for IPv4. The service was exposed all along.

## Attack scenarios

- **Bypassing IPv4-only firewall rules** through IPv6.
- **Rogue router advertisements** in IPv6 networks to become a man-in-the-middle.
- **IP spoofing** in UDP-based attacks and reflection DDoS.
- **SSRF to special addresses**: `127.0.0.1`, `169.254.169.254` (cloud metadata), `[::1]`, and alternate IPv4 notations (`2130706433`, `0x7f000001`).

## Common mistakes

- Disabling IPv6 checks in monitoring while hosts still run it.
- Forgetting that one IPv4 address can be written several ways, which defeats naive blocklists.
- Assuming an IP address identifies one person (NAT, shared networks, VPNs).

## Defences

- Apply firewall rules and monitoring to both IPv4 and IPv6, or disable IPv6 deliberately where unused.
- Enable RA Guard and DHCPv6 protections on switches.
- Ingress and egress filtering against spoofed source addresses.
- In SSRF defences, resolve and validate the final IP, covering all notations and both versions.

## Practical exercises

1. List all IPv4 and IPv6 addresses on your machine and classify each (loopback, link-local, private, global).
2. Shorten three long IPv6 addresses by hand.
3. Use `ipcalc 192.168.10.77/26` and explain each line of output.

## Revision questions

1. How many bits are in IPv4 and IPv6 addresses?
2. What are the IPv6 equivalents of IPv4 loopback and link-local?
3. Why is IPv6 sometimes a blind spot for defenders?
4. What replaces ARP in IPv6?
5. Name three ways to write `127.0.0.1` that a weak SSRF filter might miss.
