---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory risk",
  "title": "AD attack paths",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 257,
  "prerequisites": [
    "kerberos",
    "ntlm",
    "delegation"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "privileged-accounts",
    "kerberos",
    "ntlm",
    "windows-authentication",
    "lateral-movement-concepts"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "bloodhound",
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

An attack path in Active Directory is a chain of small permissions and misconfigurations that together lead from an ordinary user to a very powerful one. No single link looks dangerous; the *chain* is the vulnerability.

## Definition

An AD attack path is a sequence of relationships (group membership, ACL rights, session, delegation, trust, service-account use) that lets a principal reach a higher-privileged one. Finding and cutting such paths is the core of AD assessment and defence.

## Why it matters

This is the part of internal testing that most resembles the "chaining" you practise on the web: low-impact links combine into domain-level impact. It is also why graph analysis tools exist.

## Mental model

Draw AD as a **graph**: nodes are users, groups, computers and policies; edges are "can do X to". A path is any route to a high-value node. Defence cuts edges; testing finds routes. Remember the rule: *an edge is only as safe as the account that holds it*.

## Core concepts

- **Edges**: member of, admin to, has session on, can reset password, can write to, can delegate to.
- **High-value targets**: Domain Admins, DCs, certificate and backup infrastructure.
- **Starting point**: any assumed-breach or low-privilege foothold.
- **Shortest path**: the route with the fewest steps, often the most realistic.
- **Tiering**: the design that makes paths impossible by separating admin tiers.

## How it works

1. Collect relationship data from a lab domain with an authorised collector.
2. Load it into a graph tool; mark the foothold as owned and the target as high value.
3. Read the shortest paths and ask, for each edge, why it exists and who needs it.
4. Fix edges, then recollect and confirm the path is gone.

## Deep dive

**Path families (conceptual).** Credential exposure on hosts where admins log on; excessive ACL rights on users/groups/GPOs; service accounts with weak secrets and wide rights ([Kerberos](../topics/kerberos/)); legacy NTLM trust ([NTLM](../topics/ntlm/)); unconstrained or poorly scoped delegation; misconfigured certificate services; trusts between domains/forests.

**Why defenders miss them.** Each permission was granted for a legitimate reason at a different time; nobody reviews the *combination*.

**Reporting a path.** Show the chain as a diagram, list each edge with its cause, and give the cheapest edge to remove ([Reporting](../topics/reporting/)).

**Scope.** AD testing is intrusive by nature; assumed-breach scoping and explicit rules matter ([Rules of engagement](../topics/rules-of-engagement/)).

## Whitebox: source to sink

Source: a low-privileged user's permissions; sink: a high-value object.

```text
user alice   -> member of group Support
group Support-> can reset password on svc_deploy
svc_deploy   -> local admin on build servers
build server -> admin session of a Domain Admin
Path length 4. Cheapest fix: remove "reset password" from Support.
```

## Detection and evidence

Monitor changes to ACLs and groups, spikes in directory queries from ordinary hosts, unusual authentication chains, and admin sessions on lower-tier machines. Re-run path analysis after changes.

## Common mistakes

Fixing only the endpoint you saw, not re-checking afterwards; reporting a long tool output instead of a path and a fix; testing outside the agreed lab or scope.

## Defences

Tiered administration, least-privilege ACLs, gMSAs, LAPS, signing and NTLM restriction, certificate-service hardening, regular graph review ([AD security hardening](../topics/ad-security-hardening/)).

## Practise this (labs, in order)

1. TryHackMe AD fundamentals and BloodHound rooms.
2. Build your own two-VM lab, run BloodHound and map paths.
3. HTB Academy AD enumeration and attack modules (their environments).
4. Write a one-page path report with a diagram and the single best fix, as practice for the reporting stage.

## Chains

AD attack paths *are* chains: web foothold → service account → host admin → admin session → domain. The Chaining playbook's capability method (what does each step give me?) applies directly.

## Study real reports

Public red-team and incident write-ups often describe paths in this shape; read them for the sequence of small steps rather than any single exploit.

## Interview questions

1. What is an attack path and why does it matter?
2. How does BloodHound help defenders as well as attackers?
3. Give an example of a four-step path and its cheapest fix.
4. Why do these paths accumulate?
5. How do you confirm a fix?

## Revision questions

- Why is AD security a graph problem?
- What is the first thing you cut on a path?
