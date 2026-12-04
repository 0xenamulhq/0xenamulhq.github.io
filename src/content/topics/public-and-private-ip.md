---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "Public and private IP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 53,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ipv4-and-ipv6",
    "nat-and-pat",
    "subnetting-and-cidr",
    "server-side-request-forgery",
    "network-segmentation"
  ],
  "written": true,
  "commands": [
    "ip-addr",
    "curl",
    "whois",
    "ipcalc"
  ],
  "tools": [
    "nmap"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "RFC 1918: Address Allocation for Private Internets",
      "url": "https://www.rfc-editor.org/rfc/rfc1918",
      "kind": "standard"
    },
    {
      "title": "RFC 6890: Special-Purpose IP Address Registries",
      "url": "https://www.rfc-editor.org/rfc/rfc6890",
      "kind": "standard"
    },
    {
      "title": "RFC 6598: IANA-Reserved IPv4 Prefix for Shared Address Space",
      "url": "https://www.rfc-editor.org/rfc/rfc6598",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A **private IP** is like a room number inside a hotel: room 204 exists in thousands of hotels, and it only means something inside this building. A **public IP** is the hotel's street address, unique in the whole world. Your laptop has a private address (`192.168.1.20`); your router shares one public address with everyone at home, using NAT.

## Definition

Public IP addresses are globally unique and routable on the internet, allocated through regional internet registries. Private IPv4 addresses (RFC 1918) are reserved for internal networks and are not routed on the public internet: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`. Other special ranges (RFC 6890) include loopback, link-local, carrier-grade NAT and documentation ranges.

## Why it matters

- Scoping: a pentest scope lists public ranges (external test) or private ranges (internal test). Confusing them means testing the wrong systems.
- Logs: a private source IP in a web log often means traffic came through a proxy or load balancer, so the real client IP is elsewhere.
- SSRF: "internal" addresses are exactly what an attacker tries to reach through a vulnerable server.

## Core concepts

| Range | Purpose |
|---|---|
| `10.0.0.0/8` | private (large organisations, cloud VPCs) |
| `172.16.0.0/12` | private (`172.16.0.0` to `172.31.255.255`, Docker uses `172.17.0.0/16` by default) |
| `192.168.0.0/16` | private (homes, small offices) |
| `100.64.0.0/10` | carrier-grade NAT (ISP shared space) |
| `127.0.0.0/8` | loopback |
| `169.254.0.0/16` | link-local, and the cloud metadata address `169.254.169.254` |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | documentation examples (never real hosts) |

IPv6 equivalents: `fc00::/7` (unique local), `fe80::/10` (link-local), `::1` (loopback). Global IPv6 addresses are public by default, so firewalls matter more.

## How it works

```bash
ip -4 addr show | grep inet          # your private address
curl -s https://ifconfig.me ; echo   # the public address the internet sees (a third-party service)
whois 8.8.8.8 | grep -i -E "orgname|netrange"   # who owns a public range
```

A home connection: laptop `192.168.1.20` → router translates to its public IP `203.0.113.45` → web server sees only `203.0.113.45`.

## Worked example: reading a web log

```text
10.0.3.12 - - [04/Dec/2026:14:02:11] "GET /login HTTP/1.1" 200 "X-Forwarded-For: 198.51.100.77"
```

`10.0.3.12` is private, so it is the load balancer, not the visitor. The visitor is in `X-Forwarded-For`, but that header can be faked unless only the trusted load balancer sets it. An analyst who blocks `10.0.3.12` would block the load balancer and everyone behind it.

## Attack scenarios

- SSRF payloads targeting private ranges and `169.254.169.254` to read cloud credentials.
- Spoofed `X-Forwarded-For: 127.0.0.1` to look "internal" to a badly configured app.
- Internal services exposed publicly by mistake (a database with a public IP).
- DNS rebinding: a public name that later resolves to a private address.

## Common mistakes

- Thinking "private IP" means "safe". Attackers inside the network, or SSRF, reach private addresses.
- Treating `172.0.0.0/8` as private. Only `172.16.0.0/12` is.
- Using real public addresses in documentation instead of the reserved example ranges.

## Defences

- Keep management interfaces and databases on private networks, and firewall them anyway.
- In SSRF protection, resolve the hostname and block private, loopback, link-local and metadata ranges (IPv4 and IPv6) after resolution.
- Trust `X-Forwarded-For` only from known proxies.
- Use cloud metadata protections (such as IMDSv2 on AWS).

## Practical exercises

1. Classify these addresses: `172.20.5.4`, `172.32.0.1`, `100.70.1.1`, `169.254.169.254`, `203.0.113.9`.
2. Compare your private IP with the public IP shown by an IP-check website.
3. Write the list of ranges an SSRF filter must block, including IPv6.

## Revision questions

1. List the three RFC 1918 private ranges.
2. Why is `172.32.0.1` not private?
3. What is special about `169.254.169.254` in cloud environments?
4. Why might every request in a web log come from the same private IP?
5. Which ranges are reserved for documentation and examples?
