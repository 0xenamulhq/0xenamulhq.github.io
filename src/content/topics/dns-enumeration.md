---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Information gathering",
  "title": "DNS enumeration",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 212,
  "prerequisites": [
    "dns"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dns",
    "subdomain-discovery",
    "passive-reconnaissance",
    "asset-discovery"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "dig",
    "nslookup",
    "dnsrecon",
    "whois"
  ],
  "tools": [
    "amass"
  ],
  "references": [
    {
      "title": "RFC 1035: Domain names implementation and specification",
      "url": "https://www.ietf.org/rfc/rfc1035",
      "kind": "standard"
    },
    {
      "title": "HackTricks: pentesting methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

DNS enumeration asks DNS for everything it will tell you about a domain: records, name servers, mail servers, hints about internal naming.

## Definition

Querying DNS to list a domain's records and infrastructure (A, AAAA, CNAME, MX, NS, TXT, SRV and others) and to infer structure and ownership.

## Why it matters

Records show where services live, which providers are used (mail, CDN, SaaS) and sometimes forgotten hosts. TXT records can reveal third-party services in use.

## Core concepts

- **Record types**: A/AAAA address, CNAME alias, MX mail, NS name servers, TXT text, SRV services.
- **Zone transfer**: a mechanism to copy a whole zone; properly configured servers refuse it for outsiders. See [DNS](../topics/dns/).
- **Dangling records**: CNAMEs pointing at a service that no longer exists, a path to subdomain takeover.
- **Reverse DNS**: mapping an IP back to a name.

## How it works

Query the common record types for the root and for discovered names, check the authoritative name servers, note CNAME targets and third-party providers, and test refusal of zone transfers only where the rules allow.

## Worked example

On a lab domain, a CNAME for `help.lab.example.test` points to a provider hostname that returns "not claimed". That is a candidate takeover to *report*, not to exploit beyond proving ownership of an unused name with your own harmless marker, within the rules.

## Where to learn (free resources)

RFC 1035, TryHackMe DNS rooms, HackTricks DNS pages.

## Defences

Disallow zone transfers, remove dangling records during decommissioning, keep TXT records minimal, use split-horizon DNS for internal names and monitor changes.

## Revision questions

- What is a dangling CNAME and why is it risky?
- Why should zone transfers be refused?
