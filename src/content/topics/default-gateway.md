---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "Default gateway",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 55,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "routing",
    "subnetting-and-cidr",
    "arp",
    "dhcp",
    "nat-and-pat"
  ],
  "written": true,
  "commands": [
    "ip-route",
    "ip-neigh",
    "traceroute",
    "ping"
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
      "title": "man7.org: ip-route(8)",
      "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: route command",
      "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008",
      "kind": "official"
    },
    {
      "title": "RFC 1122: Requirements for Internet Hosts",
      "url": "https://www.rfc-editor.org/rfc/rfc1122",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Your computer knows how to reach devices on its own subnet directly. For **everything else**, it hands the packet to one device: the **default gateway**, usually your router. It is the "exit door" of the local network. If the gateway is wrong or fake, either nothing outside works, or someone else is reading all your outbound traffic.

## Definition

The default gateway is the next-hop router a host sends packets to when the destination is not on any directly connected network and no more specific route exists. In the routing table it is the route for `0.0.0.0/0` (IPv4) or `::/0` (IPv6), shown as `default via ...` on Linux.

## Why it matters

- Most outbound traffic from a host passes through the gateway, so it is the natural target of man-in-the-middle attacks (ARP spoofing the gateway, rogue DHCP handing out a fake gateway).
- During incident response, the gateway's logs and firewall see traffic for the whole subnet.
- Misconfigured gateways are a common cause of "internet works but internal site does not" problems.

## Core concepts

- **Local vs remote decision**: the host compares the destination with its own IP and mask. Same subnet → deliver directly (ARP for the destination). Different → send to the gateway (ARP for the gateway).
- **Default route**: `0.0.0.0/0`, the least specific route, used last.
- **Longest prefix match**: more specific routes win over the default.
- **Gateway must be on the local subnet**.
- **Usually set by DHCP**, or by router advertisements in IPv6.

## How it works

```bash
ip route
# default via 192.168.1.1 dev wlan0 proto dhcp metric 600
# 192.168.1.0/24 dev wlan0 proto kernel scope link src 192.168.1.20

ip route get 8.8.8.8      # which route and gateway a specific destination uses
ip neigh show 192.168.1.1 # the gateway's MAC address learned by ARP
```

Windows: `ipconfig` (Default Gateway) and `route print`.

Sending to `8.8.8.8` from `192.168.1.20/24`: not local → use default route → ARP for `192.168.1.1` → frame to the router's MAC carrying an IP packet for `8.8.8.8`.

## Worked example: spotting a gateway attack

In a lab, compare the gateway's MAC before and after an attacker runs ARP spoofing:

```text
before: 192.168.56.1 dev eth0 lladdr 0a:00:27:00:00:00 REACHABLE
after:  192.168.56.1 dev eth0 lladdr 08:00:27:aa:bb:cc REACHABLE   ← attacker's MAC
```

Same IP, different MAC: all outbound traffic now flows through the attacker. A `traceroute` would also show an extra first hop.

## Attack scenarios

- **ARP spoofing** of the gateway's IP (man-in-the-middle for a whole subnet).
- **Rogue DHCP server** handing out the attacker's IP as gateway.
- **Rogue IPv6 router advertisements** making the attacker the IPv6 default gateway.
- **Compromised router**, giving the attacker visibility of all traffic.

## Common mistakes

- Setting a gateway outside the host's subnet.
- Multiple default routes with conflicting metrics on multi-homed hosts.
- Ignoring IPv6 default routes when securing a network.

## Defences

- Dynamic ARP inspection and DHCP snooping on switches; RA Guard for IPv6.
- Static ARP entries for the gateway on critical hosts (small networks only).
- Encrypt traffic (TLS, VPN) so a hostile gateway cannot read it.
- Monitor for gateway MAC changes and unexpected DHCP servers.

## Practical exercises

1. Run `ip route get` for a local and a remote address and explain the difference.
2. Note your gateway's MAC with `ip neigh`, then check it again on another day or network.
3. Run `traceroute 1.1.1.1` and confirm the first hop is your gateway.

## Revision questions

1. When does a host use its default gateway?
2. How is the default route written in IPv4 and IPv6?
3. Why must the gateway be on the host's own subnet?
4. Name two ways an attacker can become a victim's gateway.
5. Which MAC address appears in frames sent to an internet server?
