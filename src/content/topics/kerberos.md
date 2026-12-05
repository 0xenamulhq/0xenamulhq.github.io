---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Kerberos",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 249,
  "prerequisites": [
    "active-directory"
  ],
  "subtopics": [
    {
      "id": "as-exchange",
      "title": "AS exchange"
    },
    {
      "id": "tgs-exchange",
      "title": "TGS exchange"
    },
    {
      "id": "tickets",
      "title": "Tickets"
    }
  ],
  "alsoIn": [
    "b16-identity-and-access-management"
  ],
  "related": [
    "windows-authentication",
    "active-directory",
    "domain-controllers",
    "ntlm",
    "privileged-accounts"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "impacket"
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
      "title": "RFC 4120: The Kerberos Network Authentication Service (V5)",
      "url": "https://www.ietf.org/rfc/rfc4120",
      "kind": "standard"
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

Kerberos is like a theme-park wristband system. You prove who you are once at the entrance (the domain controller) and get a ticket. You show tickets at each ride instead of your ID, and the rides never need to see your password.

## Definition

Kerberos is a ticket-based network authentication protocol (RFC 4120) used by Active Directory. A trusted third party, the **Key Distribution Center (KDC)** on the domain controller, issues tickets that let clients prove identity to services without sending passwords.

## Why it matters

Kerberos is the default in AD. Many of the best-known AD attack paths are misuses of ticket handling, weak service-account passwords or over-trusting delegation, so understanding it is core to AD testing and defence.

## Mental model

Three parties: **client**, **KDC**, **service**. Two ticket types: the **TGT** (proof you authenticated, redeemable for service tickets) and the **service ticket / TGS** (proof to one specific service). Tickets are **encrypted with a secret key of whoever must read them**: the TGT with the KDC's key, a service ticket with the service account's key. Whoever can read or forge a ticket gets what the key protects. Every attack and every defence follows from "who holds which key and how strong it is".

## Core concepts

- **KDC (AS and TGS)**: authentication service and ticket-granting service.
- **TGT**: ticket-granting ticket; **krbtgt** account's key protects it.
- **Service ticket**: encrypted with the service account's key.
- **SPN**: service principal name identifying a service account.
- **PAC**: authorisation data (SIDs, groups) inside tickets.
- **Delegation**: letting a service act for a user on other services.
- **Time**: tickets are time-limited; clock skew breaks authentication.

## How it works

1. **AS exchange:** client proves identity (using a key derived from its password) and receives a TGT.
2. **TGS exchange:** client presents the TGT and asks for a service ticket for a specific SPN.
3. **AP exchange:** client presents the service ticket to the service, which decrypts it with its own key and builds a token from the PAC.

## Deep dive

**Offline guessing.** Because a service ticket is encrypted with the service account's key, a *weak service-account password* is vulnerable to offline guessing by any authenticated user who can request that ticket. Defence: long random passwords or gMSAs for service accounts.

**Pre-authentication.** Accounts that do not require it let anyone request material to test offline; it should be enabled everywhere.

**The krbtgt key.** Control of it means ticket forgery with long-lived effect; it must be protected and rotated according to guidance.

**Delegation.** Unconstrained delegation stores users' TGTs on the service host; constrained and resource-based delegation limit it but have their own misconfiguration classes. Review who may delegate, and to what.

**Ticket lifetime and renewal** trade convenience for exposure window.

## Whitebox: source to sink

Source: a service account's configuration and password strength; sink: what the account can access.

```text
Source : svc_sql has an SPN and password "Summer2019!"
Sink   : svc_sql is local admin on the database tier
Risk   : any domain user can request its ticket and guess offline
Fix    : gMSA (auto-rotating 120-char secret), least privilege, monitor TGS requests
```

## Detection and evidence

Look for bursts of service-ticket requests for many SPNs from one account, weak encryption types being requested, and anomalous ticket lifetimes. Domain controller events record ticket requests.

## Common mistakes

Ignoring service-account strength, leaving pre-authentication disabled, allowing broad delegation, never rotating krbtgt.

## Defences

gMSAs, strong long secrets, AES-only encryption types, enforce pre-auth, minimise delegation, protect and rotate krbtgt, tiered admin model ([AD security hardening](../topics/ad-security-hardening/), [PAM](../topics/privileged-access-management-pam/)).

## Practise this (labs, in order)

1. TryHackMe Kerberos/AD rooms (concept then guided lab).
2. Build a two-VM lab domain; create a service account with an SPN and observe the TGS exchange in packet captures.
3. HTB Academy AD enumeration and attacks modules, on their lab environments.
4. Run BloodHound against your own lab to see service-account paths.

## Chains

Web or file-upload foothold → low-privileged domain user → service-account weakness → admin on servers → domain control. See the Chaining playbook.

## Study real reports

Search HackerOne and public advisories for Kerberos-related misconfiguration write-ups and note how they began with ordinary domain access.

## Interview questions

1. Explain the three Kerberos exchanges.
2. Which key encrypts a service ticket and why does that matter?
3. Why are service accounts targeted?
4. What is delegation and what is risky about it?
5. How would you defend against offline ticket guessing?

## Revision questions

- What does the TGT prove?
- Why prefer gMSAs?
