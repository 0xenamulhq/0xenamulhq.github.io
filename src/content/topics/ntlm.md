---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "NTLM",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 250,
  "prerequisites": [
    "windows-authentication"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-authentication",
    "kerberos",
    "active-directory",
    "privileged-accounts"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "impacket"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Active Directory modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Active Directory methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: NTLM overview",
      "url": "https://learn.microsoft.com/",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK: Credential Access (TA0006)",
      "url": "https://attack.mitre.org/tactics/TA0006/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

NTLM is an older "challenge-response" login: the server sends a random challenge, the client mixes it with its password hash and sends back an answer. The password is never sent, but the *hash is the secret*, and that is NTLM's weakness.

## Definition

NTLM is a Microsoft challenge-response authentication protocol family (NTLMv1, NTLMv2) still supported for compatibility when Kerberos cannot be used (IP-address access, non-domain systems, legacy apps).

## Why it matters

Because the hash acts like the password, theft of a hash can be as good as theft of the password. NTLM also lacks server authentication in simple cases, which enables relay-style attacks. Reducing NTLM is a standard hardening goal.

## Mental model

NTLM proves "I know the hash" to *whoever is asking*, without checking that the asker is the real server. Two consequences: **hash reuse** (the hash is the credential) and **relay** (a middleman can forward the exchange to a different server). Kerberos binds the ticket to a specific service, which is why it resists both.

## Core concepts

- **NT hash**: the derived secret from the password.
- **Challenge-response (Net-NTLMv2)**: the exchange value; guessable offline if the password is weak.
- **Pass-the-hash**: reusing a hash instead of a password (concept).
- **Relay**: forwarding an authentication exchange to another service (concept).
- **Signing**: SMB/LDAP signing makes relay fail by binding messages.
- **Fallback**: Kerberos failure often drops to NTLM.

## How it works

1. Client sends a negotiate message.
2. Server replies with a random challenge.
3. Client computes a response from the hash and challenge, and sends it.
4. Server (or a DC on its behalf) verifies it.

## Deep dive

**Where hashes come from.** Memory (LSASS), the local SAM, the domain database on DCs, or captured exchanges. That is why protecting those stores matters.

**Relay conditions.** Relay needs a victim system that authenticates somewhere an attacker influences *and* a target that does not require signing or channel binding. Enforcing signing and extended protection removes the condition, not just one tool.

**NTLMv1 vs v2.** v1 is far weaker and should be disabled.

**Auditing before blocking.** Turn on NTLM auditing to find who still uses it, then restrict step by step.

## Whitebox: source to sink

Source: a system that authenticates using NTLM; sink: a service that accepts it without signing.

```text
Source : workstations can be made to authenticate over SMB to arbitrary hosts
Sink   : file server accepts NTLM with SMB signing "not required"
Risk   : authentication can be relayed to act as the user
Fix    : require SMB and LDAP signing, enable channel binding, disable NTLMv1, restrict NTLM
```

## Detection and evidence

NTLM audit events, logons using NTLM where Kerberos is expected, access by IP address, and unusual authentication source/target pairs.

## Common mistakes

Believing the password must be known to log in, leaving signing optional, ignoring legacy apps that force NTLM.

## Defences

Require signing, use Kerberos, restrict and audit NTLM, protect credential stores, unique local admin passwords, Protected Users group ([AD security hardening](../topics/ad-security-hardening/)).

## Practise this (labs, in order)

1. TryHackMe Windows/AD authentication rooms.
2. In your own lab, capture an NTLM exchange in Wireshark and compare it with a Kerberos exchange.
3. Toggle SMB signing in your lab and observe the difference in what relay is possible (conceptually and on your own lab only).
4. HTB Academy AD modules, on their lab environments.

## Chains

SSRF or file-path features that make a Windows server reach out over SMB can leak authentication material, which links web bugs to AD. See the Chaining playbook.

## Study real reports

Search HackerOne Hacktivity for SSRF or UNC-path reports on Windows hosts and note the NTLM angle in the impact section.

## Interview questions

1. Why is an NTLM hash as good as a password?
2. What does signing change?
3. Why is Kerberos harder to relay?
4. How would you phase NTLM out safely?
5. Where can hashes be obtained from?

## Revision questions

- What is relay in one sentence?
- Why audit before blocking NTLM?
