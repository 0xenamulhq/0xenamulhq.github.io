---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "SSH key exposure",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 267,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ssh",
    "linux-privilege-escalation-concepts",
    "post-exploitation",
    "lateral-movement-concepts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "find",
    "ls",
    "cat"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: Linux and Windows privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "man7: ssh-keygen and authorized_keys",
      "url": "https://man7.org/linux/man-pages/man1/ssh-keygen.1.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

SSH private keys are passwords in file form. A key readable by the wrong user, left in a backup or committed to a repository lets someone log in as its owner, often to many machines.

## Definition

SSH key exposure is the unintended disclosure of private keys or of the ability to add keys to `authorized_keys`, enabling authentication as another user or on other hosts.

## Why it matters

Keys are reused across hosts and often passphrase-less. A single exposed key can open lateral movement. It also appears in public repositories and backups.

## Core concepts

- **Private key vs public key**: only the private key is secret.
- **Permissions**: private keys must be mode 600 and in a protected directory.
- **`authorized_keys`**: who may log in; write access to it equals access.
- **Passphrases and agents**: protect keys at rest; agent forwarding can expose use.
- **Discovery sources**: home directories, backups, shell history, repositories.

## How it works

On a lab host, review who can read `.ssh` directories and key files, check `authorized_keys` ownership and permissions, and search your own repositories and backups for committed keys.

## Worked example

A backup folder contains a copy of an admin's private key with mode 644. Any local user can read it. Fix: remove the copy, rotate the key, set 600 and use passphrases or short-lived certificates.

## Where to learn (free resources)

`ssh` man pages, TryHackMe SSH and privilege-escalation rooms, secret-scanning tool docs.

## Attack scenarios

An exposed key gives login as its owner, and keys reused across hosts let an attacker move laterally across the estate with one disclosure, often silently because the login looks legitimate.

## Defences

Passphrase-protected keys, per-host and per-purpose keys, short-lived SSH certificates, strict permissions, secret scanning in repositories and backups, restricted agent forwarding, rotation after exposure.

## Revision questions

- Why must a private key be mode 600?
- What does write access to `authorized_keys` allow?
