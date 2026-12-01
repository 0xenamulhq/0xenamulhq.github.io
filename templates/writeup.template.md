---
title: {{title}}
description: "TODO: one sentence on the technique and the result."
date: {{date}}
categories: []
tags: []
visibility: public
draft: true
---

<!--
  Fill every TODO from YOUR own run. Redact flags and passwords, for example THM{****}.
  Categories allowed: PortSwigger, TryHackMe, Web, Chaining, Whitebox, Reporting
  Optional front matter line: severity: Info | Low | Medium | High | Critical
  visibility: private hides this from the public site (the file is still in your repo).
  Set draft: false when you are done.
-->

## Overview

| Field | Detail |
| --- | --- |
| Platform | TODO |
| Lab / Room | TODO |
| Level | TODO |
| Goal | TODO |
| Vulnerable input | TODO |

## Recon

What you saw first, and the hypothesis you formed.

```http
GET /path?param=value HTTP/1.1
Host: <target>
```

## Exploitation

Numbered steps. Each step shows the raw request or command and what the response proved.

## Root Cause (Whitebox View)

```php
<?php
// vulnerable code, with SOURCE and SINK marked in comments
```

## Remediation

```php
<?php
// patched code
```

## Takeaways

- What you would check first next time.
- Credit any walkthrough or hint you used.
