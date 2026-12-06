---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Networking and security",
  "title": "Linux privilege escalation concepts",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 47,
  "prerequisites": [
    "suid-sgid-and-sticky-bit",
    "sudo-and-privilege-management"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "suid-sgid-and-sticky-bit",
    "sudo-and-privilege-management",
    "linux-capabilities",
    "cron-job-misconfiguration"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "find",
    "grep"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "MITRE ATT&CK: Exploitation for Privilege Escalation",
      "url": "https://attack.mitre.org/techniques/T1068/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Linux privilege escalation is rarely one dramatic exploit — it's almost always chaining together small, individually-boring misconfigurations until one of them hands you root.

## Definition

The systematic process of moving from a low-privilege shell on a Linux host to root (or another, more privileged, account), by enumerating the system for misconfigurations, weak permissions, vulnerable software, or exploitable kernel bugs.

## Why it matters

A foothold from a web app, service, or phishing payload is rarely root; turning that limited foothold into full control is what makes an engagement (or a CTF) actually matter, and it's the step most junior testers under-practise relative to initial access.

## Mental model

Think of a freshly-landed low-privilege shell as being handed a building's visitor badge: it opens the front door, but nothing else. Privilege escalation is walking every hallway checking which doors were left unlocked by mistake — not picking the one locked vault door with a crowbar.

## Deep dive

The single highest-leverage habit in Linux privesc is running the manual checks yourself before (or alongside) any automated script, because tools like LinPEAS report hundreds of lines and it's easy to drown the one finding that matters in noise you don't understand. The checklist that experienced testers run first, roughly in order of how often each one pays off: current user/groups and `sudo -l`; SUID/SGID binaries (`find / -perm -4000 -o -perm -2000 2>/dev/null`) cross-referenced against GTFOBins; world-writable files owned by root, especially scripts referenced by cron or systemd timers; `/etc/passwd` writability (a surprisingly common misconfiguration that lets you add a root UID-0 user directly); installed-software and kernel version against known local-root CVEs; and stored credentials in history files, config files, or environment variables. Each of these is boring on its own — which is exactly why they're so often missed by a defender who patched the flashy things and never audited the mundane ones.

## Core concepts

- **Enumeration first, always**: `sudo -l`, SUID binaries, cron jobs, writable files owned by root, kernel/OS version, running services.
- **Misconfiguration beats exploits, usually**: a bad sudoers rule or a writable root-owned script is faster, safer, and far more common than a working kernel exploit.
- **Automated enumeration scripts** (LinPEAS, linux-smart-enumeration, linux-exploit-suggester) are a starting point, never a substitute for understanding *why* each finding matters.
- **Kernel exploits are a last resort**: noisy, can crash the box, and version-specific — check for misconfigurations exhaustively before reaching for one.
- **Privilege escalation paths compound**: a low-impact info leak (reading a config file) often supplies the credential or detail that makes the next step possible.

## How it works

1. Confirm current user, groups, and `sudo -l` output.
2. Enumerate SUID/SGID binaries and check each against GTFOBins.
3. Check cron jobs and any script they run for writable paths.
4. Check kernel and OS version against known, patched local-root CVEs.
5. Only after exhausting the above, consider a kernel exploit (and only against a disposable/lab target).

## Worked example

On a lab VM, run `find / -perm -4000 -type f 2>/dev/null` to list SUID binaries, then check each result name against GTFOBins before concluding whether it's actually exploitable in that context.

## Attack scenarios

A cron job that runs every minute as root, executing a script in a directory the low-privilege user can write to, is one of the fastest and most common privilege-escalation routes in both CTFs and real misconfigured servers.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Principle of least privilege on sudoers and cron, regular SUID-bit audits, prompt kernel patching, and file-integrity monitoring on root-run scripts.

## Whitebox: source to sink

```text
# Conceptual illustration of a common whitebox finding:
# a cron job script, world-writable, run as root every minute.

# /etc/cron.d/backup (root-owned, runs as root):
*/1 * * * * root /opt/scripts/backup.sh

# /opt/scripts/backup.sh — the SINK:
# file permissions: -rwxrwxrwx (world-writable!) owned by root
#!/bin/bash
tar -czf /backup/daily.tar.gz /var/www

# Any local user can overwrite backup.sh with their own commands;
# root's cron will execute them within the next minute.
```

## Practise this (labs, in order)

1. **TryHackMe: Linux PrivEsc** — a structured room covering SUID, cron, and sudo misconfigurations in order: https://tryhackme.com/
2. **HackTheBox Academy: Linux Privilege Escalation module** (foundational tier): https://academy.hackthebox.com/
3. Run LinPEAS against a lab VM you've already solved manually, and compare its findings to what you found yourself.

## Chains

An initial foothold from an unrelated web vulnerability (file upload, command injection) almost always lands as a low-privilege service account; the privilege-escalation enumeration covered here is the standard second half of nearly every full compromise chain in both CTFs and real engagements.

## Study real reports

**HackerOne Hacktivity**, search **"privilege escalation"**: https://hackerone.com/hacktivity — many disclosed reports document the exact enumeration steps that led from a web foothold to full host compromise.

## Interview questions

1. Walk through, from memory, the full manual enumeration checklist in the order you'd run it on a fresh shell.
2. Why is a misconfiguration-based escalation generally preferred over a kernel exploit?
3. What's the risk of running an automated enumeration script (LinPEAS) without understanding its output?

## Revision questions

- Why check for misconfigurations before reaching for a kernel exploit?
- What makes a cron job running as root a privilege-escalation risk?
- Name three things `sudo -l` can reveal that immediately suggest an escalation path.
