---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "Subnetting and CIDR",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 54,
  "prerequisites": [
    "ipv4-and-ipv6"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ipv4-and-ipv6",
    "public-and-private-ip",
    "default-gateway",
    "routing",
    "network-segmentation",
    "vlan"
  ],
  "written": true,
  "commands": [
    "ipcalc",
    "ip-addr",
    "ip-route",
    "nmap"
  ],
  "tools": [
    "nmap"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "firewall-engineer"
  ],
  "references": [
    {
      "title": "RFC 4632: Classless Inter-domain Routing (CIDR)",
      "url": "https://www.rfc-editor.org/rfc/rfc4632",
      "kind": "standard"
    },
    {
      "title": "RFC 950: Internet Standard Subnetting Procedure",
      "url": "https://www.rfc-editor.org/rfc/rfc950",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: Target Specification",
      "url": "https://nmap.org/book/man-target-specification.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

An IP address has two parts: the **street** (network) and the **house number** (host). Subnetting decides where that split is. CIDR notation writes it as a slash: `192.168.10.0/24` means "the first 24 bits are the street, the last 8 are house numbers", which gives 256 addresses on that street. Bigger slash number = smaller network.

## Definition

Subnetting divides an IP network into smaller networks by extending the network prefix. CIDR (Classless Inter-Domain Routing, RFC 4632) expresses the prefix length as `/n`, replacing the old class A/B/C system. A subnet mask is the same idea in dotted form (`/24` = `255.255.255.0`).

## Why it matters

- Pentest scopes and firewall rules are written in CIDR. Misreading `/23` as `/24` means testing half (or double) the hosts.
- Network segmentation for security is built from subnets.
- Analysts must quickly tell whether two IPs are on the same subnet.

## Core concepts

- **Addresses in a subnet** = 2^(32 − prefix). Usable IPv4 hosts = that minus 2 (network and broadcast), except `/31` and `/32`.
- **Network address**: all host bits 0. **Broadcast**: all host bits 1.
- **Common prefixes**:

| CIDR | Mask | Addresses | Usable hosts |
|---|---|---|---|
| /32 | 255.255.255.255 | 1 | 1 host route |
| /30 | 255.255.255.252 | 4 | 2 |
| /28 | 255.255.255.240 | 16 | 14 |
| /26 | 255.255.255.192 | 64 | 62 |
| /24 | 255.255.255.0 | 256 | 254 |
| /23 | 255.255.254.0 | 512 | 510 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |

- **Block size trick**: in the interesting octet, block size = 256 − mask value. For `/26` the mask octet is 192, block size 64, so subnets start at .0, .64, .128, .192.
- **IPv6**: subnets are almost always `/64`. Sites often get a `/48` or `/56`.

## How it works

Which subnet is `192.168.10.77/26` in?

1. `/26` → mask `255.255.255.192` → block size 64.
2. 77 falls between 64 and 127.
3. Network `192.168.10.64`, broadcast `192.168.10.127`, hosts `.65` to `.126`.

Check with a tool:

```bash
ipcalc 192.168.10.77/26
```

Scanning a CIDR range in an authorised internal test:

```bash
nmap -sn 10.10.20.0/24        # host discovery only, 256 addresses
nmap -sL 10.10.20.0/23 | tail -3   # list the targets without scanning, to check the scope size
```

## Worked example: splitting a network for security

You have `10.20.0.0/24` and want four separate segments (users, servers, guests, management):

- `/24` split into 4 → borrow 2 bits → `/26` each (64 addresses).
- Users `10.20.0.0/26`, Servers `10.20.0.64/26`, Guests `10.20.0.128/26`, Management `10.20.0.192/26`.
- Firewall rules can now say "Guests (10.20.0.128/26) may not reach Management (10.20.0.192/26)".

## Attack scenarios

- Over-broad firewall rules (`10.0.0.0/8` allowed) giving attackers far more reach than intended.
- Scope mistakes during testing, scanning systems outside the agreement.
- Flat networks (one big subnet) letting an attacker on one laptop reach every server directly.

## Common mistakes

- Forgetting network and broadcast addresses when counting hosts.
- Assuming every `/24` starts at `.0` in the same octet as the host (it does, but `/23` and `/25` do not behave the way people guess).
- Writing allow rules as broad as possible "to make it work".

## Defences

- Design subnets around trust zones, not convenience.
- Write firewall rules with the smallest CIDR that works.
- Double-check scope CIDRs with `nmap -sL` before any scan.

## Practical exercises

1. For `172.16.45.200/20`, find network, broadcast and usable range by hand, then check with ipcalc.
2. Split `192.168.50.0/24` into eight equal subnets and list them.
3. Count how many hosts `nmap -sL 10.0.0.0/22` would target.

## Revision questions

1. How many usable hosts are in a `/27`?
2. What mask is `/22` in dotted decimal?
3. What are the network and broadcast addresses of `10.1.1.130/25`?
4. Why should firewall rules use the smallest possible CIDR?
5. What prefix length is standard for IPv6 LAN subnets?
