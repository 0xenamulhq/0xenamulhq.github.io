---
title: "TryHackMe: Domino"
description: "TODO: one sentence on the chain and the final impact, in your own words."
date: 2026-11-30
categories: [TryHackMe, Web, Chaining]
tags: [chaining, jwt, file-read, rce, privesc]   # TODO: trim to what you actually used
draft: true                                      # set to false when every TODO is filled in
---

<!--
  Skeleton only. The weakness classes in the chain table follow the public
  walkthrough at https://cybermaksx.com/writeups/domino.html (copyright CyberMaks).
  The evidence (commands, requests, output, screenshots) must come from YOUR run
  of the room. If you followed that walkthrough, credit it in the Takeaways section.
  Redact flags and passwords (for example THM{****}).
-->

## Overview

| Field | Detail |
| --- | --- |
| Platform | TryHackMe |
| Room | Domino |
| Level | Medium (Linux machine) |
| Theme | Nine weaknesses chained so each one enables the next |
| Time taken | TODO |
| Goal | TODO |

## Recon

TODO: your scan and enumeration commands, and what they exposed.

```bash
# TODO: your real commands, for example
nmap -sC -sV -p- <target-ip>
gobuster dir -u http://<target-ip> -w <wordlist>
```

## The Chain

| Link | Weakness class | What it unlocked |
| --- | --- | --- |
| 1 | Exposed backup directory and API endpoints (content discovery) | TODO |
| 2 | Secret leaked in frontend JavaScript | TODO |
| 3 | Username enumeration + password brute force | TODO |
| 4 | JWT signature verification disabled | TODO |
| 5 | Unrestricted file-read API | TODO |
| 6 | Session cookie forged with a leaked signing secret | TODO |
| 7 | Remote file inclusion reaching `eval()` | TODO |
| 8 | Password reuse (lateral movement) | TODO |
| 9 | World-writable script run by a root cron job | TODO |

For each link below, write: **why you suspected it**, the **raw request or command**, and **what the response proved**.

### Link 1: Exposed backup and API endpoints

TODO

```http
GET /todo HTTP/1.1
Host: <target-ip>
```

### Link 2: Secret in frontend JavaScript

TODO

### Link 3: Username enumeration and brute force

TODO

### Link 4: Disabled JWT signature check

TODO

### Link 5: Unrestricted file read

TODO

### Link 6: Forged session cookie

TODO

### Link 7: File inclusion to remote code execution

TODO

### Link 8: Password reuse

TODO

### Link 9: Root cron job

TODO

## Root Cause (Whitebox View)

Pick the link where you saw (or can reason about) the code, such as the `eval()` include or the JWT verification. Mark the source and the sink.

```php
<?php
// TODO
```

## Remediation

Fixing the **first** link breaks the chain, but each link needs its own fix. TODO: one line per link, in priority order (for example: verify JWT signatures, restrict the file-read API to an allowlist, never `eval()` user-influenced input, fix cron script permissions).

## Takeaways

- TODO: what you would check first next time.
- TODO: what slowed you down.
- Credit: TODO (name any walkthrough or hint you used).
