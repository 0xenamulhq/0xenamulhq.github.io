---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Active reconnaissance",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 210,
  "prerequisites": [
    "reconnaissance"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reconnaissance",
    "port-scanning",
    "service-enumeration",
    "fingerprinting",
    "rules-of-engagement"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nmap",
    "nc",
    "curl"
  ],
  "tools": [
    "nmap",
    "burp-suite"
  ],
  "references": [
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Nmap Reference Guide",
      "url": "https://nmap.org/book/man.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Active recon means sending traffic to the target to learn about it: scanning ports, requesting pages, crawling. It is more informative than passive recon, but it is visible, so it needs permission and care.

## Definition

Direct interaction with in-scope systems to discover live hosts, open services, technologies and content.

## Why it matters

Only active probing shows what is actually running and reachable. It also carries risk: aggressive scans can slow or crash fragile systems, so [Rules of engagement](../topics/rules-of-engagement/) apply.

## Core concepts

- **Host discovery**: which addresses answer.
- **Port and service probing**: which ports are open and what listens there.
- **Crawling and content discovery**: pages, endpoints and files.
- **Rate and timing**: controls that keep load acceptable.
- **Footprint**: the traces you leave in logs.

## How it works

Begin gently: resolve and probe the in-scope list, then scan common ports, then deeper services only where needed. Throttle by default. Save raw output so you can reproduce and report.

## Worked example

Against a lab VM you run a top-ports scan with a modest timing template, see ports 22, 80 and 8080, fetch the HTTP banner, and decide to look at 8080 first because it serves an admin interface.

## Where to learn (free resources)

Nmap reference guide, TryHackMe Nmap rooms, HTB Academy network enumeration modules, your own VMs.

## Defences

Rate-limit and monitor scans, close unused ports, filter management interfaces, and alert on bursts of connection attempts.

## Revision questions

- Why throttle active scans?
- What is the difference between host discovery and port scanning?
