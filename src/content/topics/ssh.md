---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "SSH",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 38,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ssh-key-exposure",
    "linux-networking",
    "linux-users-and-groups",
    "linux-security-hardening"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ss",
    "grep"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: ssh(1)",
      "url": "https://man7.org/linux/man-pages/man1/ssh.1.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux Fundamentals",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

SSH is the standard way to log in to Linux machines remotely, securely, with passwords or keys.

## Definition

The Secure Shell protocol provides encrypted remote login, command execution, file transfer and port forwarding, with host and user authentication.

## Why it matters

It is the main remote door on Linux; its configuration and key hygiene decide your exposure ([SSH key exposure](../topics/ssh-key-exposure/)).

## Core concepts

- **Host keys and known_hosts**.
- **User keys and authorized_keys**.
- **sshd_config**: PermitRootLogin, PasswordAuthentication.
- **Port forwarding and agents**.
- **Key permissions**.

## How it works

1. Client connects and verifies the host key.
2. Server authenticates the user (key/password).
3. Encrypted session starts.
4. Optional tunnels carry other traffic.

## Worked example

In a lab, review `sshd_config` for root login and password authentication, then check key file permissions.

## Attack scenarios

Password guessing, leaked keys, agent forwarding abuse and tunnels bypassing controls.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Key-only auth, no root login, fail2ban/rate limits, restrict users and sources, rotate keys.

## Revision questions

- Why disable password authentication?
- What risk does agent forwarding add?
