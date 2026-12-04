---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "Firewalls",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 70,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "firewall-technologies",
    "stateful-and-stateless-filtering",
    "network-segmentation",
    "ports-and-sockets",
    "nat-and-pat",
    "ids-and-ips"
  ],
  "written": true,
  "commands": [
    "nmap",
    "ss",
    "nc"
  ],
  "tools": [
    "nmap",
    "wireshark"
  ],
  "roles": [
    "firewall-engineer",
    "network-security-engineer",
    "network-penetration-tester"
  ],
  "references": [
    {
      "title": "NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy",
      "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: Firewall/IDS Evasion and Spoofing",
      "url": "https://nmap.org/book/man-bypass-firewalls-ids.html",
      "kind": "official"
    },
    {
      "title": "man7.org: iptables(8)",
      "url": "https://man7.org/linux/man-pages/man8/iptables.8.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A firewall is a **guard with a rulebook** standing between networks (or in front of one computer). For every connection it checks: where from, where to, which port, is this part of a conversation we already allowed? Then it allows or blocks. The rulebook is only as good as whoever wrote it: "allow everything from anywhere" is a firewall that does nothing.

## Definition

A firewall is a network or host security control that permits or denies traffic according to a policy based on attributes such as source and destination address, protocol, port, connection state, user or application. Types include packet filters, stateful firewalls, application-layer firewalls and proxies, next-generation firewalls (NGFW) and host-based firewalls. NIST SP 800-41 is the classic guidance on firewall policy.

## Why it matters

- Firewalls enforce segmentation and limit what an attacker can reach after a first compromise.
- Most "exposed service" findings in external tests are firewall policy failures.
- Reading firewall logs is daily work in a SOC; writing and reviewing rules is daily work for network security engineers.

## Core concepts

- **Default deny**: block everything, then allow only what is needed.
- **Stateful inspection**: track connections so replies are allowed automatically and unsolicited packets are dropped.
- **Ingress vs egress**: filtering inbound and outbound traffic. Egress filtering catches malware call-backs and data exfiltration.
- **Rule order**: usually first match wins, so specific rules go before broad ones.
- **Zones**: inside, DMZ, outside, management; rules between zones.
- **Host firewall**: `ufw`/`nftables`/`iptables` on Linux, Windows Defender Firewall.
- **NGFW / WAF**: application awareness (identify apps, users) and web-specific inspection.

## How it works

A small Linux host policy with ufw (lab):

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 10.10.0.0/24 to any port 22 proto tcp   # SSH from admin subnet only
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status numbered
```

A firewall rule table between zones:

| # | Source | Destination | Port | Action |
|---|---|---|---|---|
| 1 | Users 10.10.0.0/24 | Web servers 10.20.0.0/26 | 443 | allow |
| 2 | Admins 10.99.0.0/28 | Servers 10.20.0.0/24 | 22, 3389 | allow |
| 3 | Servers 10.20.0.0/24 | Internet | 443 (update repos) | allow |
| 4 | any | any | any | deny + log |

## Worked example: testing a firewall from the outside (authorised)

```bash
sudo nmap -sS -p- --reason -T3 198.51.100.10
```

- `open` with `syn-ack`: the firewall allows the port and a service answers.
- `closed` with `reset`: the firewall allows the port, nothing listens (often a sign of permit-all rules).
- `filtered` with `no-response`: dropped by the firewall.

An ACK scan (`-sA`) then shows which ports are filtered statefully. Finding RDP or a database `open` from the internet is a typical high-severity external finding.

## Attack scenarios

- Exposed management or database ports due to broad allow rules.
- No egress filtering, so malware freely connects out (reverse shells, C2, exfiltration over 443 or DNS).
- Tunnelling through allowed protocols (HTTPS, DNS, ICMP).
- Using trusted sources: compromising a host in an allowed subnet to reach protected systems.
- Misconfigured rule order where a broad allow sits above a specific deny.

## Common mistakes

- "Any/any" rules added during troubleshooting and never removed.
- Only filtering inbound traffic.
- IPv6 policy missing while IPv4 is tightly controlled.
- No logging on deny rules, so attacks are invisible.

## Defences

- Default-deny policies in both directions, with documented business reasons for every allow.
- Regular rule reviews and removal of unused rules.
- Egress filtering and proxy-based outbound access for servers.
- Log and monitor denies and unusual allows; feed logs to the SIEM.
- Combine with host firewalls (defence in depth).

## Practical exercises

1. Configure ufw on a lab VM with default deny and allow only SSH from one IP; verify with nmap from another VM.
2. Write a zone-based rule table for a small company network.
3. Read NIST SP 800-41's recommendations on firewall policy and list five you would apply.

## Revision questions

1. What does "default deny" mean and why is it preferred?
2. What is the difference between a stateless and a stateful firewall?
3. Why is egress filtering important?
4. How do nmap's open, closed and filtered results relate to firewall behaviour?
5. Name three common firewall misconfigurations.
