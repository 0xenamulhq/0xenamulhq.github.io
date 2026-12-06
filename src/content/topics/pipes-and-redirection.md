---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Pipes and redirection",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 42,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "shell-scripting",
    "regular-expressions",
    "files-and-directories"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "tee",
    "cat",
    "grep",
    "sort",
    "uniq",
    "wc",
    "cut"
  ],
  "tools": [],
  "references": [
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
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Pipes connect the output of one command to the input of the next; redirection sends output to files. Together they make small tools powerful.

## Definition

The shell operators `|`, `>`, `>>`, `<`, `2>` and `&>` connect standard streams stdin, stdout and stderr.

## Why it matters

Recon and log analysis are pipelines: filter, sort, count. It is the core data-wrangling skill for a tester.

## Mental model

A pipe is a tiny conveyor belt: whatever one tool spits out lands directly in the next tool's input, with nothing touching disk in between — that's what lets a one-line pipeline out-perform a purpose-built script.

## Deep dive

Every process has three open file-descriptor streams by default: stdin (0), stdout (1), and stderr (2). A pipe (`|`) connects one process's stdout directly to the next process's stdin, running both concurrently rather than sequentially. Redirection (`>`, `>>`, `<`, `2>`, `&>`) instead connects a stream to a file: `>` truncates and writes, `>>` appends, `2>` captures only errors, and `&>` captures both streams together — a distinction that matters enormously during recon, where silently losing stderr output (a common mistake: `scan.sh > results.txt` drops every error message) can hide exactly the signal that a target was unreachable or a tool crashed partway through. The real power for a tester is chaining several small, well-understood tools (`grep`, `cut`, `sort`, `uniq -c`) instead of reaching for a one-off script — it's faster to write, easier to verify piece by piece, and works identically on any machine with coreutils.

## Core concepts

- **stdin/stdout/stderr**.
- **Pipe `|`**.
- **Redirects `>`, `>>`, `<`, `2>`**.
- **tee**.
- **Here-docs**.

## How it works

1. Shell sets up file descriptors.
2. Commands run concurrently.
3. Data flows through the pipe.
4. Redirects write to files.

## Worked example

Pipeline on a lab log: `grep Failed auth.log | cut -d' ' -f11 | sort | uniq -c | sort -rn | head` to find top failing sources.

## Attack scenarios

Redirecting to privileged files and shell injection through unsanitised pipelines.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid building shell strings from input, quote, use safe APIs.

## Whitebox: source to sink

```bash
# Building a recon pipeline incrementally — verify each stage before adding the next
grep Failed /var/log/auth.log                     # 1: find failed-login lines
grep Failed /var/log/auth.log | cut -d' ' -f11     # 2: extract the source IP field
grep Failed /var/log/auth.log | cut -d' ' -f11 | sort | uniq -c | sort -rn | head
#    3: count occurrences per IP, most frequent first — top brute-force sources

# Capturing both streams so nothing silently disappears:
./scan.sh target.txt > results.txt 2>&1
```

## Practise this (labs, in order)

1. **OverTheWire: Bandit** (https://overthewire.org/wargames/bandit/) — nearly every level rewards fluent pipe/redirect use.
2. **TryHackMe/HTB Academy Linux fundamentals modules**: build a log-analysis one-liner from scratch, verifying each added stage's output before piping into the next.

## Chains

During log review after an incident, a single well-built pipeline (`grep`, `cut`, `sort`, `uniq -c`) can surface a brute-force source IP in seconds that would take far longer to find by eye — the pipeline itself is often the fastest route from raw evidence to an actionable IOC.

## Study real reports

Pipes and redirection rarely appear by name in a disclosed report, but the triage and log-analysis one-liners behind almost every "how the researcher found this" section in **HackerOne Hacktivity** (https://hackerone.com/hacktivity) reports lean on exactly this skill.

## Interview questions

1. What's the difference between `>` and `>>`?
2. Why might `scan.sh > out.txt` hide an important error?
3. Build (in words) a pipeline that lists the ten most common user-agents in a web log.

## Revision questions

- What is stderr?
- Write a pipeline that counts unique IPs.
