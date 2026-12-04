---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "DHCP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 64,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ipv4-and-ipv6",
    "default-gateway",
    "dns",
    "udp",
    "arp",
    "mac-addressing"
  ],
  "written": true,
  "commands": [
    "ip-addr",
    "tcpdump",
    "nmap"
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
      "title": "RFC 2131: Dynamic Host Configuration Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc2131",
      "kind": "standard"
    },
    {
      "title": "RFC 8415: DHCP for IPv6 (DHCPv6)",
      "url": "https://www.rfc-editor.org/rfc/rfc8415",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK T1557.003: DHCP Spoofing",
      "url": "https://attack.mitre.org/techniques/T1557/003/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

When you join a Wi-Fi network, you never type an IP address. Your device asks, "Can someone set me up?" and the DHCP server answers with an **IP address, subnet mask, default gateway and DNS servers**, plus how long you may keep them. Whoever answers first gets to decide where your traffic goes, which is why a fake DHCP server is dangerous.

## Definition

DHCP (Dynamic Host Configuration Protocol, RFC 2131) automatically assigns IPv4 addresses and network settings to clients using UDP ports 67 (server) and 68 (client). Addresses are **leased** for a limited time. DHCPv6 (RFC 8415) does the same for IPv6, alongside stateless autoconfiguration (SLAAC).

## Why it matters

- DHCP decides each device's gateway and DNS server, so a rogue DHCP server can silently become a man-in-the-middle (ATT&CK T1557.003).
- DHCP logs map IP addresses to MAC addresses and hostnames at a given time, which is essential in investigations ("who had 10.0.4.57 at 14:02?").
- Starvation attacks can exhaust the address pool and stop new devices joining.

## Core concepts

- **DORA**: Discover, Offer, Request, Acknowledge.
- **Lease**: time-limited assignment, renewed halfway through by default.
- **Options**: subnet mask (1), router/gateway (3), DNS servers (6), domain name (15), lease time (51) and many more.
- **Relay agent**: forwards DHCP across subnets (routers do this, since DHCP Discover is a broadcast).
- **Reservations**: a fixed IP for a known MAC.

## How it works

1. **Discover** (client → broadcast, from `0.0.0.0:68` to `255.255.255.255:67`): "any DHCP servers?"
2. **Offer** (server → client): "you can have 192.168.1.20, gateway .1, DNS .1, for 24 hours".
3. **Request** (client → broadcast): "I accept the offer from that server".
4. **Acknowledge** (server → client): "confirmed".

```bash
sudo tcpdump -n -i eth0 port 67 or port 68 -v
sudo dhclient -r eth0 && sudo dhclient -v eth0      # release and renew (Debian-style systems)
nmap --script broadcast-dhcp-discover               # ask which DHCP servers answer (lab only)
```

Windows: `ipconfig /release`, `ipconfig /renew`, `ipconfig /all` (shows lease times and the DHCP server).

## Worked example: catching a rogue DHCP server in a lab

1. Normal state: `ipconfig /all` shows DHCP server `192.168.56.1`, gateway `192.168.56.1`.
2. An attacker VM starts its own DHCP server offering itself (`.66`) as gateway and DNS.
3. A client that renews may accept the attacker's offer (whichever arrives first).
4. Now the client's gateway and DNS are `.66`: the attacker sees and can redirect all traffic.
5. Detection: two different servers in Wireshark Offers (`dhcp` display filter, compare "DHCP Server Identifier"), or `broadcast-dhcp-discover` returning two answers.

## Attack scenarios

- **Rogue DHCP** to set malicious gateway and DNS (man-in-the-middle, phishing redirects).
- **DHCP starvation**: requesting leases with many fake MACs to exhaust the pool, often before running a rogue server.
- **Malicious options**, such as a proxy auto-config URL (WPAD-style abuse).
- **IPv6 equivalents**: rogue router advertisements or DHCPv6 servers.

## Common mistakes

- No DHCP snooping on access switches.
- Discarding DHCP logs, which are needed to attribute IPs to devices later.
- Ignoring IPv6 autoconfiguration when IPv4 DHCP is locked down.

## Defences

- **DHCP snooping**: only trusted switch ports may send DHCP Offers and Acks; it also feeds Dynamic ARP Inspection.
- Port security or 802.1X to limit fake MACs (starvation).
- RA Guard and DHCPv6 Guard for IPv6.
- Keep and centralise DHCP lease logs with time stamps.

## Practical exercises

1. Release and renew your lease while capturing, and identify all four DORA messages.
2. In Wireshark, list the options in an Offer (gateway, DNS, lease time).
3. In an isolated lab, run a second DHCP server and observe which one clients choose.

## Revision questions

1. What does DORA stand for?
2. Which UDP ports does DHCP use?
3. Which DHCP options make a rogue server so dangerous?
4. What is DHCP starvation and why is it often combined with a rogue server?
5. How does DHCP snooping decide which ports may answer?
