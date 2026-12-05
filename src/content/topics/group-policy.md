---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "Group Policy",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 242,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "organizational-units",
    "ad-security-hardening",
    "windows-registry"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Group Policy overview",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview",
      "kind": "official"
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

Group Policy is how domain administrators push settings and scripts to thousands of machines at once.

## Definition

Group Policy Objects (GPOs) linked to sites, domains and OUs configure security settings, software, scripts and preferences on computers and users.

## Why it matters

Control of a GPO equals control of the machines it applies to, so GPO permissions are a classic AD attack path and hardening target.

## Core concepts

- **GPO**: collection of settings.
- **Links and scope**: where it applies.
- **Security filtering**: who it applies to.
- **SYSVOL**: where policy files live.
- **Delegation**: who can edit GPOs.

## How it works

1. Admin creates and links a GPO.
2. Clients refresh policy.
3. Settings and scripts apply.
4. Results can be viewed with reporting tools.

## Worked example

In a lab domain, view GPO permissions; if a low-privilege group can edit a GPO linked to servers, that is a high-impact finding.

## Attack scenarios

Edit rights on a GPO or on SYSVOL scripts can push code to many hosts; credentials stored in old policy preferences exposed in SYSVOL are another classic finding.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege GPO delegation, audit changes, remove stored passwords from policies, protect SYSVOL.

## Revision questions

- Why is edit access to a GPO powerful?
- What lives in SYSVOL?
