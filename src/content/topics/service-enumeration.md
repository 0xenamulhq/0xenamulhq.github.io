---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Service enumeration",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 215,
  "prerequisites": [
    "port-scanning"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "port-scanning",
    "fingerprinting",
    "active-reconnaissance",
    "vulnerability-identification"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nmap",
    "nc",
    "curl",
    "enum4linux-ng"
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
      "title": "Nmap: service and version detection",
      "url": "https://nmap.org/book/vscan.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

After you know a port is open, enumeration asks *what exactly is listening and how does it behave*. A bare "port 445 open" becomes "file sharing service, version X, with these shares and a guest policy".

## Definition

Interacting with identified services to determine software, version, configuration, accessible resources and authentication behaviour.

## Why it matters

Vulnerabilities and misconfigurations are specific to a service and version. Good enumeration turns open ports into concrete, testable leads and cuts wasted effort.

## Core concepts

- **Banner and version detection**: what the service announces about itself.
- **Protocol-specific checks**: web (paths, methods), file sharing (shares, null/guest access), databases (auth required?), mail, DNS.
- **Authentication state**: anonymous access, default credentials policy, rate limiting.
- **Misconfiguration versus vulnerability**: exposed-by-design features often matter more than exploits.

## How it works

For each open service: identify it, read what it says, check documented-by-default behaviours, record version and config observations, then hand the interesting ones to [Vulnerability identification](../topics/vulnerability-identification/).

## Worked example

Port 80 on a lab host shows a directory listing at `/backup/` and a version header. You note both. The listing is the finding; the version tells you which advisories to read.

## Where to learn (free resources)

HackTricks pentesting-by-port pages, TryHackMe and HTB Academy enumeration modules.

## Defences

Disable banners and listings, require authentication, limit exposure, keep services patched, and monitor for enumeration patterns.

## Revision questions

- Why is a misconfiguration sometimes more valuable than a CVE?
- What do you record after enumerating a service?
