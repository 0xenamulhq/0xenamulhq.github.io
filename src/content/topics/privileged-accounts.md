---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory risk",
  "title": "Privileged accounts",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 256,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "privileged-access-management-pam",
    "windows-authentication",
    "ad-security-hardening",
    "kerberos"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "whoami",
    "nltest"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Active Directory modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Active Directory methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "MITRE ATT&CK: Credential Access (TA0006)",
      "url": "https://attack.mitre.org/tactics/TA0006/",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK: Valid Accounts (T1078)",
      "url": "https://attack.mitre.org/techniques/T1078/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Some accounts can do far more than others: domain admins, enterprise admins, backup operators, service accounts with wide access. Compromise one of these and the whole environment is yours. Most AD security is about knowing, shrinking and protecting that list.

## Definition

Privileged accounts are identities with elevated rights over many systems or over the identity platform itself, including built-in administrative groups, delegated-admin accounts, service accounts and shared local administrator accounts.

## Why it matters

Attackers rarely need an exploit once they hold a privileged credential. Auditors and employers expect you to identify privileged accounts and explain how to reduce and protect them.

## Mental model

Privilege is a **graph**, not a list. An account is effectively privileged if it can *reach* admin through any path: group membership, ACL rights, delegation, GPO control, local admin rights, session on a host where an admin is logged in. Count every path, not just the obvious group.

## Core concepts

- **Built-in groups**: Domain Admins, Enterprise Admins, Administrators, Account/Backup Operators.
- **Effective privilege**: rights from nested groups and ACLs.
- **Service accounts**: often over-privileged, with old non-expiring passwords.
- **Tiering**: separating domain-level, server-level and workstation-level admin.
- **Least privilege and just-in-time access**: see [PAM](../topics/privileged-access-management-pam/).

## How it works

Enumerate group membership (including nested), review who can modify privileged objects, find service accounts and their rights, then compare actual use against need. Put admin work on dedicated accounts and hosts.

## Deep dive

**Hidden privilege.** Write access to a group, to a user in a group, or to a GPO linked to a DC can equal admin. Graph tools show these indirect routes.

**Admin sessions.** An admin who logs on to a workstation leaves usable credentials there; this is the heart of the tiering model.

**Service accounts** frequently hold the most real power and the least oversight.

**Break-glass accounts** need strong protection and alerting.

## Whitebox: source to sink

Source: a delegation or group-membership change; sink: control of a privileged object.

```text
Source : helpdesk group has GenericAll on an OU containing admin users
Sink   : helpdesk can reset an admin's password
Risk   : helpdesk compromise equals domain compromise
Fix    : remove the ACE, delegate only specific rights, audit the ACL, tier admin accounts
```

## Detection and evidence

Alert on changes to privileged groups, new members, logons of admin accounts to non-admin hosts, and ACL changes on sensitive objects.

## Common mistakes

Counting only Domain Admins, ignoring ACLs and service accounts, reusing admin accounts for daily work.

## Defences

Tiered administration, dedicated admin accounts and workstations, gMSAs, Protected Users, JIT/JEA access, continuous review ([AD security hardening](../topics/ad-security-hardening/)).

## Practise this (labs, in order)

1. In your lab domain list members of privileged groups, including nested ones.
2. Run BloodHound against your own lab and read the shortest paths to Domain Admins.
3. HTB Academy and TryHackMe AD labs for enumeration (on their environments).
4. Draft a "least-privilege fix list" from what you found.

## Chains

Foothold → harvest of credentials on a host → admin session → privileged account → domain. See the Chaining playbook for the capability method.

## Study real reports

Public incident write-ups and ATT&CK Valid Accounts material show privilege abuse as a common thread; note how often the start was a single over-privileged account.

## Interview questions

1. Which accounts are privileged beyond Domain Admins?
2. What is the tier model and why does it help?
3. How can an ACL equal admin?
4. Why are service accounts risky?
5. What is just-in-time access?

## Revision questions

- Why is privilege a graph?
- Name two controls that protect admin credentials.
