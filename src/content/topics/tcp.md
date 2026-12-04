---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "TCP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 58,
  "prerequisites": [
    "tcp-ip-model"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "udp",
    "tcp-flags",
    "tcp-three-way-handshake",
    "ports-and-sockets",
    "tcp-ip-model",
    "packet-analysis"
  ],
  "written": true,
  "commands": [
    "ss",
    "tcpdump",
    "nc",
    "nmap"
  ],
  "tools": [
    "wireshark",
    "nmap"
  ],
  "labs": [
    "capture-a-tcp-handshake"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 9293: Transmission Control Protocol (TCP)",
      "url": "https://www.rfc-editor.org/rfc/rfc9293",
      "kind": "standard"
    },
    {
      "title": "RFC 4987: TCP SYN Flooding Attacks and Common Mitigations",
      "url": "https://www.rfc-editor.org/rfc/rfc4987",
      "kind": "standard"
    },
    {
      "title": "Nmap Reference Guide: Port Scanning Techniques",
      "url": "https://nmap.org/book/man-port-scanning-techniques.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

TCP is **registered mail with tracking**. Before sending, both sides agree to talk (the handshake). Every piece is numbered; the receiver confirms what arrived; anything lost is sent again; everything is put back in order. Web, SSH, email and databases use TCP because they cannot afford missing or jumbled data.

## Definition

TCP (Transmission Control Protocol, RFC 9293) is a connection-oriented transport protocol providing reliable, ordered, error-checked delivery of a byte stream between two processes, identified by IP address and port. It includes flow control (receiver window) and congestion control.

## Why it matters

- Most services you will test or defend run over TCP.
- Port scanning is mostly the art of reading TCP responses.
- Connection states explain what `ss`, firewalls and IDS alerts are telling you.
- Classic attacks (SYN floods, reset injection, hijacking) live here.

## Core concepts

- **Connection**: identified by the 4-tuple (source IP, source port, destination IP, destination port).
- **Handshake**: SYN → SYN-ACK → ACK (see the three-way handshake page).
- **Sequence and acknowledgement numbers**: track every byte. Random initial numbers make blind spoofing hard.
- **Flags**: SYN, ACK, FIN, RST, PSH, URG (see the TCP flags page).
- **Window**: how much the receiver can accept before acknowledging.
- **Retransmission**: unacknowledged data is resent after a timeout.
- **Teardown**: FIN/ACK in each direction, or an abrupt RST.
- **States**: LISTEN, SYN-SENT, SYN-RECEIVED, ESTABLISHED, FIN-WAIT, TIME-WAIT, CLOSE-WAIT.

## How it works

```bash
ss -tln                 # listening TCP sockets
ss -tnp state established   # active connections with process names (root for all)
nc -vz 192.168.56.10 22     # try a TCP connection to one port
sudo tcpdump -n 'tcp port 80'
```

How a port scanner reads TCP:

| Probe | Reply | Meaning |
|---|---|---|
| SYN | SYN-ACK | open |
| SYN | RST | closed |
| SYN | nothing / ICMP unreachable | filtered |

`nmap -sS` (SYN scan) sends a SYN, and if SYN-ACK returns it answers with RST instead of completing the connection.

## Worked example: following one connection in Wireshark

Apply the display filter `tcp.stream eq 0`:

```text
1  C→S  SYN       Seq=0
2  S→C  SYN, ACK  Seq=0 Ack=1
3  C→S  ACK       Seq=1 Ack=1
4  C→S  PSH, ACK  Seq=1 Len=78     (HTTP request)
5  S→C  ACK       Ack=79
6  S→C  PSH, ACK  Len=1200         (HTTP response)
7  C→S  FIN, ACK
8  S→C  FIN, ACK
9  C→S  ACK
```

Wireshark shows relative sequence numbers (starting at 0). Ack=79 means "I have bytes 1 to 78, send 79 next".

## Attack scenarios

- **SYN flood**: many half-open connections fill the server's backlog.
- **Port scanning**: SYN, connect, FIN, NULL and Xmas scans read TCP behaviour.
- **TCP reset injection**: forged RST packets end connections (needs correct sequence numbers).
- **Session hijacking**: on-path attackers inject data into unencrypted connections.
- **Slow attacks**: holding many connections open with tiny, slow requests.

## Common mistakes

- Treating "filtered" as "closed".
- Confusing a listening socket (LISTEN) with an established one.
- Believing TCP provides security. It provides reliability; TLS provides confidentiality and integrity.

## Defences

- SYN cookies and backlog tuning against SYN floods.
- Firewalls that allow only required ports, with connection tracking.
- TLS for all sensitive traffic, which defeats injection and hijacking.
- Timeouts and connection limits against slow attacks.
- Monitor for scan patterns (many ports, many SYNs, few completed connections).

## Practical exercises

1. Complete the "Capture a TCP handshake" lab.
2. Run `ss -tlnp` and identify which process listens on each port.
3. Scan a lab VM with `nmap -sS` and `nmap -sT` while capturing traffic, then explain the difference.

## Revision questions

1. What four values identify a TCP connection?
2. How does TCP achieve reliable, ordered delivery?
3. How does a SYN scan distinguish open, closed and filtered ports?
4. What is a SYN flood and how do SYN cookies help?
5. What does TCP not provide that TLS does?
