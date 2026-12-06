---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Privileged access",
  "title": "Privileged access management (PAM)",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 430,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b2-linux-fundamentals",
    "b8-windows-security-and-active-directory"
  ],
  "related": [
    "sudo-and-privilege-management"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Privileged Access Management treats admin credentials the way a bank treats vault access: not handed out and remembered by individuals, but checked out, time-boxed, logged, and handed back.

## Definition

A discipline and set of tools for securing, controlling, and monitoring accounts with elevated privileges (domain admins, root, database admins, service accounts) — typically via credential vaulting, just-in-time access, session recording, and the principle of least standing privilege.

## Why it matters

Privileged accounts are the single highest-value target in almost every real-world breach (ransomware operators specifically hunt for domain admin credentials), and PAM is the set of controls specifically designed to make those credentials far harder to steal, misuse, or quietly retain.

## Mental model

Standing admin privilege is a door propped open all day because someone might need to walk through it later; PAM is the discipline of keeping that door locked and handing out a key — recorded, time-stamped, and taken back — only for the specific minutes someone actually needs to walk through.

## Deep dive

The reason PAM has become a top defensive priority specifically against ransomware is structural: nearly every modern ransomware operation's middle phase is privilege escalation and lateral movement toward domain-admin-equivalent access, because that access is what lets the final payload deploy organisation-wide instead of on one machine. An environment with broad standing admin privilege (many accounts that *could* act as domain admin at any moment, whether or not they're doing so right now) gives an attacker who phishes any one of those accounts the full blast radius immediately. An environment built around just-in-time, vaulted, monitored privileged access forces the attacker to either compromise the PAM system itself (a much smaller, more hardened, more heavily monitored target) or wait for a legitimate privileged session to hijack in real time — both dramatically harder and more detectable than simply phishing one of many standing-admin accounts.

## Core concepts

- **Credential vaulting**: privileged passwords/keys are stored in a secure vault and checked out on demand, rather than memorized or stored by individual admins.
- **Just-in-time (JIT) access**: granting elevated privilege only for the specific time window a task requires, rather than standing (always-on) admin rights.
- **Session recording/monitoring**: privileged sessions are logged or recorded, so an admin action (or a compromised admin account's actions) is fully auditable after the fact.
- **Least standing privilege**: the goal of minimizing how much elevated access exists at any given moment, not just who's allowed to request it.
- **Service account management**: a frequently overlooked PAM gap — service accounts often hold powerful, rarely-rotated credentials with no human directly "using" them to notice something's wrong.

## How it works

1. A user requests privileged access for a specific task, through the PAM system rather than using a standing admin account.
2. The PAM system checks the request against policy and, if approved, checks out a credential (or grants time-boxed elevated access) from the vault.
3. The privileged session is monitored/recorded for the duration of the access.
4. Access automatically expires at the end of the approved window, and the credential (if vaulted) is rotated.

## Worked example

Read through a vendor-neutral explanation of 'just-in-time access' and explain, in your own words, why time-boxing a privileged grant is a meaningfully different security posture than simply requiring MFA on a standing admin account.

## Attack scenarios

An organisation with no PAM solution, where every junior sysadmin has standing domain-admin rights they rarely actually need, hands a ransomware operator who phishes just one of those accounts the same blast radius as if they'd phished the actual, intended domain-admin user.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Vault and rotate privileged credentials rather than letting individuals memorize them, grant just-in-time rather than standing privilege wherever feasible, record privileged sessions for audit, and extend the same discipline to service accounts, not just human admins.

## Whitebox: source to sink

```text
Conceptual just-in-time access request flow:

1. Admin requests elevated access to a specific system for a specific task.
2. PAM system checks request against policy (is this admin authorized
   for this system, is the request within allowed hours, etc.).
3. If approved: a vaulted credential is checked out (or elevated access
   is granted) for a defined, short time window.
4. The privileged session is recorded/logged for the duration.
5. Access automatically expires at the end of the window; the vaulted
   credential is rotated so the checked-out value can't be reused later.
```

## Practise this (labs, in order)

1. Read a vendor-neutral explanation of just-in-time (JIT) privileged access and compare it against always-on standing admin rights.
2. **TryHackMe**: Active Directory/Windows privilege rooms that touch on privileged-account hygiene: https://tryhackme.com/

## Chains

An attacker who phishes one of many standing-admin accounts in an organisation with no PAM in place inherits immediate domain-admin-equivalent access — the same phish against an organisation using just-in-time, vaulted privileged access instead yields nothing until (and unless) that specific account happens to have an active, time-boxed grant.

## Study real reports

**HackerOne Hacktivity**, search **"privileged access"**, **"domain admin"**: https://hackerone.com/hacktivity

## Interview questions

1. Why does just-in-time access reduce risk beyond what MFA on a standing admin account provides?
2. Why are service accounts a commonly overlooked part of PAM scope?
3. Why is session recording considered as important a control as credential vaulting itself?

## Revision questions

- Why does just-in-time access reduce risk beyond what MFA on a standing admin account already provides?
- Why are service accounts a commonly overlooked PAM gap?
- Why is session recording as important a PAM control as credential vaulting?
