---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "LSASS",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 238,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-credential-exposure",
    "windows-authentication",
    "windows-defender",
    "kerberos"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Credentials protection and management",
      "url": "https://learn.microsoft.com/windows/security/identity-protection/credential-guard/",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK: OS Credential Dumping (T1003)",
      "url": "https://attack.mitre.org/techniques/T1003/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

LSASS is the Windows process that handles logons and keeps the secrets needed for single sign-on, which makes it a high-value target.

## Definition

The Local Security Authority Subsystem Service enforces local security policy, authenticates users and holds credential material for active logon sessions.

## Why it matters

Protection of LSASS is central to Windows credential defence; reports often note whether LSA protection and Credential Guard are enabled.

## Core concepts

- **Logon sessions**: tied to cached secrets.
- **LSA protection**: runs LSASS as protected process.
- **Credential Guard**: isolates secrets with virtualisation.
- **Access to the process**: restricted by privilege.
- **Detection**: handle requests to LSASS.

## How it works

1. User logs on.
2. LSASS validates and stores session material.
3. Services request tokens through LSASS.
4. Logoff clears the session.

## Worked example

In a lab, check whether LSA protection is enabled via system information and note the effect on which tools could attach to LSASS.

## Attack scenarios

Reading LSASS memory exposes reusable credentials, enabling lateral movement; thus its protection and monitoring are standard.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable LSA protection and Credential Guard, restrict debug privilege, EDR, avoid admin logons on workstations.

## Revision questions

- Why is LSASS sensitive?
- Name two protections for it.
