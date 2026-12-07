---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "DAC",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 421,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

DAC puts the access-control decision in the resource owner's hands — convenient and intuitive, and exactly why it's the default model for personal files, and a poor fit for anything an organisation needs centrally governed.

## Definition

Discretionary Access Control: an authorization model where the owner of a resource decides who else can access it and with what permissions, as seen in standard Unix/Windows file permissions (owner, group, others; read/write/execute).

## Why it matters

DAC is the model nearly everyone has already used (sharing a file, setting a folder's permissions), and understanding its core weakness — permissions can propagate however individual owners choose, with no central policy enforcing consistency — explains why organisations layer RBAC or mandatory controls on top of it for anything sensitive.

## Core concepts

- **Owner-controlled**: the resource's owner, not a central administrator, decides who gets access.
- **Classic example**: Unix file permissions (`rwx` for owner/group/other) are the textbook DAC implementation.
- **Permission propagation risk**: nothing stops an owner from granting overly broad access (world-writable, world-readable) out of convenience, with no central check.
- **No contextual awareness**: a DAC decision doesn't consider time, location, or any dynamic context — purely 'does this identity have permission on this resource, yes or no.'
- **Contrasted with Mandatory Access Control (MAC)**: where a central policy (not the resource owner) dictates access regardless of what the owner might prefer — exactly the model high-security environments use instead of DAC.

## How it works

1. A user creates a resource (a file, a folder) and becomes its owner.
2. The owner sets permissions for themselves, a group, and everyone else.
3. Any other user's access attempt is checked purely against those owner-set permissions.
4. The owner can change these permissions at any time, with no central approval needed.

## Worked example

Run `ls -l` on a few files in a Linux environment and explain, for each one, exactly what the three permission groups (owner/group/other) allow, then identify which combination would be considered dangerously permissive.

## Attack scenarios

A world-writable configuration file (`chmod 777`), set that way by a well-meaning admin trying to quickly fix a permissions error during deployment, lets any local user on that system modify application configuration — a DAC decision made for convenience with no central policy to catch it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid default-permissive settings (world-writable/readable) even for convenience, audit DAC permissions periodically rather than trusting they stay correct, and use mandatory or role-based controls instead of DAC for anything requiring centrally enforced policy.

## Revision questions

- Why is DAC considered risky for centrally-governed, sensitive resources?
- What's the classic real-world example of DAC most people have already used?
- How does DAC differ fundamentally from Mandatory Access Control in terms of who makes the decision?
