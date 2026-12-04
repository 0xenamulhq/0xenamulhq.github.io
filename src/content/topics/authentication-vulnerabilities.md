---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Authentication vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 169,
  "prerequisites": [
    "authentication"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authentication",
    "password-reset-vulnerabilities",
    "mfa-vulnerabilities",
    "sessions",
    "session-management-vulnerabilities",
    "hash-functions"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger: Authentication vulnerabilities",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Top 10: A07 Identification and Authentication Failures",
      "url": "https://owasp.org/Top10/A07_2021-Identification_and_Authentication_Failures/",
      "kind": "official"
    },
    {
      "title": "OWASP Authentication Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

Authentication vulnerabilities are the ways an attacker **gets in without being the real user**: guessing the password, learning which usernames exist, tricking the "forgot password" feature, or sneaking past the second step. The login form is only one door. Password reset, "remember me", registration and MFA are other doors, and attackers choose the weakest.

## Definition

Authentication vulnerabilities are flaws in how a system verifies identity, allowing an attacker to sign in as another user, bypass login steps, or take over accounts. They come from weak logic, weak secrets, or missing limits.

## Why it matters

A successful attack gives the attacker everything the victim can do, with no suspicious exploit. It also looks like normal traffic in logs. Account takeover is the typical impact, and for admin accounts it can mean full compromise.

## Core concepts

- **Brute force**: trying many passwords for one account.
- **Password spraying**: trying a few common passwords across many accounts, to avoid lock-outs.
- **Credential stuffing**: trying real leaked pairs from other breaches.
- **Username enumeration**: finding valid usernames from differences in messages, status codes or response time.
- **Flawed rate limiting**: limits tied to something easy to change (an IP header) or reset on each success.
- **Flawed two-factor logic**: the application sets the session before the second step is complete, or accepts the code for any user.
- **Weak recovery**: predictable reset tokens, tokens that do not expire, or a reset link built from the `Host` header.
- **Remember-me cookies** that contain predictable or reversible values.

## How it works

**Enumeration by message.** Two requests:

```http
POST /login HTTP/1.1
Content-Type: application/x-www-form-urlencoded

username=alice&password=wrong
```

```text
Response: "Incorrect password"      <- the user alice exists
```

```http
username=zzzz&password=wrong
```

```text
Response: "Unknown user"            <- no such user
```

A script can now test thousands of names and keep the ones that say "Incorrect password".

**Enumeration by timing.** If the server only hashes the password when the user exists, responses for real users take longer. Sending a very long password makes the difference easy to measure.

## Worked example: a broken second factor

A site asks for username and password, then a six-digit code.

1. Step 1 succeeds. The server already sets a cookie `session=abc` that marks the user as logged in, and only a later page asks for the code.
2. The tester requests `/account` directly with that cookie. It loads. The second factor was never enforced.

Or the code check is vulnerable differently:

3. The code endpoint reads `username=` from a hidden field. The tester logs in as himself, then changes the field to `victim` when submitting the code. If the server checks "is this a valid code for *the posted user*" and does not tie it to the first step, the attacker can try all 1,000,000 codes against the victim with no limit.

The fix: bind the second step to the first step on the server, enforce a short expiry, and limit attempts per account.

## Attack scenarios

- Brute force the login with a wordlist, switching a forged `X-Forwarded-For` to evade an IP-based limit.
- Spray `Winter2024!` across all accounts.
- Reset link poisoning: sending the reset request with a changed `Host` header so the emailed link points to an attacker's site.
- Guess or reuse a short password reset token.
- Steal or forge a remember-me cookie.

## Common mistakes

- Different messages for unknown user and wrong password.
- Limits per IP only, or counters that reset when the right password is entered once.
- Allowing endless code attempts.
- Reset tokens made from time or user ID.
- Not invalidating sessions after a password change.

## Defences

- One generic error message and similar timing in every failed login path.
- Rate-limit by account and by source, with progressive delays and alerting. Use CAPTCHA only as a supplement.
- MFA enforced on the server before any session is considered authenticated.
- Reset tokens: random, long, single-use, short-lived, stored hashed, and never built from the `Host` header.
- Check new passwords against breached password lists.
- Invalidate all sessions on password change.

## Practical exercises

1. In a PortSwigger lab, complete the username enumeration lab and write down which difference revealed the valid user.
2. List every authentication-related page of an app you own and rate each for rate limiting.
3. Explain why per-IP lock-outs do not stop credential stuffing.

## Revision questions

1. What is the difference between brute force, password spraying and credential stuffing?
2. Name three ways an application can leak whether a username exists.
3. How can MFA be bypassed without breaking the code?
4. Why must reset tokens be random and short-lived?
5. Why does a per-IP limit fail when an attacker uses many addresses?
