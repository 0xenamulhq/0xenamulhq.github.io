---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "NAT and PAT",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 65,
  "prerequisites": [
    "ipv4-and-ipv6"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "public-and-private-ip",
    "ipv4-and-ipv6",
    "default-gateway",
    "firewalls",
    "ports-and-sockets"
  ],
  "written": true,
  "commands": [
    "ip-route",
    "curl",
    "ss"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "firewall-engineer",
    "network-penetration-tester"
  ],
  "references": [
    {
      "title": "RFC 3022: Traditional IP Network Address Translator (Traditional NAT)",
      "url": "https://www.rfc-editor.org/rfc/rfc3022",
      "kind": "standard"
    },
    {
      "title": "RFC 4787: NAT Behavioral Requirements for Unicast UDP",
      "url": "https://www.rfc-editor.org/rfc/rfc4787",
      "kind": "standard"
    },
    {
      "title": "RFC 6888: Common Requirements for Carrier-Grade NATs",
      "url": "https://www.rfc-editor.org/rfc/rfc6888",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Your home has one public IP address but many devices. The router acts like a **company switchboard**: when your laptop calls out, the router replaces the laptop's private address with the public one and remembers "port 40001 belongs to the laptop". Replies come back to the public address, and the router passes them to the right device. That is NAT, and the port-tracking version is PAT.

## Definition

Network Address Translation (NAT, RFC 3022) rewrites IP addresses in packet headers as they pass through a router. **PAT** (Port Address Translation, also NAPT or "NAT overload") also rewrites ports, letting many private hosts share one public IP. Other forms include **static NAT** (one-to-one) and **port forwarding** (destination NAT, exposing an internal service on a public port).

## Why it matters

- Nearly every home and office network uses PAT, and ISPs add carrier-grade NAT.
- NAT hides internal addresses, but it is **not a firewall**; port forwards and IPv6 can expose internal hosts directly.
- Attribution: many users can share one public IP, so an IP in a log may not identify a single person or machine.
- Reverse shells and C2 are usually **outbound** connections precisely because inbound traffic is blocked by NAT.

## Core concepts

- **Source NAT (SNAT)/masquerade**: outbound, private source → public source.
- **Destination NAT (DNAT)/port forwarding**: inbound, public IP:port → internal IP:port.
- **Translation table**: (inside IP, inside port) ↔ (outside IP, outside port), with timeouts.
- **Carrier-grade NAT**: ISP-level PAT using `100.64.0.0/10`.
- **NAT traversal**: techniques (STUN, hole punching) used by VoIP, games and some malware to reach peers behind NAT.
- **IPv6**: designed for global addresses without NAT, so filtering must be done by firewalls.

## How it works

Outbound PAT:

```text
Laptop 192.168.1.20:51514 → web 93.184.216.34:443
Router rewrites →  203.0.113.45:40001 → 93.184.216.34:443
Table: 192.168.1.20:51514 ↔ 203.0.113.45:40001
Reply to 203.0.113.45:40001 → router → 192.168.1.20:51514
```

Linux NAT with nftables (lab router VM):

```bash
sudo sysctl -w net.ipv4.ip_forward=1
sudo nft add table ip nat
sudo nft add chain ip nat postrouting '{ type nat hook postrouting priority 100 ; }'
sudo nft add rule ip nat postrouting oifname "eth0" masquerade
```

## Worked example: a port forward that exposes too much

A home router forwards public port `3389` to `192.168.1.50:3389` "so I can RDP from work". Now:

- Anyone on the internet can reach the Windows RDP login.
- Automated scanners find exposed RDP quickly and start password guessing.
- The NAT that "protected" the PC is bypassed by the forward.

Safer: a VPN into the home network, then RDP over the VPN, with MFA and strong passwords.

## Attack scenarios

- Exposed services through careless port forwarding or UPnP automatically opening ports.
- IPv6-enabled hosts reachable directly because only IPv4 NAT was relied on.
- Outbound reverse shells and C2 that NAT does not block.
- Attribution confusion in investigations (many users behind one IP).

## Common mistakes

- Calling NAT a security control.
- Leaving UPnP enabled on routers.
- Blocking an abusive public IP that is actually shared by a whole campus or mobile network.

## Defences

- Treat NAT as addressing, and use a real stateful firewall for security.
- Disable UPnP where not needed and review port forwards regularly.
- Use VPNs instead of exposing management services.
- Egress filtering and monitoring to catch outbound C2.
- Log translations (source port and time) where attribution matters.

## Practical exercises

1. Compare your private IP, your router's WAN IP and the public IP shown by an IP-check website. Are you behind carrier-grade NAT?
2. In a two-VM lab, configure a Linux VM as a NAT router with the commands above.
3. Review your home router's port forwards and UPnP settings.

## Revision questions

1. What is the difference between NAT, PAT and port forwarding?
2. Why is NAT not a firewall?
3. Why do attackers prefer reverse shells in NATed networks?
4. What address range does carrier-grade NAT use?
5. Why does IPv6 make firewall policy more important?
