---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Network forensics",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 334,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "memory-forensics",
    "command-and-control-concepts",
    "indicators-of-compromise"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "wireshark",
    "tcpdump"
  ],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final",
      "kind": "standard"
    },
    {
      "title": "HackTricks: forensics",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: digital forensics and incident response rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Network forensics reconstructs what happened by analysing captured traffic rather than host artifacts.

## Definition

Analysis of packet captures (PCAPs) and flow data to reconstruct sessions, extract files, and identify C2 or exfiltration traffic.

## Why it matters

Network evidence can confirm or refute what host artifacts suggest, and it's often collected automatically (netflow, IDS) even without host access.

## Mental model

A packet capture is a flight recorder for the network: it can't tell you intent, but it tells you exactly what bytes moved, when, and between whom — even when the attacker thinks they've cleaned up every host.

## Deep dive

Reconstructing a session from a PCAP means following one TCP stream (or UDP flow) at a time: Wireshark's "Follow Stream" reassembles the packets in order and strips the protocol framing so you see the actual request/response bytes. File transfers (an uploaded webshell, an exfiltrated archive) can be carved directly out of a stream once reassembled. Where content is encrypted (TLS), the payload itself is opaque, but metadata survives: the server name indication (SNI) in the TLS handshake, the certificate presented, packet sizes and timing. Beaconing malware produces a very regular pattern — a connection attempt every N seconds (often with small random jitter added specifically to evade naive "exactly N seconds" detections) — which stands out clearly once you plot inter-arrival times, even with payload encrypted end-to-end. DNS is a second rich channel: DNS tunnelling C2 shows up as abnormally long subdomains, high query volume to one domain, or TXT/NULL record abuse.

## Core concepts

- **PCAP analysis**.
- **Protocol reconstruction**.
- **File carving from traffic**.
- **Beaconing patterns**.
- **DNS and TLS metadata**.

## How it works

1. Capture or obtain a PCAP/flow data.
2. Filter to the relevant time window and hosts.
3. Reconstruct sessions and extract files.
4. Identify anomalous patterns (beaconing, odd ports).

## Worked example

Open a sample PCAP in Wireshark, follow a TCP stream, and try exporting any transferred file from it ('File > Export Objects').

## Attack scenarios

Regular beaconing intervals to an unfamiliar domain are a classic C2 indicator even without decrypting the payload.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Capture at key chokepoints, retain flow metadata even when content is encrypted, alert on beaconing patterns.

## Whitebox: source to sink

```text
Conceptual detection logic, not exploit code:

For each unique (source_ip, destination_ip, destination_port):
    record every connection timestamp
    compute inter-arrival intervals
    if stddev(intervals) is small relative to the mean (low jitter)
       AND destination is not a known, allow-listed service:
        flag as a candidate beacon

For DNS:
    if len(subdomain) > threshold OR query_volume_to_domain > threshold
       OR record_type in (TXT, NULL) at unusual volume:
        flag as a candidate tunnelling indicator
```

## Practise this (labs, in order)

1. [PortSwigger](https://portswigger.net/web-security) and [TryHackMe](https://tryhackme.com/) network-forensics/PCAP-analysis rooms — practise extracting files and spotting beaconing in provided captures.
2. Open any public sample PCAP (e.g. from Wireshark's own sample captures page) and practise the Follow Stream + Export Objects workflow.

## Chains

SSRF or an exposed internal service (web-security domain) can be the very first packet in a PCAP: network forensics is how you prove the exfiltration path after a chain like SSRF → internal metadata access → outbound C2, even when host logs have been tampered with.

## Study real reports

- **HackerOne Hacktivity**, search **"SSRF"**, **"exfiltration"**: https://hackerone.com/hacktivity
- Reports describing outbound data exfiltration often include the exact request pattern that network forensics would have caught in a PCAP.

## Interview questions

1. Why does beaconing remain detectable even over encrypted TLS?
2. What metadata survives TLS encryption that is still forensically useful?
3. How do you extract a transferred file from a TCP stream?
4. Name two signs of DNS tunnelling.

## Revision questions

- What can you learn from encrypted traffic without decrypting it?
- Why export objects from a PCAP?
