---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "ICMP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 57,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ipv4-and-ipv6",
    "network-troubleshooting",
    "mtu",
    "packet-fragmentation",
    "firewalls"
  ],
  "written": true,
  "commands": [
    "ping",
    "traceroute",
    "mtr",
    "tcpdump",
    "nmap"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 792: Internet Control Message Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc792",
      "kind": "standard"
    },
    {
      "title": "RFC 4443: ICMPv6 for IPv6",
      "url": "https://www.rfc-editor.org/rfc/rfc4443",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK T1095: Non-Application Layer Protocol",
      "url": "https://attack.mitre.org/techniques/T1095/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

ICMP is the network's **system of status messages**: "I heard you" (echo reply), "that address doesn't exist" (unreachable), "your packet died on the way" (time exceeded), "that packet is too big" (fragmentation needed). `ping` and `traceroute` are built on it. It does not carry your web pages, but without it networks are much harder to run and fix.

## Definition

ICMP (Internet Control Message Protocol, RFC 792; ICMPv6 RFC 4443) carries error and diagnostic messages between IP hosts and routers. It runs directly on IP (protocol number 1; ICMPv6 is 58) and has no ports. Each message has a **type** and a **code**.

## Why it matters

- Troubleshooting: ping and traceroute are the first tools anyone uses.
- Reconnaissance: ICMP reveals which hosts are alive and the path to them.
- Security monitoring: ICMP is used for tunnelling and covert channels (ATT&CK T1095), and floods are a DoS method.
- Blocking it carelessly breaks things, especially Path MTU Discovery and IPv6 (which depends on ICMPv6 for neighbour discovery).

## Core concepts

| Type | Name | Use |
|---|---|---|
| 0 | Echo reply | answer to ping |
| 3 | Destination unreachable | codes: 0 net, 1 host, 3 port, 4 fragmentation needed |
| 5 | Redirect | "use another router" (should be ignored on hosts) |
| 8 | Echo request | ping |
| 11 | Time exceeded | TTL hit zero, used by traceroute |

- **No ports**: firewalls filter by type and code.
- **Port unreachable (type 3 code 3)**: how a closed UDP port is detected.
- **ICMPv6 is essential**: neighbour discovery and router advertisements run on it.

## How it works

```bash
ping -c 3 192.168.1.1          # echo request/reply, shows round-trip time and TTL
traceroute -n 1.1.1.1          # Linux default uses UDP probes; ICMP "time exceeded" comes back
traceroute -I -n 1.1.1.1       # use ICMP echo probes instead
mtr -n 1.1.1.1                 # continuous traceroute with loss per hop
sudo tcpdump -n icmp
```

Traceroute logic: send probes with TTL 1, 2, 3... Each router that drops a packet when TTL reaches 0 sends "time exceeded", revealing itself as a hop.

## Worked example: reading a TTL

```text
64 bytes from 10.10.20.5: icmp_seq=1 ttl=63 time=0.8 ms
64 bytes from 10.10.30.9: icmp_seq=1 ttl=127 time=1.1 ms
```

Default starting TTLs are often 64 (Linux, macOS) and 128 (Windows). `63` suggests a Linux host one hop away; `127` suggests Windows one hop away. This is only a hint, because it can be changed, but testers use it for quick OS guesses.

## Attack scenarios

- **Ping sweeps** for host discovery (`nmap -sn -PE`).
- **ICMP tunnelling**: hiding data inside echo payloads to bypass firewalls.
- **ICMP floods** and historic issues such as Smurf (broadcast amplification) and oversized "ping of death" packets on very old systems.
- **ICMP redirects** to reroute a victim's traffic.
- **Firewall mapping** from which ICMP errors are returned.

## Common mistakes

- Blocking all ICMP and breaking Path MTU Discovery (mysterious hanging connections).
- Assuming a host is down because it does not answer ping (many hosts block echo).
- Blocking ICMPv6 entirely, which breaks IPv6.

## Defences

- Allow necessary ICMP types (fragmentation needed / packet too big, time exceeded, essential ICMPv6), and rate-limit echo.
- Disable acceptance of ICMP redirects on hosts.
- Monitor for unusual ICMP volume or large echo payloads (tunnelling).
- Follow guidance such as RFC 4890 for ICMPv6 filtering.

## Practical exercises

1. Ping three systems and guess their OS family from the TTL.
2. Run `traceroute -n` and `mtr` to the same host and compare.
3. Capture a traceroute with tcpdump and identify type 11 replies.

## Revision questions

1. What do ICMP types 0, 3, 8 and 11 mean?
2. How does traceroute use the TTL field?
3. Why is "no ping reply" not proof that a host is down?
4. What breaks if you block all ICMP?
5. How can ICMP be abused for data exfiltration?
