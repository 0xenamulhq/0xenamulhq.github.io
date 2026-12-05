---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Users and privilege",
  "title": "Pluggable authentication modules (PAM)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 32,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-users-and-groups",
    "sudo-and-privilege-management",
    "linux-security-hardening",
    "authentication"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "man7: pam(8)",
      "url": "https://man7.org/linux/man-pages/man8/pam.8.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

PAM is the plug-in system Linux uses to decide how logins and password changes work.

## Definition

Pluggable Authentication Modules provide a modular stack (auth, account, password, session) configured in `/etc/pam.d/` used by login, sudo, SSH and others.

## Why it matters

Changing PAM changes who can log in; misconfiguration weakens authentication everywhere and malicious modules persist invisibly.

## Core concepts

- **Four management groups**.
- **Control flags**: required, sufficient, requisite.
- **Modules**: pam_unix, pam_faillock, pam_google_authenticator.
- **Per-service config files**.
- **Order matters**.

## How it works

1. Service calls PAM.
2. PAM runs configured modules.
3. Control flags combine results.
4. Success or failure returns.

## Worked example

Read `/etc/pam.d/sshd` in a lab and trace which modules run in the auth stack.

## Attack scenarios

Editing PAM configuration or modules can backdoor authentication; weak password policy modules allow guessing.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Protect PAM files, monitor changes, enforce lockout and MFA modules.

## Revision questions

- What do `required` and `sufficient` mean?
- Why monitor /etc/pam.d?
