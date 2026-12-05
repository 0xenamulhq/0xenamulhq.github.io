---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Port scanning",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 214,
  "prerequisites": [
    "ports-and-sockets",
    "tcp-three-way-handshake"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-reconnaissance",
    "service-enumeration",
    "tcp",
    "tcp-three-way-handshake",
    "tcp-flags"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nmap",
    "masscan",
    "nc"
  ],
  "tools": [
    "nmap"
  ],
  "references": [
    {
      "title": "Nmap Reference Guide",
      "url": "https://nmap.org/book/man.html",
      "kind": "official"
    },
    {
      "title": "Nmap Network Scanning (free online edition)",
      "url": "https://nmap.org/book/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A port scan checks which doors on a machine are open. Each open port is a service you may be able to talk to.

## Definition

Sending probes to a host's TCP/UDP ports and interpreting the replies to classify each port as open, closed or filtered.

## Why it matters

It reveals what the host exposes: remote administration, databases, web servers, forgotten services. Open ports are your list of things to enumerate next.

## Core concepts

- **Open / closed / filtered**: answered, refused, or silent (usually a firewall).
- **TCP connect and SYN scans**: complete or partial handshakes ([TCP three-way handshake](../topics/tcp-three-way-handshake/)).
- **UDP scanning**: slower and less reliable, but important (DNS, SNMP).
- **Timing and rate**: speed versus noise and reliability.
- **Port numbers are conventions**: a web server can listen on any port.

## How it works

Scan common ports first, then all 65,535 if scope and time allow, then run version detection only on the open ones. Throttle to the RoE. Save results in a format you can parse later.

## Worked example

On a lab VM a quick scan shows 22, 80, 3306. The wide scan also reveals 8443. Version detection shows a MySQL server reachable from the network, a worthwhile finding in itself: a database should not be exposed.

## Where to learn (free resources)

The Nmap book and reference guide, TryHackMe Nmap rooms, your own VMs.

## Defences

Default-deny firewalling, bind internal services to localhost or private interfaces, expose only what is required, patch exposed services and alert on scan patterns.

## Revision questions

- What does a "filtered" result usually mean?
- Why scan all ports at least once on an authorised target?
