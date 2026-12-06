---
title: "TryHackMe: Multi-Factor Authentication Vulnerabilities"
description: "Three MFA implementation failures — OTP disclosure via an API response, missing server-side MFA enforcement, and a predictable/static OTP — each with root cause, PoC, and remediation."
date: 2026-12-07
categories: [TryHackMe, Web]
tags: [mfa, authentication, otp, access-control, broken-authentication]
severity: High
draft: false
---

<!--
  Based on the author's own lab notes from the TryHackMe Multi-Factor
  Authentication room (see https://github.com/0xenamulhq/WEB1-Certification-Preparation,
  WEB1-Path/01-Authentication/05.Multi-Factor-Authentication.md). Session
  cookies and other live lab identifiers from the original notes are
  intentionally omitted here, per the original report's own guidance not to
  publish them.
-->

## Overview

| | |
|---|---|
| **Target** | `mfa.thm` (TryHackMe AttackBox) |
| **Factors tested** | Password (knowledge) + OTP (possession/delivery) |
| **Vulnerabilities** | OTP disclosure via an API response; missing server-side MFA enforcement; predictable/static OTP acceptance |
| **Tools** | Burp Suite, browser DevTools, Python Requests |

## Background

MFA requires two or more factors from different categories — something you know (password), something you have (an authenticator app or OTP delivery channel), something you are (biometrics) — so that compromising one alone isn't enough. That guarantee lives entirely in the server's enforcement: whether the OTP value stays genuinely secret, whether the server tracks "primary login passed" and "MFA passed" as two independently-checked states, and whether the OTP itself is actually unpredictable. All three labs in this room broke one of those three guarantees, without touching any cryptography.

## Lab 1: OTP disclosure through an API response

**Affected endpoint:** `http://mfa.thm/labs/first/mfa` (OTP generation via a `/token`-style endpoint)

Requesting an OTP on the verification page triggers an XHR call. Inspecting that request in the browser's Network tab shows the response itself contains the verification value — not just a "sent" acknowledgement, but the OTP the application presumably also delivered through its intended channel:

1. Log in with valid credentials and reach the MFA verification page.
2. Open DevTools → Network tab, then request an OTP.
3. Inspect the XHR response tied to the token endpoint.
4. Observe the OTP value present directly in the JSON response body.

**Root cause:** the application exposes a value through a client-accessible API response that should only ever travel through its intended out-of-band channel (SMS/email/authenticator app). Anyone able to read that response — via dev tools, a proxy, or a script — obtains the OTP without the delivery channel at all.

**Remediation:** never return the OTP value itself in a response meant only to trigger delivery; keep verification entirely server-side; bind the OTP to the correct user and transaction; expire it quickly and invalidate it after one use; avoid logging it anywhere.

## Lab 2: MFA bypass via direct dashboard access

**MFA endpoint:** `http://mfa.thm/labs/second/mfa` · **Protected endpoint:** `http://mfa.thm/labs/second/dashboard`

After submitting valid primary credentials, navigating directly to the dashboard URL — without ever submitting an OTP — succeeds and returns the protected content (including the lab's flag).

**Root cause:** the server only tracks whether primary authentication succeeded; it never separately verifies that the MFA challenge was also completed before serving the protected route. Illustrative (not the lab's actual source) logic for what's missing:

```python
if not session.get("authenticated"):
    deny_access()

if not session.get("mfa_verified"):   # the check this app is missing
    deny_access()

return dashboard()
```

A user who's passed the password check but not MFA should sit in a distinct, partially-authenticated state — and every protected endpoint needs to check that state itself, not trust that the frontend will politely redirect through the MFA page first.

**Remediation:** maintain `mfa_verified` as a separate, server-side session flag; check it on every protected endpoint, not just the one the frontend happens to link to; never rely on hiding a link or redirecting as the actual access control; ensure session state can't be altered client-side.

## Lab 3: predictable/static OTP acceptance

**Target:** `http://mfa.thm/labs/third/` · **OTP endpoint:** `/labs/third/mfa` · **Dashboard:** `/labs/third/dashboard`

A Python Requests script, maintaining a persistent session across login and OTP submission, submits the value `1337` as the OTP and receives a `302` redirect to the dashboard:

```python
import requests

session = requests.Session()
session.post("http://mfa.thm/labs/third/", data={"email": "thm@mail.thm", "password": "test123"})

otp = "1337"
otp_data = {"code-1": otp[0], "code-2": otp[1], "code-3": otp[2], "code-4": otp[3]}
resp = session.post("http://mfa.thm/labs/third/mfa", data=otp_data, allow_redirects=False)

if resp.status_code == 302 and resp.headers.get("Location") == "/labs/third/dashboard":
    print("OTP accepted — proceeding to dashboard")
```

**Root cause:** the verification step accepted a specific, scriptable value with no real secret ever observed by the attacker. Whether the underlying bug is a hardcoded value, a weak generation algorithm, or something lab-specific, the practical effect is the same: the OTP wasn't doing the job of being unpredictable and single-use.

**Remediation:** generate OTPs with a cryptographically secure random source and adequate entropy; bind each one to the specific user and authentication transaction; expire quickly and invalidate after use; rate-limit and monitor repeated failed attempts.

## Comparison

| Lab | Weakness | Core question |
|---|---|---|
| 1 — OTP leakage | Verification value disclosed to the client | Can an unauthorized party read the OTP from the app's own response? |
| 2 — MFA bypass | Second factor never enforced on the protected resource | Can a user reach the dashboard without completing MFA? |
| 3 — Predictable OTP | Verification accepts a fixed/guessable value | Can an attacker guess or reuse the OTP and pass verification? |

## Takeaways

- None of these three bugs breaks any cryptography — each is a missing or misplaced server-side check.
- "Primary authenticated" and "MFA verified" must be two distinct, independently-checked session states, enforced on every protected route.
- A correctly-generated OTP that leaks through an inspectable response is exactly as broken as a predictable one — the attacker never has to guess either way.
- A pentest of any MFA implementation should test all three angles separately: does the OTP ever appear somewhere it shouldn't, is MFA completion actually enforced server-side, and is the OTP itself genuinely unpredictable.

## See also

The private study workspace's MFA page covers these same three scenarios alongside the broader theory of authentication factors, server-side state, and MFA fatigue/push-bombing attacks.
