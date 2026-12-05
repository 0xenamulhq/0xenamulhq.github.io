---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Passive reconnaissance",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 209,
  "prerequisites": [
    "reconnaissance"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reconnaissance",
    "asset-discovery",
    "subdomain-discovery",
    "dns-enumeration",
    "scope-and-authorization"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "whois",
    "dig",
    "theharvester"
  ],
  "tools": [
    "amass",
    "subfinder"
  ],
  "references": [
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "OWASP WSTG: conduct search engine discovery",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Passive recon gathers information *without touching the target*. You read what the internet already knows: public DNS data, certificate logs, search engines, code repositories, job posts.

## Definition

Collecting target information from third-party and public sources so no request reaches the target's own systems, leaving little or no trace in their logs.

## Why it matters

It is quiet, safe and often surprisingly rich. It also gives a head start on active testing and is allowed in nearly every engagement.

## Core concepts

- **Certificate transparency logs**: public records of issued certificates that reveal hostnames.
- **Public DNS and WHOIS data**: registrars, name servers, ownership hints.
- **Search engine operators ("dorking")**: site, filetype and inurl queries for exposed documents.
- **Code and package hosts**: public repositories sometimes contain hostnames, endpoints or committed secrets.
- **Third-party datasets**: internet-wide scan databases.

## How it works

Start with the root domain: WHOIS and DNS records, then certificate transparency for hostnames, then search-engine queries for documents and login pages, then public code search for the organisation's name. Normalise everything into a deduplicated asset list.

## Worked example

On a practice domain you query certificate logs and find `staging.lab.example.test` and `vpn.lab.example.test`. A public repository of the (fictional) company mentions an `/internal-api/v2/` path. None of this touched the target.

## Where to learn (free resources)

TryHackMe OSINT rooms, HackTricks external recon, OWASP WSTG search-engine discovery.

## Defences

Review what your organisation exposes publicly: scrub secrets from repositories, limit metadata in documents, prefer wildcard certificates carefully, and watch certificate logs for lookalike or unexpected names.

## Revision questions

- Why do certificate logs expose hostnames?
- What counts as "passive"?
