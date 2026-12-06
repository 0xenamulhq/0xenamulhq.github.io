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
  "depth": "deep",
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
  "lastReviewed": "2026-12-06"
}
---
## In plain words

PAM is the plug-in system Linux uses to decide how logins and password changes work.

## Definition

Pluggable Authentication Modules provide a modular stack (auth, account, password, session) configured in `/etc/pam.d/` used by login, sudo, SSH and others.

## Why it matters

Changing PAM changes who can log in; misconfiguration weakens authentication everywhere and malicious modules persist invisibly.

## Mental model

PAM is Linux's plug board for 'how do you prove who you are': every service that needs to authenticate someone (login, sudo, SSH, su) wires into the same board instead of each reinventing its own password logic.

## Deep dive

The four management groups — auth (who are you), account (is this account allowed to log in now), password (changing credentials), session (what happens at login/logout) — each run an ordered stack of modules, and the control flag on each line (`required`, `requisite`, `sufficient`, `optional`) decides how failure or success in that one module affects the overall stack result. `sufficient` is the flag worth understanding carefully: if a sufficient module succeeds and no earlier required module failed, the whole stack succeeds immediately, skipping everything below it — which is exactly the mechanism a malicious or misconfigured module can exploit to let a crafted credential bypass the real check that comes after it. Because PAM configuration lives in plain text files that control every authentication path on the box, an attacker with root (even briefly) can edit a PAM module or its config to plant persistent, invisible access — a password that always works — without creating a new user account or an SSH key anyone would think to check.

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

## Whitebox: source to sink

```text
# /etc/pam.d/sshd stack (simplified) — order and flags both matter:
auth    required    pam_unix.so         # normal password check
auth    sufficient  pam_backdoor.so     # if this succeeds, stack succeeds
                                         # immediately — a planted module
                                         # here is an invisible master
                                         # password that bypasses pam_unix

# Defender check: diff /etc/pam.d/* against a known-good baseline,
# and inventory every .so module actually loaded by the stack —
# not just the ones with obviously suspicious names.
```

## Practise this (labs, in order)

1. Read `/etc/pam.d/sshd` and `/etc/pam.d/sudo` on a lab VM and trace the auth stack line by line, noting each control flag's effect.
2. **TryHackMe: Linux fundamentals/privesc rooms** that cover PAM backdoors conceptually: https://tryhackme.com/

## Chains

Root access gained through an unrelated privilege-escalation bug can be converted into silent, persistent backdoor access by editing a PAM config to add a `sufficient` module accepting a fixed credential — turning a one-time compromise into standing access that survives password rotations.

## Study real reports

**HackerOne Hacktivity**, search **"PAM"**, **"backdoor"**, **"persistence"**: https://hackerone.com/hacktivity

## Interview questions

1. What do the four PAM management groups each handle?
2. Why is `sufficient` the control flag most worth scrutinising?
3. How would you detect a PAM-based backdoor during an incident response?

## Revision questions

- What do `required` and `sufficient` mean?
- Why monitor /etc/pam.d?
