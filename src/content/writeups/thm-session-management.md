---
title: "TryHackMe: Session Management"
description: "Tracing a login flow through all four session lifecycle stages — creation, tracking, expiry, termination — plus cookie/token hardening and a client-side-trust access-control failure."
date: 2026-12-06
categories: [TryHackMe, Web]
tags: [sessions, cookies, jwt, access-control, broken-authentication]
severity: Medium
draft: false
---

<!--
  Based on the author's own notes from the TryHackMe Session Management room
  (see https://github.com/0xenamulhq/WEB1-Certification-Preparation,
  WEB1-Path/01-Authentication/02.Session-Management.md). The source notes
  describe the practical lab in general terms only (no recorded payloads or
  findings), so the lab section here stays at the same conceptual level
  rather than inventing specifics that weren't actually captured.
-->

## Overview

| Field | Detail |
| --- | --- |
| Platform | TryHackMe |
| Room | Session Management |
| Theme | HTTP is stateless — sessions are the mechanism that fakes memory, and every stage of that mechanism's lifecycle can fail independently |
| Tools used | Burp Suite (Proxy, Repeater, HTTP History), browser DevTools (Application → Cookies/Storage, Network → Headers) |
| Goal | Walk the full session lifecycle — creation, tracking, expiry, termination — and find where each one breaks |

## Background

A session is the trick that makes a stateless protocol remember you: log in once, and the server hands back a token your browser then presents on every later request. The room frames session security as four separate lifecycle stages, each with its own weaknesses, plus a cookies-vs-tokens comparison and an authentication-vs-authorization distinction that most of the interesting bugs actually hinge on.

## The lifecycle, stage by stage

| Stage | What should happen | Weakness if it doesn't |
| --- | --- | --- |
| **1. Creation** | A fresh, high-entropy session ID is issued at login (`POST /login` → `Set-Cookie`) | Predictable IDs; the pre-login token carries over unchanged (session fixation) |
| **2. Tracking** | Every subsequent request (`GET /dashboard` with the cookie) is both authenticated *and* re-authorized | The server checks "is this a valid session" but not "is this specific action allowed for this user" |
| **3. Expiry** | Idle and absolute timeouts invalidate old sessions | A browser left open indefinitely, or an old captured token, still works |
| **4. Termination** | Logout invalidates the session **server-side** | Logout only clears the browser's cookie; the old token still works if replayed |

## Authentication vs. authorization (the distinction most bugs hide in)

Authentication answers *who are you*; authorization answers *what are you allowed to do*. A valid session proves the first and nothing about the second — the room's IAAA model (Identification, Authentication, Authorization, Accountability) exists precisely because treating "has a valid cookie" as "is allowed to do this" is where most session-management bugs actually live, not in the cryptography of the token itself.

## Cookies vs. tokens

| | Cookies | Tokens (e.g. JWT) |
| --- | --- | --- |
| Sent automatically by the browser | Yes | No — must be attached manually (usually `Authorization: Bearer <token>`) |
| Key attributes | `Secure`, `HttpOnly`, `SameSite`, `Expires`/`Max-Age`, `Path`, `Domain` | Signature algorithm, claims (`exp`, `aud`, `iss`) |
| Typical failure | Missing `HttpOnly`/`Secure`/`SameSite` | Sent in a URL query string instead of a header, where it ends up in logs and browser history |

Missing `HttpOnly` lets an XSS bug steal the cookie outright; missing `Secure` lets it leak over plain HTTP; missing `SameSite` lets it ride along on a forged cross-site request (CSRF) even though it was never stolen at all — three different bugs with the same root symptom (session riding), each with a one-line fix.

## Lab: client-side trust vs. real access control

The room's practical exercise investigates a login/dashboard application in four steps rather than firing a single payload:

1. **Role enumeration** — log in as a low-privilege user and inspect, via DevTools, what role/permission data the client receives.
2. **Client-side state** — check whether a role flag (e.g. an `isAdmin` field) in the page's JavaScript state is what decides what's shown — not what's actually allowed.
3. **Authorization testing** — call the privileged endpoint directly (Burp Repeater), bypassing the UI entirely, and see whether the server enforces the same restriction the UI appeared to.
4. **Data investigation** — review what the response actually returns when that server-side check is missing.

The lesson: a hidden button is not an access control. If the only thing standing between a regular user and an admin action is that the frontend doesn't render the button, the backend has no access control at all — it has a UI suggestion.

## Root Cause (Whitebox View)

```python
# Vulnerable: no rotation at login, weak cookie flags, authorization only in the UI
session['user_id'] = user.id
response.set_cookie('session', sid)                 # no HttpOnly/Secure/SameSite

@app.route('/api/admin/users')
def admin_users():
    # only checks "is logged in", never "is this user an admin"
    if 'user_id' in session:
        return jsonify(all_users())

# Fixed: fresh token at login, hardened cookie, server-side authorization check
rotate_session()
response.set_cookie('session', new_sid,
                     httponly=True, secure=True, samesite='Lax')

@app.route('/api/admin/users')
def admin_users():
    if not (current_user.is_authenticated and current_user.role == 'admin'):
        abort(403)
    return jsonify(all_users())
```

## Remediation

In priority order:

1. Issue a new, high-entropy session ID at login and on any privilege change — never reuse a pre-login token (closes fixation).
2. Set `HttpOnly`, `Secure` and `SameSite` on every session cookie; never put a token in a URL.
3. Enforce both idle and absolute session timeouts, checked server-side on every request.
4. Make logout invalidate the session server-side, not just clear the client's cookie.
5. Re-check authorization — not just authentication — on every privileged endpoint, regardless of what the UI shows or hides.

## Takeaways

- The four lifecycle stages (creation, tracking, expiry, termination) are a checklist: test each one, not just "can I steal a cookie."
- Authentication and authorization are two different checks; a valid session only ever proves the first.
- A UI element being hidden is not a security control — the server has to enforce it independently.
- Credit: based on the author's own TryHackMe room notes in [`0xenamulhq/WEB1-Certification-Preparation`](https://github.com/0xenamulhq/WEB1-Certification-Preparation/blob/main/WEB1-Path/01-Authentication/02.Session-Management.md).

## See also

The full conceptual deep dive — mental model, source-to-sink whitebox view, chaining into XSS/CSRF, and real HackerOne reports — lives on the **Session management vulnerabilities** page in the private study workspace.
