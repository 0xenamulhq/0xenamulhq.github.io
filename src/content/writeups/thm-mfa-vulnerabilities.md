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

**Target:** `mfa.thm` (TryHackMe AttackBox) · **Factors tested:** password (knowledge) + OTP (possession/delivery) · **Tools:** Burp Suite, browser DevTools, Python Requests

MFA requires two or more factors from different categories — something you know (password), something you have (an authenticator app or OTP delivery channel), something you are (biometrics) — so that compromising one alone isn't enough. That guarantee lives entirely in the server's enforcement: whether the OTP value stays genuinely secret, whether the server tracks "primary login passed" and "MFA passed" as two independently-checked states, and whether the OTP itself is actually unpredictable. This room has three separate labs, and we went after all three guarantees in turn — without touching any cryptography.

## 1. Reading the OTP straight out of an API response

**Target:** `http://mfa.thm/labs/first/mfa`

We logged in with valid credentials, reached the MFA verification page, and requested an OTP. Before doing anything else, we opened DevTools → Network and watched the XHR call that request triggered. The response to that call didn't just acknowledge that an OTP had been sent — it contained the OTP itself:

```http
POST /labs/first/mfa/token HTTP/1.1
Host: mfa.thm
Cookie: session=...

{"action":"request_otp"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"status":"sent","otp":"4821"}
```

That's the entire attack. We never touched the SMS/email/authenticator channel the application presumably also used — we just read the OTP off a response that was never supposed to expose it. Anyone who can see this response (DevTools, a proxy, a script sniffing the XHR) obtains the OTP with zero interaction with the actual delivery channel.

## 2. Reaching the dashboard without ever submitting an OTP

**MFA endpoint:** `http://mfa.thm/labs/second/mfa` · **Protected endpoint:** `http://mfa.thm/labs/second/dashboard`

For the second lab, we submitted valid primary credentials as before, but instead of continuing to the MFA page, we navigated directly to the dashboard URL:

```http
GET /labs/second/dashboard HTTP/1.1
Host: mfa.thm
Cookie: session=...
```

```http
HTTP/1.1 200 OK
Content-Type: text/html

<!-- protected dashboard content, flag included -->
```

No OTP was ever submitted, and the server returned the protected content anyway. This told us the server only tracks whether primary authentication succeeded — it never separately checks that the MFA challenge was also completed before serving the protected route. Illustrative (not the lab's actual source) logic for what's missing on the server side:

```python
if not session.get("authenticated"):
    deny_access()

if not session.get("mfa_verified"):   # the check this app is missing
    deny_access()

return dashboard()
```

A user who's passed the password check but not MFA should sit in a distinct, partially-authenticated state, and every protected endpoint needs to check that state itself — not trust that the frontend will politely redirect through the MFA page first.

## 3. Walking in with a predictable, static OTP

**Target:** `http://mfa.thm/labs/third/` · **OTP endpoint:** `/labs/third/mfa` · **Dashboard:** `/labs/third/dashboard`

For the third lab we scripted the login with a persistent session and, instead of reading a real OTP from anywhere, just tried a guess:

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

```text
OTP accepted — proceeding to dashboard
```

`1337` was accepted on the first try, with no real secret ever observed beforehand. Whether the underlying bug is a hardcoded value or a weak generation algorithm, the practical effect is the same: this OTP wasn't doing the job of being unpredictable and single-use, which made it guessable in exactly one request.

## Conclusion

1. Lab 1 leaked the OTP directly in a client-readable API response, making the actual delivery channel irrelevant.
2. Lab 2 never checked MFA completion on the protected route itself, so a direct request to the dashboard skipped the second factor entirely.
3. Lab 3 accepted a static, guessable OTP (`1337`), with no rate limiting or entropy behind it.

None of these three bugs breaks any cryptography — each is a missing or misplaced server-side check. "Primary authenticated" and "MFA verified" need to be two distinct, independently-checked session states enforced on every protected route; OTP values need to stay server-side and never appear in a client-readable response; and every OTP needs real entropy, a short expiry, and single-use invalidation. A correctly-generated OTP that leaks through an inspectable response is exactly as broken as a predictable one — the attacker never has to guess either way.

## References

- [OWASP Cheat Sheet Series — Multifactor Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)
- The private study workspace's MFA page, which covers these same three scenarios alongside the broader theory of authentication factors, server-side state, and MFA fatigue/push-bombing attacks.
