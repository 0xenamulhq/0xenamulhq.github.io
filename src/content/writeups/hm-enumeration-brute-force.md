---
title: "TryHackMe: Enumeration & Brute Force"
description: "Verbose login errors leak valid emails, a predictable reset token hands over the account, and weak HTTP Basic Auth falls to a Burp Intruder brute force."
date: 2026-12-02
categories: [TryHackMe, Web, Chaining]
tags: [enumeration, password-reset, brute-force, basic-auth, burp-intruder]
---

## TL;DR

| Stage | Weakness | Impact |
|---|---|---|
| Login form | Verbose error messages | Valid email enumeration |
| Password reset | Predictable token (`token=123`) | Account takeover |
| `/labs/basic_auth/` | Weak credentials, no rate limiting | Brute force → access |

**Chain:** enumerate a valid user → reset their password through a guessable token → reuse the recovered identity → brute-force the Basic Auth realm.

---

## Mindset: How I Approach Any Login/Auth Flow

Before touching payloads, I treat authentication as a **state machine with observable outputs** — every response (body, status code, length, timing, headers) is a signal, and the question is always: *does this app leak more than it should?*

My default checklist when I land on a login, register, or password-reset form:

1. **Fingerprint the "no" responses first.** Submit a definitely-wrong email and a definitely-wrong password separately, and diff every field of the response: message text, HTTP status, `Content-Length`, response time. If any of these differ between "user doesn't exist" and "user exists, wrong password," enumeration is possible — full stop.
2. **Check the obvious channels before the subtle ones.** In order of how often I find something:
   - Error message text (`"Email does not exist"` vs `"Invalid password"`) — the most common and the first thing I checked here.
   - HTTP status code (200 vs 401 vs 404 for existing vs non-existing users).
   - Response length/structure (even if the message text is the same, a slightly longer HTML page for valid users is still a leak).
   - Response timing (a bcrypt/password_verify call only runs if the user exists, so valid-user requests are measurably slower — I check this with Burp's response-time column when the message-based signal is suppressed).
   - Registration/forgot-password endpoints, which often have the *same* bug even when login itself is hardened.
3. **Ask "what happens if I automate the oracle?"** One observed difference isn't exploitation — it's an oracle. The next question is always whether I can script it against a wordlist (Burp Intruder, or a quick Python script) to turn a single leak into a list of valid accounts.
4. **Treat every "success" message as a potential secondary leak.** The forgot-password flow here said *"a reset link has been sent"* regardless of input — good, that part didn't leak. But the token itself (`token=123`) was short and sequential, which is the next thing I always check once enumeration confirms real accounts exist: **can I skip knowing the password entirely?**
5. **Never stop at the first win.** Finding one valid email is a finding; chaining it into account takeover via the reset token, then using that identity against the Basic Auth realm, is what turns a low-severity info-leak into a full compromise — which is the story I tell in the report.

> **Rule of thumb I use on real engagements:** if a login system gives me *any* way to distinguish "exists" from "doesn't exist" without solving a CAPTCHA or hitting a rate limit, I flag it immediately — even if I can't chain it further that session. Enumeration is rarely "critical" alone, but it's almost always the first domino.

---

## 1. Verbose Errors: Username Enumeration

**What I did:** submitted a random email with a wrong password to see what the login endpoint gave away, confirmed the oracle manually in Burp, then automated it against a wordlist.

**Step 1a — manual trigger.** A random email returns a distinct error:

![Login form returning "Email does not exist" for an unknown email](/images/thm-enum-bf/01-login-email-not-exist.png)

```http
POST /labs/verbose_login/functions.php HTTP/1.1
Host: 10.49.128.109
Content-Type: application/x-www-form-urlencoded; charset=UTF-8
X-Requested-With: XMLHttpRequest

username=enamul%40gmail.com&password=aaaaaaaaaa&function=login
```

```json
{"status":"error","message":"Email does not exist"}
```

![Burp request/response confirming the "Email does not exist" oracle](/images/thm-enum-bf/02-burp-email-enum-request.png)

**Step 1b — automate the oracle.** One confirmed difference is enough to script. I ran the same check against a small email wordlist and let it flag any response that *didn't* say "Email does not exist":

```bash
cat potential_emails.txt
# canderson@gmail.com
```

![Kali terminal output showing the enumeration script's single hit](/images/thm-enum-bf/03-kali-enum-script-output.png)

**Step 1c — verify the hit.** Re-submitting the login with the discovered email and a wrong password confirms the account is real — the error changes from "doesn't exist" to "wrong password":

![Login form returning "Invalid password" once the enumerated email is used](/images/thm-enum-bf/04-login-invalid-password.png)

```http
username=canderson%40gmail.com&password=aaaaaaaaaa&function=login
```

```json
{"status":"error","message":"Invalid password"}
```

![Burp request/response confirming canderson@gmail.com is a valid account](/images/thm-enum-bf/05-burp-invalid-password-request.png)

> **Detection signal, generalized:** any auth, registration, or password-reset endpoint where the error text, status code, or response length varies by account existence. If I see identical error text, I still check status code and response time before ruling enumeration out.

## 2. Predictable Password Reset Token

**Why I pivoted here:** once I had a confirmed valid email, resetting that account's password is usually faster than brute-forcing it. The first thing I check on any reset flow is *what controls access to the reset itself* — a link? a token? a code? And how is it generated?

The "Forgot Password" flow confirms a reset link was sent without leaking whether the email exists (good practice on their part):

![Forgot password form showing the generic "reset link has been sent" message](/images/thm-enum-bf/06-forgot-password-generic-response.png)

But the reset URL exposes the token directly, and it's short and numeric:

```
/labs/predictable_tokens/reset_password.php?token=123
```

- `token=123` alone returned **Invalid token**, confirming server-side validation exists — so the next question is "how big is the valid token space?"

![Browser showing "Invalid token" for a guessed low-value token](/images/thm-enum-bf/07-reset-token-invalid.png)

- A 1–3 digit numeric space is trivially brute-forceable with Intruder's **Numbers** payload type.
- A valid token returned the account email and a freshly generated password in plaintext, then granted dashboard access:

```
Your new password is: <redacted>
Email: canderson@gmail.com
```

![Reset page disclosing a new plaintext password and the account email](/images/thm-enum-bf/08-reset-token-success-password-leak.png)
![Authenticated dashboard reached using the reset-issued credentials, flag visible](/images/thm-enum-bf/09-dashboard-access-flag.png)

> **Root cause:** reset tokens are low-entropy and sequential, and the new password is displayed in the response instead of requiring the user to set one. On a real engagement I'd also check whether the token is reusable (replay) and whether it's bound to the requesting IP/session.

## 3. HTTP Basic Auth Brute Force

**Why I tried this last:** Basic Auth has no built-in lockout and the credential format is predictable (`base64(user:pass)`), so once I had a confirmed username (`canderson`), it's a natural target for a credential-stuffing style attack rather than blind brute force.

An unauthenticated request to `/labs/basic_auth/` returns `401` with a `WWW-Authenticate: Basic realm="Restricted Area"` header:

```http
GET /labs/basic_auth/ HTTP/1.1
Host: 10.49.128.109
Authorization: Basic <base64(user:pass)>
```

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="Restricted Area"
```

![401 response with the WWW-Authenticate header exposing the Basic realm](/images/thm-enum-bf/10-burp-basic-auth-401.png)

The header is just `base64(username:password)`, so I sent the request to **Intruder**, marked the credential pair as the payload position, and added a **Base64-encode** payload-processing rule so each `user:pass` candidate encodes correctly (with `=` padding not URL-encoded):

![Intruder positions tab with the Authorization header marked as the payload](/images/thm-enum-bf/11-burp-intruder-positions.png)

Sorting results by status code and response length, one candidate returned `200 OK` and the flag:

```http
HTTP/1.1 200 OK
Content-Length: 20

THM{<redacted>}
```

![Successful 200 response from Intruder with the flag in the body](/images/thm-enum-bf/12-burp-basic-auth-success-flag.png)

> **Signal that brute force is viable here:** no CAPTCHA, no visible lockout after repeated 401s, and a confirmed valid username from Step 1 to narrow the search space from "two unknowns" to "one unknown."

## Whitebox View (Source → Sink)

*Illustrative reconstruction of the vulnerable logic based on observed behavior — the lab's actual PHP source wasn't provided.*

```php
// functions.php: login (vulnerable)
$user = getUserByEmail($_POST['username']);
if (!$user) {
    echo json_encode(['status' => 'error', 'message' => 'Email does not exist']); // oracle
    exit;
}
if (!password_verify($_POST['password'], $user['hash'])) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid password']);     // oracle
    exit;
}
```

```php
// reset_password.php (vulnerable)
$token = $_GET['token'];                       // short, guessable
$row = $db->query("SELECT * FROM resets WHERE token = ?", [$token]);
$new = randomString(8);
echo "Your new password is: $new";            // secret returned to requester
```

## Final Report

**Title:** Account enumeration, predictable reset tokens, and weak Basic Auth enable account takeover
**Severity:** High
**Impact:** An unauthenticated attacker can identify valid accounts, take over a user via the reset flow, and brute-force protected areas — a single low-severity leak chains into full account compromise.
**Affected:** `/labs/verbose_login/`, `/labs/predictable_tokens/`, `/labs/basic_auth/`

### Remediation

```php
// 1. Generic error, identical for every failure path
echo json_encode(['status' => 'error', 'message' => 'Invalid email or password']);

// 2. Unpredictable, single-use, expiring reset token
$token = bin2hex(random_bytes(32));
$expires = time() + 900; // 15 minutes
// store hash('sha256', $token), email the link, never display passwords

// 3. Rate limiting / lockout on login and Basic Auth
// e.g. fail2ban, or a per-IP + per-account attempt counter with backoff
```

## Takeaways

- Authentication bugs chain: **enumeration → reset abuse → brute force.** Each step narrows the search space for the next.
- Always diff responses (body, status, length, timing), not just the visible message — the message is the easy case, timing is the one most testers skip.
- A single leak is rarely "critical" alone — the report's job is to show the chain, not just the symptom.
- Defenders: generic errors, high-entropy single-use tokens, rate limiting, MFA.

*Lab credentials and flags are redacted.*