---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Networking and security",
  "title": "Linux networking",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 45,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ssh",
    "tcp-ip-model",
    "linux-security-hardening",
    "port-scanning"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ip-addr",
    "ip-route",
    "ss",
    "netstat",
    "ping",
    "traceroute"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: ip(8)",
      "url": "https://man7.org/linux/man-pages/man8/ip.8.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux Fundamentals",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Linux has built-in tools to see and change its network settings: addresses, routes, open ports and connections.

## Definition

Linux networking comprises interfaces, IP configuration, routing, name resolution, sockets and a packet filter (netfilter/nftables), inspected with `ip`, `ss`, `ping` and similar tools.

## Why it matters

Enumerating listening ports and routes is routine; hardening means exposing only what is needed.

## Core concepts

- **Interfaces and addresses**.
- **Routing table**.
- **Listening sockets**: `ss -tulpn`.
- **DNS resolver config**.
- **Firewall rules**.

## How it works

1. Packet leaves via the routing decision.
2. Netfilter hooks apply rules.
3. Sockets deliver data to processes.
4. DNS resolves names.

## Worked example

`ip -br a`, `ip r` and `ss -tulpn` on a lab VM; list every listening service and ask if it needs to be reachable.

## Attack scenarios

Unneeded listeners, services bound to all interfaces and permissive firewalls expand the attack surface.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Bind to localhost where possible, default-deny firewall, remove unused services.

## Revision questions

- What does `ss -tulpn` show?
- Why bind a service to 127.0.0.1?
