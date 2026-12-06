---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Token impersonation concepts",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 275,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-privileges",
    "access-tokens",
    "privilege-escalation",
    "windows-service-misconfiguration"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "whoami"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows token abuse",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: Impersonation levels",
      "url": "https://learn.microsoft.com/windows/win32/secauthz/impersonation-levels",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK: Access Token Manipulation (T1134)",
      "url": "https://attack.mitre.org/techniques/T1134/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

A token is Windows' badge listing who you are and what you may do. Impersonation lets a service temporarily act with someone else's badge, which is useful and risky.

## Definition

Token impersonation is Windows functionality allowing a process to run with a client's security context; abuse refers to obtaining and using a more privileged token than the process should have.

## Why it matters

It is central to many Windows local privilege escalations, especially from service-account contexts, and explains why certain privileges are sensitive.

## Mental model

A Windows access token is a badge; impersonation is handing a trusted process the ability to temporarily wear someone else's badge. The privilege escalation chain is almost never about forging a badge — it's about a service that already holds the right to borrow one, and an attacker who gets code running inside that service.

## Deep dive

SeImpersonatePrivilege and SeAssignPrimaryTokenPrivilege are routinely granted to service accounts (IIS, SQL Server, scheduled-task runners) because many legitimate services need to act on behalf of whoever connects to them. The well-known 'Potato' family of exploits (Rotten/Juicy/Print/RoguePotato and successors) abuses this by tricking a privileged local service (one running as SYSTEM, such as the DCOM or print spooler service) into authenticating to a listener the attacker controls, which captures that service's authentication and uses it to acquire a SYSTEM token via the already-held impersonation privilege. The attacker never needed to crack a password or exploit a buffer overflow — they needed a service account with an impersonation privilege and a way to coerce a higher-privileged process into authenticating locally.

## Core concepts

- **Primary vs impersonation tokens**.
- **Impersonation levels**: how far the borrowed identity may be used.
- **Impersonation privilege**: right to impersonate after authentication.
- **Delegation**: using a token across machines.
- **Patching and isolation**: main mitigations.

## How it works

1. Review token and privileges for the current process.
2. Identify impersonation-capable contexts.
3. Consider which privileged identities might authenticate to the process.
4. Mitigate via patching, privilege removal and isolation.

## Worked example

In a lab, compare `whoami /priv` for a service-run process and a standard user: the service holds an impersonation privilege. Conclusion: any code execution there deserves extra hardening.

## Attack scenarios

A web-shell on IIS running as a service account may attempt local escalation if the OS is unpatched; the impact is SYSTEM and everything that follows.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch, remove unneeded privileges, run services with minimal accounts, isolate sensitive services, monitor token-related telemetry.

## Whitebox: source to sink

```text
Conceptual attack chain (not working exploit code):

1. Attacker gets code execution as a service account that holds
   SeImpersonatePrivilege (common for IIS apppool identities, MSSQL, etc.)
2. Attacker starts a local listener impersonating an OXID resolver /
   named pipe that a SYSTEM-level service will naturally try to
   authenticate to (the specific coercion method is what varies
   across the Potato-family techniques).
3. The SYSTEM service authenticates locally, handing the attacker's
   listener a SYSTEM-level impersonation token.
4. Because the attacker's process already holds the impersonation
   privilege, it can call the Windows API to impersonate that
   captured token and spawn a new process running as SYSTEM.

Defender-side check: does this service account need
SeImpersonatePrivilege / SeAssignPrimaryTokenPrivilege at all?
If not, removing it closes the entire technique family outright.
```

## Practise this (labs, in order)

1. **TryHackMe: Windows privilege escalation rooms** covering Potato-family techniques conceptually: https://tryhackme.com/
2. In a lab, run `whoami /priv` as a service account vs. a standard user and identify which privileges differ.

## Chains

A web-shell dropped via file upload on IIS (web-security domain) running as an apppool identity with SeImpersonatePrivilege chains directly into a Potato-style local escalation to SYSTEM — a web bug becomes full host compromise in two steps.

## Study real reports

**HackerOne Hacktivity**, search **"privilege escalation"**, **"SYSTEM"**: https://hackerone.com/hacktivity

## Interview questions

1. Why do service accounts commonly hold impersonation privileges?
2. What does the 'Potato' exploit family have in common across variants?
3. What's the single most effective mitigation for this class of escalation?

## Revision questions

- Why do service accounts hold impersonation rights?
- What three defences reduce this risk?
