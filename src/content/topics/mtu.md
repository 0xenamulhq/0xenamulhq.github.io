---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "MTU",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 74,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "packet-fragmentation",
    "icmp",
    "vpn",
    "ethernet",
    "network-troubleshooting"
  ],
  "written": true,
  "commands": [
    "ip-link",
    "ping",
    "tracepath"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "infrastructure-security-engineer"
  ],
  "references": [
    {
      "title": "RFC 1191: Path MTU Discovery",
      "url": "https://www.rfc-editor.org/rfc/rfc1191",
      "kind": "standard"
    },
    {
      "title": "RFC 8201: Path MTU Discovery for IP version 6",
      "url": "https://www.rfc-editor.org/rfc/rfc8201",
      "kind": "standard"
    },
    {
      "title": "man7.org: tracepath(8)",
      "url": "https://man7.org/linux/man-pages/man8/tracepath.8.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

MTU is the **largest box a network link will carry**. On normal Ethernet the box holds 1500 bytes of IP packet. If a packet is bigger than a link along the way allows, it must be cut up (fragmented) or the sender must be told to use smaller boxes. When that "too big" message is blocked, you get a strange problem: small things work, big things hang.

## Definition

The Maximum Transmission Unit (MTU) is the largest IP packet size, in bytes, that a link can carry without fragmentation. **Path MTU** is the smallest MTU on the whole path. Path MTU Discovery (RFC 1191 for IPv4, RFC 8201 for IPv6) finds it using ICMP "fragmentation needed" / "packet too big" messages. TCP's **MSS** (Maximum Segment Size) is the MTU minus IP and TCP headers (1460 on standard Ethernet with IPv4).

## Why it matters

- Tunnels (VPN, GRE, VXLAN) add headers and lower the effective MTU, a frequent cause of "the VPN connects but websites hang".
- Blocking all ICMP breaks Path MTU Discovery, a classic self-inflicted outage.
- Size and fragmentation tricks have been used to evade IDS and firewalls.

## Core concepts

- **Typical values**: Ethernet 1500, jumbo frames about 9000, PPPoE 1492, many VPN tunnels about 1400 to 1420, IPv6 minimum link MTU 1280.
- **DF bit** (Don't Fragment): set on most modern IPv4 traffic to enable Path MTU Discovery.
- **PMTUD black hole**: big packets are dropped and the ICMP message that would explain why is filtered.
- **MSS clamping**: routers rewrite TCP MSS in SYN packets to fit the tunnel.

## How it works

```bash
ip link show eth0 | grep mtu
ping -M do -s 1472 -c 2 1.1.1.1    # 1472 + 8 ICMP + 20 IP = 1500, DF set
ping -M do -s 1473 -c 2 1.1.1.1    # one byte too big → "message too long" locally
tracepath -n 1.1.1.1               # shows pmtu per hop
```

Windows equivalent: `ping -f -l 1472 1.1.1.1`.

## Worked example: finding a VPN MTU problem

Over a VPN, small pages load but large downloads stall.

1. `ping -M do -s 1472 target` fails; `-s 1372` works.
2. Increase until it fails: the largest working payload is 1392 → path MTU 1420.
3. Set the tunnel interface MTU to 1420 (or enable MSS clamping on the VPN gateway).
4. Ensure ICMP type 3 code 4 (IPv4) and ICMPv6 "packet too big" are allowed through firewalls.

## Attack scenarios

- Evasion using fragmentation or unusual sizes to split signatures across packets.
- Denial of service through forged "packet too big" messages that reduce MTU drastically (mitigated in modern stacks).
- Covert data in padding of maximum-size packets (rare).

## Common mistakes

- Blocking all ICMP at firewalls.
- Forgetting tunnel overhead when designing VPNs.
- Mixing jumbo and standard frames on the same segment.

## Defences

- Allow the ICMP messages required for PMTUD.
- Use MSS clamping on tunnel endpoints.
- Configure IDS/IPS to reassemble packets before inspection.
- Document MTU across links and tunnels.

## Practical exercises

1. Find your path MTU to a public host with the ping method above.
2. Run `tracepath` to the same host and compare.
3. Connect to a lab VPN and measure the MTU through the tunnel.

## Revision questions

1. What is the standard Ethernet MTU and the TCP MSS that goes with it (IPv4)?
2. Why does blocking all ICMP cause a PMTUD black hole?
3. Why do VPN tunnels reduce the effective MTU?
4. What does the DF bit do?
5. What is the minimum MTU every IPv6 link must support?
