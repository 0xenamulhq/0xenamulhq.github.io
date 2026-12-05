---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Subdomain discovery",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 213,
  "prerequisites": [
    "dns"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "asset-discovery",
    "dns-enumeration",
    "passive-reconnaissance",
    "reconnaissance"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "subfinder",
    "amass",
    "assetfinder",
    "httpx",
    "ffuf"
  ],
  "tools": [
    "subfinder",
    "amass",
    "ffuf"
  ],
  "references": [
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger Research and bounty community write-ups",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Subdomain discovery finds names like `api.example.com`, `staging.example.com`, `old.example.com`. Each is another front door.

## Definition

Enumerating hostnames under a domain using passive sources (certificate logs, public datasets), active brute-forcing with wordlists, and permutations of known names.

## Why it matters

Subdomains often host admin tools, test environments and legacy apps with weaker controls than the main site, and some are takeover candidates.

## Core concepts

- **Passive sources**: certificate transparency, search engines, public DNS datasets.
- **Brute force and permutation**: guessing names from wordlists and variations of known ones.
- **Wildcard DNS**: a domain that answers for any name; you must detect and filter it.
- **Resolution and probing**: confirm each name resolves, then whether it serves HTTP.
- **Takeover candidates**: names whose target service is unclaimed.

## How it works

Collect passive results, deduplicate, resolve, detect wildcard behaviour, optionally brute-force within rate limits, probe for web services, and triage by scope and interest.

## Worked example

Passive data gives 60 names; resolution leaves 25; probing leaves 14 web hosts. `dev-` and `old-` prefixed hosts show login pages and older banners, so they go to the top of the testing list, after a scope check.

## Where to learn (free resources)

Tool docs for Subfinder and Amass, bounty write-ups on Hacktivity, TryHackMe recon rooms.

## Defences

Avoid publishing internal names in certificates where possible, protect all hosts equally, remove records for retired services and monitor for unexpected new names.

## Revision questions

- What is wildcard DNS and how does it distort results?
- Why probe after resolving?
