---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "DNS in Active Directory",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 252,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dns-enumeration",
    "active-directory",
    "domain-controllers",
    "ldap"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "dig"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: DNS and AD DS",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/integrating-ad-ds-into-an-existing-dns-infrastructure",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

AD cannot work without DNS: clients find domain controllers by DNS records.

## Definition

AD-integrated DNS stores SRV and host records that locate DCs and services, replicated with the directory.

## Why it matters

DNS misconfiguration breaks logon and is a source of information and some attacks on internal networks.

## Core concepts

- **SRV records** for DCs and Kerberos/LDAP.
- **AD-integrated zones**.
- **Dynamic updates**: secure vs insecure.
- **Zone transfers**.
- **Scavenging**.

## How it works

1. Client queries SRV records for the domain.
2. DNS returns DC names.
3. Client contacts the DC.
4. Dynamic updates keep records current.

## Worked example

In a lab, query `_ldap._tcp.dc._msdcs.<domain>` and note the DCs returned.

## Attack scenarios

Insecure dynamic updates, open zone transfers and stale records give information or spoofing chances.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Secure-only dynamic updates, restrict transfers, clean stale records, monitor DNS.

## Revision questions

- Why does AD need DNS?
- What do SRV records do?
