---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "Windows authentication",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 237,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "kerberos",
    "ntlm",
    "access-tokens",
    "domain-controllers"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "whoami"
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

When you log in to Windows, the system has to prove who you are now *and* keep proving it to every file server and app you touch without asking for your password again. Windows does this with credentials, tokens and two protocols: NTLM (older, challenge-response) and Kerberos (ticket-based, default in domains).

## Definition

Windows authentication is the set of mechanisms that verify a principal's identity on a local machine or domain and produce an **access token** used for later authorisation. Local accounts use the SAM; domain accounts are validated by domain controllers using Kerberos or NTLM.

## Why it matters

Almost every Windows and Active Directory attack path abuses *how identity is proven and reused*. If you understand the flow, the named techniques stop being magic.

## Mental model

Two separate questions: **authentication** (who are you?) happens once and produces proof (a Kerberos ticket or an NTLM exchange result). **Authorisation** (what may you do?) happens at each resource by comparing your **token** (user SID, group SIDs, privileges) to the resource's ACL. Credentials exist in memory so you do not retype them, and that reusability is the attack surface.

## Core concepts

- **SAM and NTDS.dit**: local account store and the domain database on DCs.
- **Password hash**: a derived value stored instead of the plaintext; for NTLM it is itself enough to authenticate.
- **LSASS**: the process that handles logons and holds credential material in memory.
- **Logon types**: interactive, network, service, batch; they differ in what is cached where.
- **Access token and SIDs**: see [Access tokens](../topics/access-tokens/).
- **Kerberos and NTLM**: see [Kerberos](../topics/kerberos/) and [NTLM](../topics/ntlm/).

## How it works

1. You supply credentials at logon; Windows derives keys/hashes.
2. In a domain, the client asks a DC for tickets (Kerberos) or falls back to NTLM challenge-response.
3. A token is built with your SID and group SIDs.
4. Each service you access validates your ticket/response and uses the token for authorisation.

## Deep dive

**Why credentials sit in memory.** Single sign-on needs them. Defenders therefore protect LSASS (credential guard, protected process settings), limit where high-privilege accounts log on, and reduce cached credentials.

**Logon type matters.** A network logon to a file server leaves fewer reusable secrets there than an interactive logon by an administrator. That is why admin logons to ordinary workstations are risky.

**Local vs domain.** Local administrator accounts that share a password across machines let one compromise spread; unique local admin passwords break that path.

**Fallbacks.** NTLM remains for IP-address access, non-domain systems and legacy apps; every fallback is a downgrade opportunity.

## Whitebox: source to sink

Source: where credentials are *accepted or stored*; sink: where they are *reused with authority*. In configuration terms, review the policy that decides each:

```text
Source : service runs as DOMAIN\svc_backup with a password set once in 2017
Sink   : svc_backup is a member of a group with local admin on 300 servers
Risk   : one weak or exposed secret equals broad control
Fix    : managed service account (gMSA), least-privilege group, rotation
```

## Detection and evidence

Windows security logs record logon events (type, source, account). Unusual logon types, one account touching many hosts, and authentication downgrades are classic signals.

## Common mistakes

Treating authentication and authorisation as one thing; ignoring service accounts; forgetting that hashes are credentials.

## Defences

Credential Guard, LAPS/unique local admin passwords, restrict NTLM, tiered administration, protected users group, strong service-account hygiene ([AD security hardening](../topics/ad-security-hardening/)).

## Practise this (labs, in order)

1. TryHackMe Windows fundamentals and AD basics rooms.
2. In your own lab domain (two VMs), log on with different logon types and read the resulting events.
3. HTB Academy Windows privilege and AD enumeration modules.
4. Compare token contents with `whoami /all` for different users.

## Chains

Web bug → foothold as a service account → reuse of credentials → domain access. See the Chaining playbook for how a low-privileged foothold becomes broader access.

## Study real reports

Search HackerOne Hacktivity for authentication and Windows-related reports; notice that most real-world AD impact begins from a misconfiguration, not an exotic exploit.

## Interview questions

1. Authentication vs authorisation on Windows?
2. What is in an access token?
3. Why is LSASS sensitive?
4. Why does logon type matter?
5. Why prefer Kerberos over NTLM?

## Revision questions

- Where do domain credentials get verified?
- Why unique local admin passwords?
