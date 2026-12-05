---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "LDAP",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 251,
  "prerequisites": [
    "active-directory"
  ],
  "subtopics": [],
  "alsoIn": [
    "b16-identity-and-access-management"
  ],
  "related": [
    "active-directory",
    "domain-controllers",
    "kerberos",
    "ntlm"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: LDAP overview",
      "url": "https://learn.microsoft.com/previous-versions/windows/desktop/ldap/lightweight-directory-access-protocol-ldap-api",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Windows / AD methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

LDAP is the language used to ask a directory questions: find a user, list a group, read an attribute.

## Definition

The Lightweight Directory Access Protocol queries and modifies directory services; AD exposes LDAP (389) and LDAPS (636) with Kerberos or NTLM authentication.

## Why it matters

Any authenticated domain user can read much of the directory over LDAP, which makes it the source of data for enumeration and path analysis.

## Core concepts

- **Distinguished names (DNs)** and attributes.
- **Search filters**.
- **Bind**: authentication.
- **LDAP signing and channel binding**.
- **LDAPS**: TLS-protected.

## How it works

1. Client binds to a DC.
2. Client sends a search with a filter.
3. DC returns matching entries.
4. Modifications require rights.

## Worked example

In a lab, run a read-only search for users in a domain with a standard tool and see which attributes are visible to an ordinary user.

## Attack scenarios

Enumeration through LDAP maps users, groups and ACLs; unsigned LDAP supports relay.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Require LDAP signing and channel binding, use LDAPS, restrict anonymous binds, monitor heavy queries.

## Revision questions

- What can any domain user read?
- What does LDAP signing prevent?
