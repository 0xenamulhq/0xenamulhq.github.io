---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "UAC",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 239,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b9-privilege-escalation"
  ],
  "related": [
    "windows-privileges",
    "access-tokens",
    "windows-users-and-groups"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "whoami"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: How User Account Control works",
      "url": "https://learn.microsoft.com/windows/security/application-security/application-control/user-account-control/how-it-works",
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

UAC makes administrators run with a limited token by default and asks before using the full one.

## Definition

User Account Control splits an admin's token into a filtered standard token and a full elevated token, prompting for consent or credentials to elevate.

## Why it matters

It reduces accidental or silent privilege use, but it is not a hard security boundary against a determined local attacker.

## Core concepts

- **Filtered vs elevated token**.
- **Consent and credential prompts**.
- **Integrity levels**: Low, Medium, High, System.
- **Auto-elevate programs**: trusted binaries.
- **Policy settings**.

## How it works

1. Admin logs on; two tokens are created.
2. Apps run with the filtered token.
3. Elevation prompts for the full token.
4. Elevated process runs at high integrity.

## Worked example

Compare `whoami /groups` in a normal and an elevated shell in a lab to see the integrity level change.

## Attack scenarios

Weak UAC settings or auto-elevation quirks can make elevation silent for local malware.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Keep UAC at default or higher, use standard accounts for daily work, application control.

## Revision questions

- What does UAC split?
- Is UAC a security boundary?
