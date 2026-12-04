---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "Packet fragmentation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 75,
  "prerequisites": [
    "mtu",
    "ipv4-and-ipv6"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mtu",
    "icmp",
    "ids-and-ips",
    "firewalls",
    "packet-analysis"
  ],
  "written": true,
  "commands": [
    "nmap",
    "tcpdump",
    "ping"
  ],
  "tools": [
    "nmap",
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 791: Internet Protocol (fragmentation fields)",
      "url": "https://www.rfc-editor.org/rfc/rfc791",
      "kind": "standard"
    },
    {
      "title": "RFC 8900: IP Fragmentation Considered Fragile",
      "url": "https://www.rfc-editor.org/rfc/rfc8900",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: Firewall/IDS Evasion (-f, --mtu)",
      "url": "https://nmap.org/book/man-bypass-firewalls-ids.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

When a packet is too big for the next link and is allowed to be split, IPv4 **cuts it into fragments**, each with a note saying "I'm piece starting at byte X of packet ID Y, more pieces follow". The destination glues them back together. It works, but it is fragile, and security devices that look at pieces one by one can be fooled.

## Definition

IP fragmentation splits a datagram into smaller fragments to fit a link MTU, using the IPv4 header's **Identification**, **Flags** (DF, MF) and **Fragment Offset** fields; the receiver reassembles them. In IPv6, routers never fragment: only the source can, using a Fragment extension header. RFC 8900 explains why fragmentation is considered fragile and should be avoided.

## Why it matters

- Fragmentation has a long history of security problems: IDS evasion, firewall bypass, and reassembly bugs in operating systems.
- Packet captures with fragments look confusing until you know the fields.
- Tools such as nmap can deliberately fragment probes, so defenders need to recognise them.

## Core concepts

- **Identification**: same value for all fragments of one packet.
- **MF (More Fragments)**: 1 on every fragment except the last.
- **Fragment Offset**: position of the data, in 8-byte units.
- **DF (Don't Fragment)**: forbids fragmentation (used by Path MTU Discovery).
- **Overlapping fragments**: fragments whose ranges overlap; operating systems historically resolved them differently, which IDS evasion exploited.
- **Tiny fragments**: first fragment too small to contain the full TCP header, hiding ports from simple filters.
- **Reassembly**: happens at the destination host (and at inspecting firewalls/IDS that reassemble).

## How it works

A 3000-byte IPv4 datagram over a 1500-byte MTU link (simplified):

| Fragment | Data bytes | Offset (×8) | MF |
|---|---|---|---|
| 1 | 0 to 1479 | 0 | 1 |
| 2 | 1480 to 2959 | 185 | 1 |
| 3 | 2960 to 2979 | 370 | 0 |

Seeing it:

```bash
ping -s 3000 -c 1 192.168.56.10            # Linux allows fragmentation for this ping
sudo tcpdump -n -v 'ip[6:2] & 0x3fff != 0'  # only fragmented IPv4 packets
```

Wireshark filter: `ip.flags.mf == 1 || ip.frag_offset > 0`.

## Worked example: fragmented scan probes

```bash
sudo nmap -sS -f -p 22,80 192.168.56.10      # split probes into 8-byte fragments (lab)
```

In tcpdump you see tiny fragments with the same ID instead of normal SYN packets. A filter that inspects only the first fragment for TCP ports may not see the destination port at all. Modern firewalls and IDS reassemble first, so the technique mostly helps identify weak or misconfigured devices today.

## Attack scenarios

- IDS/IPS evasion through overlapping or out-of-order fragments.
- Firewall bypass with tiny fragments hiding TCP headers.
- Denial of service through fragment floods that exhaust reassembly buffers, and historic reassembly bugs ("teardrop"-style attacks on very old systems).
- DNS cache poisoning techniques that abused fragmented responses.

## Common mistakes

- Assuming fragments are rare enough to ignore in monitoring.
- Dropping all fragments without checking which applications need them (some VPN and DNS traffic).
- Forgetting IPv6 uses an extension header, not IPv4 fields.

## Defences

- Reassemble before inspection on firewalls and IDS/IPS (normalisation).
- Drop tiny and overlapping fragments.
- Prefer Path MTU Discovery and avoid fragmentation in application design (for example, DNS over TCP for large answers).
- Keep network stacks patched.

## Practical exercises

1. Send a large ping in a lab and identify each fragment's ID, MF and offset in Wireshark.
2. Run an nmap scan with `-f` against a lab VM with a host IDS and see if it is detected.
3. Read RFC 8900's summary and list three reasons fragmentation is fragile.

## Revision questions

1. Which three IPv4 header fields control fragmentation?
2. In what unit is the fragment offset measured?
3. Who may fragment packets in IPv6?
4. How can overlapping fragments evade an IDS?
5. What does "reassemble before inspection" mean?
