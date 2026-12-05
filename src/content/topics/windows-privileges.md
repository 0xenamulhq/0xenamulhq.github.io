---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Windows privileges",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 270,
  "prerequisites": [
    "windows-users-and-groups"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "access-tokens",
    "windows-authentication",
    "windows-service-misconfiguration",
    "privilege-escalation",
    "uac",
    "windows-acl"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "whoami"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows local privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: Linux and Windows privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux / Windows Privilege Escalation",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: Privilege constants",
      "url": "https://learn.microsoft.com/windows/win32/secauthz/privilege-constants",
      "kind": "official"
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

Besides *who you are* (your groups), a Windows account can hold **privileges**: specific special powers such as debugging other processes, loading drivers, impersonating other users or restoring files regardless of permissions. A few of these are as strong as administrator.

## Definition

A Windows privilege is a right to perform a system-level operation (for example `SeDebugPrivilege`, `SeImpersonatePrivilege`, `SeBackupPrivilege`, `SeTakeOwnershipPrivilege`, `SeLoadDriverPrivilege`) granted to an account or group and enforced via the access token. Privileges are distinct from permissions on objects (ACLs).

## Why it matters

When you land on a Windows host, `whoami /priv` is a first check. Some privileges let a non-admin escalate; defenders must know which to grant sparingly and which service accounts accidentally hold them.

## Mental model

Two layers: **permissions** (ACLs) decide what you can do *to a particular object*; **privileges** decide what you can do *to the system itself*, sometimes overriding ACLs. Treat dangerous privileges as admin in disguise: anyone who has one is one step from admin.

## Core concepts

- **Token**: holds user SID, group SIDs and privileges ([Access tokens](../topics/access-tokens/)).
- **Enabled vs disabled**: a privilege can be present in the token but disabled until enabled.
- **High-impact privileges**: debug, impersonate, backup/restore, take ownership, load driver, manage volume.
- **Service accounts**: commonly hold impersonation-type privileges by design.
- **UAC**: elevation prompts and filtered tokens ([UAC](../topics/uac/)).

## How it works

1. Check the current token's privileges (`whoami /priv`) and groups (`whoami /groups`) on your lab host.
2. Map each privilege to what the OS allows it to do.
3. Decide which are dangerous in combination with the account's context (service vs interactive).
4. Compare with the least privilege the role needs.

## Deep dive

**Impersonation-class privileges.** Service accounts frequently carry the right to impersonate a client after it authenticates. If another, more powerful identity can be induced to authenticate to a process holding that right, impersonation can yield that identity's token. This is why public write-ups of "potato"-style techniques centre on service-account contexts. Conceptually: *impersonation + a privileged client = privilege gain*. Defences are patching, removing the privilege where unneeded, and isolating services.

**Backup and restore.** These privileges bypass file ACLs for reading or writing; that is their purpose, and also why they equal admin over data.

**Debug and driver rights.** Allow touching other processes or the kernel.

**Token filtering.** UAC strips privileges for the standard-user token of an admin; "elevated" restores them. Understanding it prevents false conclusions in reports.

## Whitebox: source to sink

Source: a grant of privilege to an account; sink: a system-level action.

```text
Source : svc_web runs IIS with SeImpersonatePrivilege (default for services)
Sink   : web app flaw gives code execution as svc_web
Risk   : impersonation-capable context lets a local escalation to SYSTEM be feasible on unpatched hosts
Fix    : patch the OS, run the site under a locked-down virtual account, segment the host,
         reduce web-app flaws (the real entry point)
```

## Detection and evidence

Monitor privilege-use events (special logon, sensitive privilege use), service accounts spawning unusual child processes, and token manipulation signals from EDR.

## Common mistakes

Reading `whoami /groups` and ignoring `/priv`; assuming disabled means absent; granting Backup Operators loosely; running web apps as high-privilege identities.

## Attack scenarios

From a web or application foothold running as a service account, dangerous privileges (impersonation, backup, debug) can support escalation to SYSTEM or access to protected data, after which credential theft and lateral movement become possible.

## Defences

Least-privilege accounts, remove unneeded privilege grants through user-rights assignment, patch promptly, restricted service identities, credential guard, EDR coverage ([AD security hardening](../topics/ad-security-hardening/)).

## Practise this (labs, in order)

1. "Explore Windows users and privileges" lab in this workspace.
2. TryHackMe Windows privilege-escalation rooms (their lab machines).
3. HTB Academy Windows privilege-escalation module.
4. In your own VM compare `whoami /priv` for an admin, a standard user and a service account.

## Chains

Web RCE as a service account → privilege review → local escalation if conditions allow → credential access → domain. See the Chaining playbook and [Privilege escalation](../topics/privilege-escalation/).

## Study real reports

Search HackerOne Hacktivity and public advisories for Windows local-privilege reports; note how they start from a limited execution context and what privilege or misconfiguration was involved.

## Interview questions

1. Privileges vs permissions?
2. Which privileges are effectively admin?
3. Why do service accounts commonly hold impersonation rights?
4. What does UAC change about the token?
5. How would you reduce privilege exposure on a web server?

## Revision questions

- What does `whoami /priv` show?
- Why is "disabled" not the same as "absent"?
