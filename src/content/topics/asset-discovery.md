---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Asset discovery",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 211,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reconnaissance",
    "subdomain-discovery",
    "passive-reconnaissance",
    "scope-and-authorization"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "amass",
    "subfinder",
    "assetfinder",
    "httpx"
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
      "title": "OWASP WSTG: map application architecture",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Asset discovery builds the list of everything an organisation exposes: domains, hosts, apps, APIs, buckets. You cannot test what you do not know exists.

## Definition

The process of enumerating and validating an organisation's internet-facing assets and attributing them to the target.

## Why it matters

Forgotten and unmanaged assets (shadow IT, old staging, acquired companies) are where many serious bugs live. Bounty hunters who find assets others missed find bugs others missed.

## Core concepts

- **Seed**: root domains and known ranges you start from.
- **Expansion**: finding related names via certificates, DNS, reverse lookups and linked pages.
- **Validation**: confirming an asset resolves, responds and belongs to the target.
- **Attribution and scope**: deciding whether a found asset is in scope.

## How it works

Seed, expand passively, resolve to IPs, probe for HTTP/HTTPS, take notes on titles and technologies, then triage by interest and scope. Re-run periodically; assets change.

## Worked example

From `lab.example.test` you gather 40 names, 18 resolve, 11 serve web content, and 3 share a login page with an older version string. Two are in scope; one belongs to a vendor and is excluded.

## Where to learn (free resources)

HackTricks external recon, bounty write-ups on HackerOne Hacktivity, tool docs for Amass and Subfinder.

## Defences

Maintain an up-to-date asset inventory, decommission old hosts, standardise onboarding for new services and monitor DNS and certificates.

## Revision questions

- Why validate assets after discovery?
- Why are forgotten hosts high value?
