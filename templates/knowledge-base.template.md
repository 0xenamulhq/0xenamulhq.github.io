---
title: {{title}}
description: "TODO: one sentence a recruiter can skim: what the flaw is and what it chains into."
date: {{date}}
categories: []
tags: []
visibility: public
draft: true
---

<!--
  Categories allowed: PortSwigger, TryHackMe, Web, Chaining, Whitebox, Reporting
  Optional front matter line: severity: Info | Low | Medium | High | Critical
  Set draft: false when you are done.
-->

## 1. Definition & Core Mechanism

What the flaw is, and why it exists architecturally. Name the components and the trust assumption that breaks.

## 2. Initial Recon & Detection Signals

Exact headers, endpoints, parameters or error behaviour that tip you off during enumeration.

```http
GET /example?param=value HTTP/1.1
Host: target.example.com
```

## 3. Exploitation & Chaining

Raw Burp Repeater requests. Show how a low-impact bug chains into high impact.

| Link | Standalone severity | Why it matters |
| --- | --- | --- |
| Bug A | Low | TODO |
| Bug B | Medium | TODO |
| **Chain** | **High** | TODO |

## 4. Whitebox (Source → Sink) View

5 to 10 lines of vulnerable code. Mark the source and the sink in comments.

```php
<?php
$input = $_GET['param'];   // SOURCE
dangerous_call($input);    // SINK
```

## 5. Final Report & Remediation Snippet

**Executive summary (4 lines):**

```text
Impact:
Cause:
Likelihood:
Priority:
```

**Patched code:**

```php
<?php
// the fix
```
