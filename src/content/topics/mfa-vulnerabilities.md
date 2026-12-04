---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "MFA vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 174,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authentication-vulnerabilities",
    "password-reset-vulnerabilities",
    "race-conditions",
    "session-management-vulnerabilities",
    "authentication",
    "rate-limiting",
    "sessions",
    "oauth-2-0"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "PortSwigger Web Security Academy: Multi-factor authentication vulnerabilities",
      "url": "https://portswigger.net/web-security/authentication/multi-factor",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Authentication Cheat Sheet (MFA)",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "NIST SP 800-63B: Authenticator requirements",
      "url": "https://pages.nist.gov/800-63-3/sp800-63b.html",
      "kind": "standard"
    },
    {
      "title": "CWE-287: Improper Authentication",
      "url": "https://cwe.mitre.org/data/definitions/287.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: 2FA/MFA bypass",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

MFA adds a second step after the password — a code from an app or SMS, a push, a security key. It should mean "even with your password, an attacker is stuck." MFA vulnerabilities are the ways that second step is bypassed, skipped, guessed, or never really enforced — so the extra security was an illusion.

Analogy: a second locked door after the lobby. It only helps if it is actually locked, cannot be walked around, and the key cannot be guessed by trying a thousand combinations quickly. MFA bugs are the second door left ajar, a side corridor around it, or a lock you can brute force.

## Definition

MFA vulnerabilities are weaknesses in the design or implementation of multi-factor authentication that let an attacker complete login without satisfying the second factor — via flawed flow logic, missing enforcement, brute-forceable codes, or trust/recovery loopholes. They fall under improper authentication (CWE-287).

## Why it matters

- MFA is the main defence against stolen/guessed passwords, so bypassing it restores full account takeover despite the password being protected.
- The bugs are **flow logic**, which scanners miss and manual testers find — strong bounty/exam value.
- It completes your authentication picture: password, session, reset, and second factor as one state machine.

## Mental model

> **MFA is a second gate in the login state machine. It only works if (1) you cannot reach the logged-in state without passing it, (2) the code/factor cannot be brute-forced, and (3) there is no alternate path (recovery, "trust device", a second account action) that skips it. Attack each of the three.**

Questions:

1. **Enforcement**: can I reach post-login pages/actions without completing MFA (direct navigation, a different endpoint, an API that skips it)?
2. **Brute force**: is the code (often 6 digits) rate-limited and single-use, or can I guess it?
3. **Bypass paths**: does the reset flow, "remember this device," social login, or a session quirk let me around MFA?

## Core concepts

- **Enforcement gap**: the second step is a UI page, but the session is already "logged in" after the password, so skipping the page works.
- **Code brute force**: short numeric codes are guessable if not rate-limited and expired/single-use.
- **Flawed verification binding**: the MFA step verifies a code for *an account the attacker can change* (e.g. the account is taken from a client value), letting them MFA their own factor against the victim's session.
- **Recovery loopholes**: backup codes, "lost device" flows, or password reset that logs in without MFA.
- **"Trusted device"**: weak implementations that are easy to forge or over-broad.

## How it works

After the password step, a correct implementation puts the session in a "pending MFA" state and refuses everything sensitive until the second factor is verified, then rotates to a fully authenticated session. Bugs appear when: the session is already fully authenticated after the password (so the MFA page is cosmetic and can be skipped by going straight to a post-login URL/endpoint); the code is short and not rate-limited (brute force); the verification is bound to an account value the attacker controls; or a recovery/trust path skips MFA entirely. You test by attempting each — notably by trying to use the app *without* completing the MFA page, and by checking rate limits on the code.

## Deep dive

### The classic bug: MFA is decorative
The most common finding is that the password step already establishes a logged-in session, and the MFA page is just the next screen. An attacker who knows the password logs in, then navigates directly to an authenticated page or calls an authenticated API, bypassing the second factor. The fix is a genuine **two-stage session**: "password-verified" is not "authenticated"; only passing MFA grants full access, enforced server-side on every sensitive request.

### Short codes need strict limits
A 6-digit code is one-in-a-million per guess — trivial to brute force at scale without strict rate limiting, lockout, and single-use expiry. And remember the GraphQL/alias and race lessons: attackers may try to send many guesses in one request or concurrently. So "we have MFA" without robust anti-brute-force is weak MFA.

### Binding and recovery are quieter bypasses
If the MFA verification trusts an account identifier from the client, an attacker can verify *their own* factor while riding the victim's session. And recovery paths (backup codes, "lost authenticator," or a password reset that logs the user in) often skip MFA — making them the real weak link, exactly as with the reset flow in plain authentication.

### Phishing-resistant factors change the game
SMS and TOTP can be phished/relayed; **passkeys/WebAuthn** (hardware-backed, origin-bound) resist phishing. This matters for defence design and is worth understanding as the direction MFA is heading (per NIST guidance).

## Worked example

On PortSwigger's MFA labs:

1. Log in with the password, then try to reach an authenticated page/endpoint without completing the second step. Does it work?
2. Check the code step for rate limiting and single-use expiry; reason about brute force.
3. Test whether the verification is bound to an account value you can change.
Write which of the three mental-model conditions failed.

## Attack scenarios

- Account takeover by skipping the MFA step after obtaining the password.
- Brute-forcing an unthrottled OTP code.
- Verifying the attacker's own factor against the victim's session due to bad binding.
- Bypassing MFA via a recovery/reset path.

## Whitebox: source to sink

Vulnerable (password alone creates a full session; MFA is a later page):

```python
if password_ok(user, pw):
    login_user(user)          # fully authenticated already — MFA page is optional
    return redirect("/mfa")   # attacker can skip to /dashboard
```

Safer (two-stage session; enforce MFA server-side; limit the code):

```python
if password_ok(user, pw):
    session["stage"] = "mfa_pending"         # NOT authenticated yet
    return redirect("/mfa")

# every sensitive route:
if session.get("stage") != "authenticated": abort(403)

# at /mfa: verify a single-use, expiring code bound to THIS user, rate-limited;
# only then: session["stage"] = "authenticated" (and rotate the session id)
```

In review, confirm a genuine pending-MFA state enforced on every sensitive request, rate-limited single-use codes, correct account binding, and that recovery paths also require MFA (or equivalent).

## Common mistakes

- **Testers**: testing only the MFA page and not trying to skip it; not checking code rate limits.
- **Developers**: full session after password; MFA enforced only in the UI; unthrottled codes; verification bound to client-supplied account; recovery paths that skip MFA.

## Defences

1. **Two-stage session**: password-verified ≠ authenticated; grant full access only after MFA, enforced server-side everywhere.
2. **Rate-limit, expire and single-use** codes; detect brute force (including batched/concurrent attempts).
3. **Bind verification to the server-known user**, never a client value.
4. **Require MFA on recovery paths**; secure backup codes and "trusted device."
5. Prefer **phishing-resistant factors** (passkeys/WebAuthn) for high-value accounts.

## Practise this (labs, in order)

1. **PortSwigger — MFA labs** (bypass by skipping, brute force, flawed logic): https://portswigger.net/web-security/authentication/multi-factor
2. Read the **Authentication** and **Password reset** deep-dives here for the full login state machine.
3. **HackTricks — 2FA/MFA bypass** for a bypass checklist: https://book.hacktricks.wiki/

## Chains

- **Leaked/guessed password + MFA bypass → account takeover** (MFA was the last line).
- **Password reset that skips MFA → ATO** (combine with password-reset page).
- **Alias/batch or race on the OTP endpoint → brute force the code** (combine with GraphQL/race).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"2FA bypass"**, **"MFA bypass"** — note which of enforcement/brute-force/recovery failed: https://hackerone.com/hacktivity

## Interview questions

1. What is the "MFA is decorative" bug, and the fix?
2. Why do short OTP codes need strict rate limiting, and how might attackers get many guesses?
3. How can bad account binding let an attacker use their own second factor?
4. Why are recovery paths a common MFA bypass?
5. Why are passkeys/WebAuthn considered phishing-resistant?

## Revision questions

1. Password-verified should equal "authenticated" — true or false?
2. Name the three conditions MFA must satisfy.
3. What three properties should an OTP code have?
4. Where must the verified account identity come from?
5. Which factor type resists phishing?
