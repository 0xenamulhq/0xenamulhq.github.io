---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "Reconnaissance",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 208,
  "prerequisites": [
    "rules-of-engagement"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "passive-reconnaissance",
    "active-reconnaissance",
    "asset-discovery",
    "scope-and-authorization",
    "vulnerability-identification"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "whois",
    "dig",
    "nmap"
  ],
  "tools": [
    "amass",
    "subfinder",
    "nmap"
  ],
  "references": [
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger: mapping the attack surface",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Web Security Testing Guide: information gathering",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Recon is learning what is there before you test it. A tester who skips recon tests the one page they were handed; a tester who does it well finds the forgotten admin panel, the old API version and the staging copy.

## Definition

Reconnaissance is the information-gathering phase that maps a target's assets, technologies, people and exposed surface. It splits into **passive** (no direct contact with the target) and **active** (you send traffic to the target).

## Why it matters

Most high-value findings come from places others did not look: unlisted endpoints, legacy hosts, exposed files and mis-set cloud resources. Recon turns a small visible scope into a full attack surface and tells you where to spend your hours.

## Core concepts

- **Attack surface**: every place an attacker can interact with the system.
- **Passive vs active**: certificates and search engines (passive) versus scanning and crawling (active).
- **Asset inventory**: domains, subdomains, IPs, ports, apps, APIs, cloud buckets.
- **Technology fingerprint**: frameworks, servers and versions that suggest likely weaknesses.
- **Signal vs noise**: recon produces thousands of lines; the skill is picking what matters.

## How it works

1. Confirm scope ([Scope and authorization](../topics/scope-and-authorization/)).
2. Passive first: [Passive reconnaissance](../topics/passive-reconnaissance/) for domains, certificates, public code and leaked references.
3. Then [Asset discovery](../topics/asset-discovery/) and [Subdomain discovery](../topics/subdomain-discovery/).
4. Active: [Port scanning](../topics/port-scanning/), [Service enumeration](../topics/service-enumeration/), [Fingerprinting](../topics/fingerprinting/).
5. Record everything in one notes file, grouped by asset, with a column for "worth a closer look".

## Worked example

On a lab target `lab.example.test` you list subdomains passively, resolve them, confirm which are in scope, probe the live ones for HTTP, and note that `old-api.lab.example.test` runs an older framework version than `api.`. That single observation becomes the first thing you test.

## Where to learn (free resources)

HackTricks methodology pages, OWASP WSTG information-gathering chapter, HTB Academy and TryHackMe recon rooms, plus your own home lab.

## Defences

Defenders reduce the surface: retire unused hosts and DNS records, avoid leaking versions in headers and error pages, keep asset inventories current and monitor certificate transparency for surprises.

## Revision questions

- Passive versus active recon: give an example of each.
- Why is recon about decisions, not just data?
