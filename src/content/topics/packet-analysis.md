---
{
  "domain": "b3-computer-networking",
  "subject": "Troubleshooting",
  "title": "Packet analysis",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 78,
  "prerequisites": [
    "tcp",
    "dns"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tcp",
    "udp",
    "dns",
    "osi-model",
    "network-forensics",
    "traffic-analysis",
    "tcp-flags"
  ],
  "written": true,
  "commands": [
    "tcpdump",
    "tshark",
    "wireshark"
  ],
  "tools": [
    "wireshark"
  ],
  "labs": [
    "capture-a-tcp-handshake",
    "capture-dns-traffic"
  ],
  "roles": [
    "soc-analyst",
    "network-forensics-analyst",
    "network-security-engineer",
    "incident-responder"
  ],
  "references": [
    {
      "title": "Wireshark User's Guide",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/",
      "kind": "official"
    },
    {
      "title": "Wireshark display filter reference",
      "url": "https://www.wireshark.org/docs/dfref/",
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

Packet analysis is **reading the network's raw conversation**. Logs tell you what a program chose to record; a packet capture shows what actually went over the wire. Analysts use it to investigate alerts, find malware call-backs, extract files and prove exactly what an attacker did.

## Definition

Packet analysis is the capture and examination of network traffic at the packet level, using tools such as tcpdump, tshark and Wireshark, to understand protocols, troubleshoot problems and investigate security events. Captures are usually saved as pcap or pcapng files.

## Why it matters

- Core skill for SOC analysts, incident responders and network forensics.
- Confirms or disproves alerts (was data really sent? to where?).
- Teaches you protocols far better than reading about them.
- Testers use it to debug exploits and understand custom protocols.

## Core concepts

- **Capture filters** (BPF, applied while capturing): `host 10.0.0.5 and port 443`.
- **Display filters** (Wireshark, applied afterwards): `http.request`, `dns.qry.name contains "evil"`.
- **Streams and conversations**: follow a TCP or UDP stream to read the full exchange.
- **Statistics**: Protocol Hierarchy, Conversations, Endpoints give the big picture first.
- **Encrypted traffic**: TLS hides content; you still see metadata (IPs, ports, timing, SNI in many cases, certificate details).
- **Legal and privacy**: capture only on networks you own or are authorised to monitor.

## How it works

Capture:

```bash
sudo tcpdump -i eth0 -n -w capture.pcap 'not port 22'     # save, excluding your SSH session
sudo tcpdump -r capture.pcap -n 'tcp[tcpflags] & tcp-syn != 0' | head
tshark -r capture.pcap -Y "dns" -T fields -e ip.src -e dns.qry.name | sort | uniq -c | sort -rn | head
```

Useful Wireshark display filters:

```text
http.request                          all HTTP requests
dns.flags.response == 0               DNS queries
tls.handshake.type == 1               TLS Client Hello (look at server name)
tcp.flags.syn == 1 && tcp.flags.ack == 0   connection attempts
ip.addr == 10.0.0.5 && !(tcp.port == 443)  everything for a host except HTTPS
frame contains "password"             raw search
```

## Worked example: a five-step triage of an unknown pcap

1. **Statistics → Protocol Hierarchy**: mostly TLS and DNS, plus some plain HTTP.
2. **Statistics → Conversations**: one internal host sends 40 MB to an external IP at night.
3. **Filter `dns && ip.src == 10.0.0.23`**: queries for many long random-looking subdomains of one domain (possible DNS tunnelling or DGA).
4. **Filter `http.request`**: a `POST /upload.php` with a user agent `python-requests`. Follow the TCP stream: a zip file. **File → Export Objects → HTTP** saves it for analysis (in a safe environment).
5. **Write the timeline**: host, times, destinations, data volume, evidence frames.

## Attack scenarios

Packet analysis reveals: port scans, brute-force attempts, cleartext credentials (HTTP, FTP, Telnet), malware beaconing (regular intervals to one destination), DNS tunnelling, exfiltration, ARP spoofing, and exploit payloads in unencrypted protocols. Practice files for these appear in many training platforms.

## Common mistakes

- Opening huge captures in Wireshark instead of filtering first with tshark or tcpdump.
- Capturing on the wrong interface.
- Forgetting your own traffic (SSH session, updates) pollutes the capture.
- Opening exported malicious files on your main machine.

## Defences

For organisations: put network sensors at key points (internet edge, between zones), keep rolling full-packet or metadata capture (for example Zeek logs), define retention, protect captured data (it can contain passwords and personal data), and train analysts on triage workflows.

## Practical exercises

1. Complete the "Capture a TCP handshake" and "Capture DNS traffic" labs.
2. Download a practice pcap from a training platform and do the five-step triage above.
3. Use tshark to list the top 10 DNS names queried in a capture.

## Revision questions

1. What is the difference between a capture filter and a display filter?
2. What can you still learn from encrypted TLS traffic?
3. Which Wireshark features give a quick overview of a large capture?
4. How would you recognise malware beaconing in a capture?
5. Why must exported files from a capture be handled carefully?
