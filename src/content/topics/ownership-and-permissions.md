---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Users and privilege",
  "title": "Ownership and permissions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 28,
  "prerequisites": [
    "linux-users-and-groups"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-users-and-groups",
    "suid-sgid-and-sticky-bit",
    "file-permissions"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "ls",
    "chmod",
    "chown",
    "id",
    "stat"
  ],
  "tools": [],
  "roles": [
    "soc-analyst",
    "penetration-tester",
    "security-analyst"
  ],
  "references": [
    {
      "title": "credentials(7): process credentials on Linux",
      "url": "https://man7.org/linux/man-pages/man7/credentials.7.html",
      "kind": "official"
    },
    {
      "title": "inode(7): file type and mode",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "kind": "official"
    }
  ]
}
---
## Definition

On Linux, every file has an owning user, an owning group and a set of permission bits that say who may read, write or execute it. The kernel checks these every time a process touches the file.

## Why it matters

Wrong permissions are a common cause of leaked secrets, tampered scripts and privilege escalation. Reading permission strings quickly is a basic skill for both defenders and testers.

## Core concepts

- **Three classes**: owner (user), group and others.
- **Three permissions**: read (r), write (w) and execute (x).
- **On directories**: r lists names, w creates or deletes entries, x allows entering and accessing entries by name.
- **Octal notation**: r=4, w=2, x=1, added per class. 640 means owner rw, group r, others none.
- **Root** bypasses most of these checks.
- **umask** removes permission bits from newly created files.

## How it works

```text
$ ls -l report.txt
-rw-r----- 1 alice staff 1204 Dec  1 10:02 report.txt
```

- The first character is the file type (`-` file, `d` directory, `l` link).
- The next nine characters are three groups: `rw-` for alice, `r--` for group staff, `---` for others.
- When a process opens the file, the kernel picks one class: owner if the user ID matches, otherwise group if any of the process's groups match, otherwise others. Only that one class is used.

This "first match wins" rule explains surprises: an owner with no read bit cannot read their own file even if the group can.

## Attack scenarios

- **World-writable scripts** run by cron or an administrator let any local user add commands.
- **Readable secrets** such as private keys or `.env` files with mode 644.
- **Writable directories in `PATH`** let someone place a program with a trusted name.
- **Wrong ownership after a deployment** leaves web server files editable by the web process.

## Defences

- Give each file the least access that works. Private keys should be 600.
- Do not use `chmod 777` as a fix.
- Review ownership of files run by privileged accounts.
- Use a restrictive umask for service accounts, and audit with `find` for world-writable files in your own systems.

## Practical exercises

1. Create a file, set it to 640, and test access as owner, group member and another user in a lab VM.
2. Use `find / -xdev -type f -perm -0002 2>/dev/null` on your VM and decide what each result should be.

## Revision questions

1. Which class applies if you are the owner but the owner bits deny access?
2. What does the x bit mean on a directory?
3. Why is a world-writable script executed by root a serious problem?
