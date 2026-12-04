---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "TCP flags",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 61,
  "prerequisites": [
    "tcp"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tcp",
    "tcp-three-way-handshake",
    "port-scanning",
    "firewalls",
    "packet-analysis"
  ],
  "written": true,
  "commands": [
    "tcpdump",
    "nmap",
    "tshark"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "labs": [
    "capture-a-tcp-handshake"
  ],
  "roles": [
    "network-penetration-tester",
    "soc-analyst",
    "network-security-engineer"
  ],
  "references": [
    {
      "title": "RFC 9293: Transmission Control Protocol (TCP)",
      "url": "https://www.rfc-editor.org/rfc/rfc9293",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: Port Scanning Techniques",
      "url": "https://nmap.org/book/man-port-scanning-techniques.html",
      "kind": "official"
    },
    {
      "title": "man7.org: pcap-filter(7)",
      "url": "https://man7.org/linux/man-pages/man7/pcap-filter.7.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

TCP flags are **little switches in every TCP header** that say what the packet is for: "let's connect" (SYN), "got it" (ACK), "I'm done" (FIN), "stop now" (RST), "deliver this immediately" (PSH). Reading them is how you understand a connection, a port scan, or an attack in a packet capture.

## Definition

TCP control flags are single bits in the TCP header that signal connection setup, acknowledgement, data push, urgent data, orderly close and abort. The classic six are URG, ACK, PSH, RST, SYN and FIN. Later additions ECE and CWR support Explicit Congestion Notification (the old NS bit is now historic).

## Why it matters

- Scan types are defined by which flags they set.
- IDS rules and firewall logs refer to flags ("SYN without ACK", "Xmas packets").
- Odd flag combinations are a classic sign of scanning or evasion.

## Core concepts

| Flag | Meaning | Typical use |
|---|---|---|
| SYN | synchronise sequence numbers | open a connection |
| ACK | acknowledgement field is valid | almost every packet after the first |
| FIN | no more data from sender | graceful close |
| RST | reset the connection | refuse or abort |
| PSH | push data to the application now | interactive data |
| URG | urgent pointer is valid | rare today |
| ECE / CWR | congestion notification | ECN-capable connections |

Normal sequences: `SYN` → `SYN,ACK` → `ACK` (open); `FIN,ACK` → `ACK` each way (close); `RST` (refused or aborted).

## How it works

Filtering by flags:

```bash
sudo tcpdump -n 'tcp[tcpflags] & tcp-syn != 0 and tcp[tcpflags] & tcp-ack == 0'   # SYNs only
sudo tcpdump -n 'tcp[tcpflags] & tcp-rst != 0'                                    # resets
```

Wireshark display filters:

```text
tcp.flags.syn == 1 && tcp.flags.ack == 0
tcp.flags.reset == 1
tcp.flags == 0x029        (FIN + PSH + URG = "Xmas")
```

Scan types by flags (RFC-compliant targets; Windows usually answers RST to all of the last three):

| Scan | Flags sent | Open port | Closed port |
|---|---|---|---|
| SYN (`-sS`) | SYN | SYN,ACK | RST |
| FIN (`-sF`) | FIN | no reply | RST |
| NULL (`-sN`) | none | no reply | RST |
| Xmas (`-sX`) | FIN, PSH, URG | no reply | RST |
| ACK (`-sA`) | ACK | RST (unfiltered) | RST (unfiltered); no reply = filtered |

ACK scans do not find open ports; they map firewall rules.

## Worked example: recognising a scan in a capture

```text
10.10.5.66.41002 > 10.10.5.20.21:   Flags [S]
10.10.5.20.21    > 10.10.5.66.41002: Flags [R.]
10.10.5.66.41002 > 10.10.5.20.22:   Flags [S]
10.10.5.20.22    > 10.10.5.66.41002: Flags [S.]
10.10.5.66.41002 > 10.10.5.20.22:   Flags [R]
10.10.5.66.41002 > 10.10.5.20.23:   Flags [S]
```

(`S` = SYN, `R` = RST, `.` = ACK.) One source, one source port, many destination ports, SYN followed by RST instead of ACK: a SYN scan. Port 21 is closed, 22 open.

## Attack scenarios

- Stealthier scan types (FIN, NULL, Xmas) against firewalls that only track SYNs.
- ACK scans to learn which ports a firewall filters.
- SYN floods (many SYNs, no ACKs).
- Forged RST packets to kill connections.
- Invalid combinations (SYN+FIN) used to probe or evade older devices.

## Common mistakes

- Reading `[S.]` in tcpdump as SYN only (the dot is ACK).
- Expecting FIN/NULL/Xmas scans to work against Windows targets.
- Treating an ACK-scan "unfiltered" result as "open".

## Defences

- Stateful firewalls that drop packets not belonging to a valid connection.
- IDS rules for invalid flag combinations and scan patterns.
- SYN cookies and rate limits.
- Logging resets and SYNs at the perimeter for scan detection.

## Practical exercises

1. Capture an `nmap -sS`, `-sF` and `-sX` scan of a lab VM and compare the flags.
2. Write a tcpdump filter that shows only SYN-ACK packets.
3. Decode the flags byte `0x012` and `0x018` by hand.

## Revision questions

1. What does each of SYN, ACK, FIN, RST and PSH mean?
2. Which flags are set in an Xmas scan, and why the name?
3. How does a closed port answer a SYN?
4. What does an ACK scan tell you, and what does it not?
5. In tcpdump output, what does `[S.]` mean?
