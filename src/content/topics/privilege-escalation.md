---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Testing and exploitation",
  "title": "Privilege escalation",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 220,
  "prerequisites": [
    "exploitation-methodology"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "post-exploitation",
    "exploitation-methodology",
    "command-injection",
    "file-upload-vulnerabilities",
    "lateral-movement-concepts"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "id",
    "sudo",
    "find",
    "ps"
  ],
  "tools": [
    "metasploit"
  ],
  "references": [
    {
      "title": "TryHackMe: Privilege Escalation paths (Jr Penetration Tester)",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux/Windows Privilege Escalation",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: privilege escalation (Linux & Windows)",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "MITRE ATT&CK: Privilege Escalation (TA0004)",
      "url": "https://attack.mitre.org/tactics/TA0004/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A foothold rarely lands you as the admin. You get a low-privileged shell — a web-app user, a standard account — and privilege escalation is turning that into **root** (Linux) or **SYSTEM/Administrator/Domain Admin** (Windows). You do it not by magic exploits usually, but by finding a misconfiguration the system already has: a program that runs as root but lets you influence it, a password left in a file, a scheduled job you can edit.

Analogy: you are a junior employee with a basic keycard. Privilege escalation is noticing the cleaner props the server-room door open at night, or that the master key is taped under a desk. The building did not get hacked; it was already misconfigured, and you found it.

## Definition

Privilege escalation (MITRE ATT&CK TA0004) is the act of gaining higher permissions than you were granted, by exploiting misconfigurations, vulnerable software, weak permissions, or exposed credentials. **Vertical** escalation raises your privilege level (user → root); **horizontal** escalation moves to another same-level account. This page is the cross-platform method; the Linux and Windows privilege-escalation domains cover each OS in detail.

## Why it matters

- It is the step between "I got in" and "I own everything" — essential in every pentest and CTF, and a major share of OSCP/HTB work.
- For a web tester, command injection / file upload / SSTI give a shell; privesc is what you do next, so it completes the attack chain.
- The skill is systematic **enumeration**, which is the single most transferable offensive habit.

## Mental model

> **Privilege escalation is enumeration, not exploitation. The vulnerability is almost always already on the box; your job is to find it. Systematically answer: what runs with higher privilege that I can influence, and what credentials or permissions have been left exposed?**

Two question families cover most of it:

1. **Something powerful I can influence**: a process/binary/service/job running as a higher user whose input, path, or file I control (SUID binaries, `sudo` rules, writable services, scheduled tasks, DLL/library loading).
2. **Credentials I can reach**: passwords/keys/tokens in files, history, memory, config, or backups that belong to a higher-privileged account.

## Core concepts

- **Enumeration first**: automated scripts plus manual checks build the picture; you escalate from what you find, not from guessing.
- **SUID/SGID & capabilities (Linux)**: binaries that run as their owner; abusable ones are catalogued (GTFOBins).
- **`sudo` misconfig (Linux)**: rules that let you run specific commands as root, many of which can be turned into a root shell.
- **Writable cron/services/paths**: jobs or services running as a higher user that you can modify (including `PATH` hijacking).
- **Windows equivalents**: unquoted service paths, weak service permissions, scheduled tasks, token privileges, DLL search-order, stored credentials.
- **Kernel/software exploits**: last resort when configuration offers nothing; noisier and riskier.
- **Credential hunting**: configs, `.bash_history`, scripts, `.env`, memory, saved sessions.

## How it works

After a foothold, you enumerate the host thoroughly, then match findings to known escalation techniques. For example: a SUID binary that can be coaxed into spawning a shell, a `sudo` rule you can abuse, a root cron job calling a script you can write to, a service running as SYSTEM with a path you control, or a plaintext credential for a higher account. You pick the lowest-risk path that works, confirm it in a lab, and document the exact misconfiguration. The techniques are well-catalogued; the skill is finding which one this box exposes.

## Deep dive

### Enumeration beats exploitation, almost always
New learners hunt for a flashy kernel exploit; experienced operators run thorough enumeration and read the output carefully, because the box almost always hands you the answer in a misconfiguration. Kernel exploits are a last resort (unreliable, noisy, can crash the host). Building the habit "enumerate completely, then decide" is the single biggest improvement most people can make, and it is exactly what OSCP and HTB reward.

### Trust boundaries are what you abuse
Every escalation is crossing a boundary the system drew badly: a root process trusting a file a user can write, a service account with a weak permission, a `sudo` rule that trusts you with one command that can do more. Framing each finding as "which higher-privileged thing is trusting something I control?" turns a checklist into understanding, and lets you spot novel paths the scripts miss.

### GTFOBins / LOLBAS: the catalogues
The community has mapped how ordinary binaries can be abused to escalate (GTFOBins for Unix, LOLBAS for Windows). When enumeration shows an abusable SUID binary or a `sudo`-allowed command, these references tell you the exact technique. Learning to read them turns "I found a weird SUID binary" into a working escalation.

### Credentials are everywhere
A huge share of real escalations are not clever technique at all — they are a password in a config file, a key in a home directory, a credential in command history or a backup. Thorough credential hunting (and password reuse across accounts) is as important as the technique catalogues, and it mirrors real breaches.

## Worked example

On an HTB/TryHackMe machine after getting a low-priv shell (lab only):

1. Run enumeration (manual checks plus an enumeration script) and read ALL of it.
2. List candidates: SUID binaries, `sudo -l` output, writable cron/services, readable credential files, interesting group memberships.
3. Match the strongest candidate to a known technique (GTFOBins/LOLBAS/HackTricks), choosing the least risky.
4. Escalate, confirm (`id` shows root/SYSTEM), and write the exact misconfiguration and fix.

## Attack scenarios

- Abusing a SUID binary or `sudo` rule to get a root shell.
- Writing to a script run by a root cron job or a SYSTEM service.
- Exploiting unquoted service paths / weak service permissions (Windows).
- Reusing credentials found in files/history to log into a higher account.
- Kernel/software exploit when configuration offers no path.

## Whitebox: source to sink (the misconfiguration)

A classic Linux example — an overly trusting `sudo` rule and a writable root cron:

```text
# sudo -l shows:
(root) NOPASSWD: /usr/bin/find      # find can execute commands → root shell (see GTFOBins)

# a root crontab entry:
*/5 * * * * root /opt/scripts/backup.sh   # if backup.sh is writable by us → we run code as root
```

The fix is the mirror image: least privilege in `sudo` rules (no commands that can spawn shells or read/write arbitrary files), correct file ownership/permissions on anything a privileged process touches, quoted service paths and tight service ACLs on Windows, and no secrets in world-readable files.

## Detection and evidence

- Defenders watch for: new SUID files, unusual `sudo` use, modifications to scripts run by privileged jobs, service/scheduled-task changes, and credential-access patterns (ATT&CK TA0004/TA0006).
- For a report, capture the enumeration finding, the exact command used, and proof (`id`), on authorised systems only.

## Common mistakes

- **Testers**: jumping to kernel exploits before enumerating; not reading all enumeration output; not hunting credentials.
- **Admins**: broad `sudo` rules; writable files owned-by/run-as root; unquoted service paths; secrets in configs; password reuse.

## Defences

1. **Least privilege** everywhere: minimal `sudo` rules, tight service permissions, no unnecessary SUID.
2. **Correct ownership/permissions** on anything a privileged process reads or executes; quote service paths.
3. **No secrets in files/history**; use a secrets manager; rotate and avoid reuse.
4. **Patch** kernels and software to close exploit paths.
5. **Monitor** for the detection signals above.

## Practise this (labs, in order)

1. **TryHackMe — Privilege Escalation rooms** (Linux and Windows) in the Jr Penetration Tester path: https://tryhackme.com/
2. **Hack The Box Academy — Linux Privilege Escalation** and **Windows Privilege Escalation** modules: https://academy.hackthebox.com/
3. **HackTricks — privilege escalation** checklists (keep open while you enumerate): https://book.hacktricks.wiki/
4. Then HTB machines: get a foothold via a web bug, and practise escalating.

## Chains

- **Web RCE (command injection / file upload / SSTI) → low-priv shell → privilege escalation → full host control**.
- **Privilege escalation → credential access → lateral movement** (see post-exploitation and lateral movement).
- **Local admin → Domain Admin** in Active Directory (see the AD topics).
Drill the "foothold → escalate" flow in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity** and **HTB machine write-ups** for real escalation paths; disclosed **local privilege escalation (LPE) CVE advisories** for software-based paths: https://hackerone.com/hacktivity
- Note how often the path was a misconfiguration or a found credential, not an exploit.

## Interview questions

1. Why is privilege escalation mostly enumeration, not exploitation?
2. What are SUID binaries and `sudo` misconfigurations, and how are they abused?
3. Name three Windows privilege-escalation vectors.
4. Why are kernel exploits a last resort?
5. Where would you hunt for credentials on a compromised host?

## Revision questions

1. Vertical vs horizontal escalation?
2. What is the first thing to do after a foothold?
3. What do GTFOBins/LOLBAS catalogue?
4. Give two Linux and two Windows escalation vectors.
5. What is the overarching defence?
