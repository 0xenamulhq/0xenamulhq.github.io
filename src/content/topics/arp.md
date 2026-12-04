---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "ARP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 56,
  "prerequisites": [
    "mac-addressing",
    "ipv4-and-ipv6"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mac-addressing",
    "ethernet",
    "default-gateway",
    "ipv4-and-ipv6",
    "switching"
  ],
  "written": true,
  "commands": [
    "ip-neigh",
    "arp-cmd",
    "tcpdump"
  ],
  "tools": [
    "wireshark"
  ],
  "labs": [
    "observe-arp-on-a-lab-network"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "internal-infrastructure-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 826: An Ethernet Address Resolution Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc826",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK T1557.002: ARP Cache Poisoning",
      "url": "https://attack.mitre.org/techniques/T1557/002/",
      "kind": "standard"
    },
    {
      "title": "Wireshark Wiki: ARP",
      "url": "https://wiki.wireshark.org/AddressResolutionProtocol",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Your laptop knows the router's IP (`192.168.1.1`), but Ethernet needs a MAC address to deliver the frame. So it **shouts to the whole room**: "Who has 192.168.1.1? Tell 192.168.1.20." The router answers: "192.168.1.1 is at `aa:bb:cc:dd:ee:ff`." That is ARP. The problem: ARP believes **anyone** who answers, even people who were not asked.

## Definition

ARP (Address Resolution Protocol, RFC 826) maps IPv4 addresses to MAC addresses on a local network. A host broadcasts an ARP request, the owner replies with a unicast ARP reply, and the result is stored in an ARP cache for a short time. ARP has **no authentication**. IPv6 replaces it with Neighbor Discovery (NDP).

## Why it matters

- Every IPv4 conversation on a LAN starts with ARP.
- ARP spoofing (cache poisoning) is the classic internal man-in-the-middle attack (MITRE ATT&CK T1557.002).
- ARP scans are the fastest and most reliable way to discover live hosts on a local subnet.

## Core concepts

- **ARP request**: broadcast to `ff:ff:ff:ff:ff:ff`, "who has X?".
- **ARP reply**: unicast, "X is at MAC".
- **ARP cache**: IP-to-MAC table with timers (`ip neigh` on Linux, `arp -a` on Windows).
- **Gratuitous ARP**: a host announces its own mapping without being asked (used after IP changes or failover, and abused by attackers).
- **Stateless trust**: hosts accept replies they never requested.
- **Scope**: ARP never crosses a router.

## How it works

```bash
ip neigh                                   # current ARP cache
sudo tcpdump -i eth0 -n -e arp             # watch ARP live
```

Typical output:

```text
08:00:27:11:22:33 > ff:ff:ff:ff:ff:ff, ARP, Request who-has 192.168.56.1 tell 192.168.56.20
0a:00:27:00:00:00 > 08:00:27:11:22:33, ARP, Reply 192.168.56.1 is-at 0a:00:27:00:00:00
```

## Worked example: ARP spoofing in your own lab

Lab only: three VMs on an isolated host-only network (victim `.20`, gateway `.1`, attacker `.66`).

1. On the victim, record `ip neigh` (gateway `.1` → real MAC).
2. On the attacker, a spoofing tool sends repeated replies: "`.1` is at attacker MAC" to the victim, and "`.20` is at attacker MAC" to the gateway.
3. On the victim, `ip neigh` now shows the gateway IP with the attacker's MAC.
4. With IP forwarding enabled on the attacker, the victim still has internet, but all traffic passes through the attacker, who can capture unencrypted data in Wireshark.
5. Detection: Wireshark flags "duplicate use of IP address detected", and many unsolicited ARP replies appear.

## Attack scenarios

- **Man-in-the-middle** to sniff or modify unencrypted traffic.
- **Credential capture** from legacy protocols (HTTP, FTP, Telnet).
- **Denial of service** by mapping the gateway to a non-existent MAC.
- **Session hijacking** combined with sniffed cookies on unencrypted sites.
- **Host discovery** with ARP scans during internal tests (`nmap -sn` uses ARP on local subnets).

## Common mistakes

- Thinking switches prevent ARP spoofing (they forward ARP like any frame).
- Relying on static ARP entries at scale (hard to maintain).
- Forgetting IPv6 NDP has the same trust problem.

## Defences

- **Dynamic ARP Inspection (DAI)** with DHCP snooping on managed switches.
- Encrypt everything (HTTPS, SSH, VPN), so interception reveals little.
- Monitor for ARP anomalies (IP-to-MAC changes, gratuitous ARP floods) with IDS tools.
- Segment networks to limit who shares a broadcast domain.
- Static ARP entries for a few critical systems where practical.

## Practical exercises

1. Complete the "Observe ARP on a lab network" lab and capture a request and reply.
2. Clear your cache (`sudo ip neigh flush all`), ping the gateway and watch ARP in tcpdump.
3. In an isolated lab, run an ARP spoofing exercise and write the detection signs you observed.

## Revision questions

1. Why is an ARP request sent as a broadcast but the reply as unicast?
2. Why does ARP spoofing work?
3. What is gratuitous ARP and how is it used legitimately?
4. Which switch feature defends against ARP spoofing, and what does it depend on?
5. What replaces ARP in IPv6, and does it have the same weakness?
