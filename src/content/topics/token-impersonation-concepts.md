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
  "depth": "standard",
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
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A token is Windows' badge listing who you are and what you may do. Impersonation lets a service temporarily act with someone else's badge, which is useful and risky.

## Definition

Token impersonation is Windows functionality allowing a process to run with a client's security context; abuse refers to obtaining and using a more privileged token than the process should have.

## Why it matters

It is central to many Windows local privilege escalations, especially from service-account contexts, and explains why certain privileges are sensitive.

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

## Revision questions

- Why do service accounts hold impersonation rights?
- What three defences reduce this risk?
