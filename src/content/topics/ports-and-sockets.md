---
{
  "domain": "b3-computer-networking",
  "subject": "Core protocols",
  "title": "Ports and sockets",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 62,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tcp",
    "udp",
    "port-scanning",
    "service-enumeration",
    "firewalls",
    "sockets"
  ],
  "written": true,
  "commands": [
    "ss",
    "netstat",
    "nc",
    "nmap"
  ],
  "tools": [
    "nmap"
  ],
  "roles": [
    "network-penetration-tester",
    "network-security-engineer",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 6335: IANA Service Name and Port Number Registry Procedures",
      "url": "https://www.rfc-editor.org/rfc/rfc6335",
      "kind": "standard"
    },
    {
      "title": "man7.org: ss(8)",
      "url": "https://man7.org/linux/man-pages/man8/ss.8.html",
      "kind": "official"
    },
    {
      "title": "man7.org: socket(7)",
      "url": "https://man7.org/linux/man-pages/man7/socket.7.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

An IP address gets a packet to the right **building**. The **port** gets it to the right **office** inside: port 443 for the web server, 22 for SSH, 3306 for MySQL. A **socket** is one end of a conversation: an IP address plus a port plus a protocol, opened by a program. When a program "listens on port 8080", it has opened a socket waiting for visitors.

## Definition

A port is a 16-bit number (0 to 65535) that identifies a process-level endpoint for TCP or UDP on a host. A socket is the operating-system object a program uses to send and receive network data; a network connection is identified by the combination of protocol, local IP and port, and remote IP and port.

## Why it matters

- Scanning finds open ports; enumeration then identifies the service behind each one.
- Every open port is attack surface. Defenders aim to have only necessary ones.
- During incident response, `ss`/`netstat` show which process is talking to which remote address (backdoors, reverse shells, C2).

## Core concepts

- **Ranges**: 0 to 1023 well-known (binding needs root/admin on most systems), 1024 to 49151 registered, 49152 to 65535 dynamic/ephemeral (client side).
- **Ephemeral ports**: your browser uses a random high port as its source port.
- **TCP and UDP ports are separate**: TCP 53 and UDP 53 are different sockets.
- **Bind address**: `0.0.0.0` (all IPv4 interfaces), `127.0.0.1` (local only), `[::]` (all IPv6).
- **Common ports to know**: 21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 135 MSRPC, 139/445 SMB, 143 IMAP, 161 SNMP (UDP), 389 LDAP, 443 HTTPS, 1433 MSSQL, 3306 MySQL, 3389 RDP, 5432 PostgreSQL, 5985 WinRM, 6379 Redis, 8080 alternate HTTP.

## How it works

```bash
ss -tulnp        # t=TCP u=UDP l=listening n=numeric p=process (run with sudo to see all)
```

```text
Netid State  Local Address:Port  Process
tcp   LISTEN 0.0.0.0:22          users:(("sshd",pid=812))
tcp   LISTEN 127.0.0.1:3306      users:(("mysqld",pid=990))
tcp   LISTEN *:8080              users:(("java",pid=1440))
```

Here MySQL is safe from the network (bound to loopback); the Java app listens on every interface.

A minimal listening socket in Python:

```python
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)  # TCP
s.bind(("127.0.0.1", 9000))
s.listen()
conn, addr = s.accept()       # blocks until a client connects
print("client", addr)
```

Test it from another terminal with `nc 127.0.0.1 9000`.

## Worked example: investigating a suspicious connection

```bash
sudo ss -tnp state established
```

```text
ESTAB 10.0.0.15:43918  203.0.113.50:4444  users:(("bash",pid=3311))
```

A `bash` process with an established outbound connection to port 4444 on an unknown internet address is a classic reverse shell pattern. Next steps: check the process tree (`ps -fp 3311`, `pstree -p`), its parent, how it started, and preserve evidence before killing it.

## Attack scenarios

- Exposed management ports (RDP, SSH, database, Redis) reachable from the internet.
- Services bound to `0.0.0.0` that were meant for localhost.
- Reverse shells and bind shells using unusual ports.
- Port knocking or high ports used to hide backdoors.

## Common mistakes

- Assuming a service is safe because it uses a non-standard port.
- Forgetting UDP when listing exposed services.
- Binding development servers to all interfaces on shared networks.

## Defences

- Bind services to `127.0.0.1` when they do not need network access.
- Host and network firewalls allowing only required ports from required sources.
- Regular external and internal port scans of your own assets.
- Monitor for new listening ports and unusual outbound connections.

## Practical exercises

1. Run `sudo ss -tulnp` on your machine and justify every listening port.
2. Run the Python listener above and find it in `ss` output.
3. Learn the common ports list by heart and test yourself with flashcards in the revision page.

## Revision questions

1. What range are well-known ports, and why do they usually need root?
2. What is the difference between binding to `0.0.0.0` and `127.0.0.1`?
3. What identifies a single TCP connection?
4. Which ports do SMB, RDP, LDAP and WinRM use?
5. What pattern in `ss` output suggests a reverse shell?
