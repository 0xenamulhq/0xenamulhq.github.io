---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "MFA",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 416,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST Digital Identity Guidelines (SP 800-63B)",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

MFA is only as strong as its weakest enforced factor — and in practice, the factor attackers break is almost never the cryptography behind the second factor, it's whether the server actually checks it at all.

## Definition

Multi-Factor Authentication: requiring two or more distinct categories of proof (something you know, something you have, something you are) before granting access, so that compromising one factor alone (a leaked password) isn't enough.

## Why it matters

A password breach is now the baseline assumption for any serious threat model, which is exactly why MFA exists — but a broken MFA implementation gives a false sense of security that's arguably worse than having no MFA at all, since defenders stop worrying about credential-stuffing risk they still actually have.

## Mental model

MFA isn't a second lock on the same door — it's supposed to be a second, different door that only opens with a different kind of key. The instant an application lets you skip straight to the room behind both doors by just rattling the first handle, you've only ever had one lock.

## Deep dive

Nearly every real-world MFA bypass traces back to the same root cause: the server treats "the user passed the first check" as good enough, and never independently re-verifies that the second check was *also* passed on every subsequent request to a protected resource. This shows up in three recurring, distinct forms worth testing for separately: the OTP value itself leaking somewhere it shouldn't (a response body, a log, a verbose error message); the protected endpoint never actually checking an MFA-completion flag at all (so visiting it directly, skipping the OTP step, just works); and the OTP being guessable, static, or reused because its generation or validation logic was never built to resist an attacker who knows exactly what they're looking for. None of these three failure modes requires breaking any cryptography — they're all missing or misplaced server-side checks, which is exactly why they're so commonly found in otherwise "modern" authentication stacks that assumed MFA, once added, took care of itself.

## Core concepts

- **Three factor categories**: knowledge (password, PIN), possession (authenticator app, hardware key), inherence (fingerprint, face) — true MFA combines at least two different categories, not two instances of the same one.
- **OTP (One-Time Password)**: a temporary code, delivered via SMS/email/authenticator app/hardware token, that must be unpredictable, single-use, and time- or attempt-limited to be secure.
- **Server-side state is everything**: MFA security lives entirely in whether the server tracks and enforces "primary auth passed" vs. "MFA passed" as two distinct, separately-checked states.
- **MFA fatigue / push-bombing**: a social-engineering attack where an attacker spams push-based MFA approval requests until the user accidentally (or wearily) approves one.
- **MFA is a mitigation, not a cure**: it meaningfully raises the bar against credential stuffing and phishing of passwords alone, but a poorly implemented MFA flow can be bypassed as easily as having none.

## How it works

1. User submits primary credentials (username/password).
2. Server validates credentials and, if correct, marks the session as primary-authenticated but not yet MFA-verified.
3. Server generates or triggers delivery of an OTP (or prompts for a hardware/biometric factor).
4. User submits the second factor.
5. Server validates the second factor specifically, and only then marks the session as fully authenticated and grants access to protected resources.

## Worked example

In a lab, complete primary login, then manually navigate directly to a protected URL before submitting the OTP, to test whether the application actually enforces a separate MFA-verified session state or just trusts primary authentication.

## Attack scenarios

An application that generates a correct OTP server-side but returns it in an inspectable API response meant only to trigger an SMS/email send has handed the attacker the exact value the whole mechanism was designed to keep secret.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce a genuinely separate, server-side MFA-completion session state on every protected endpoint, generate OTPs with a cryptographically secure random source, never expose OTP values in client-visible responses, rate-limit and expire OTP attempts, and watch for MFA push-bombing in monitoring.

## Whitebox: source to sink

```python
# Vulnerable: no separate MFA-completion check on a protected route
@app.route("/dashboard")
def dashboard():
    if not session.get("authenticated"):
        return redirect("/login")
    return render_dashboard()          # MFA state never checked here

# Vulnerable: OTP returned in its own generation response
@app.route("/token")
def generate_otp():
    code = make_otp_for(current_user())
    send_via_sms(current_user(), code)
    return jsonify({"otp": code})      # leaks the value to the client directly

# Fixed: independent MFA state check + no OTP value in the response
@app.route("/dashboard")
def dashboard():
    if not session.get("authenticated") or not session.get("mfa_verified"):
        return redirect("/login")
    return render_dashboard()

@app.route("/token")
def generate_otp():
    code = make_otp_for(current_user())   # cryptographically random, bound to user+txn
    send_via_sms(current_user(), code)
    return jsonify({"status": "sent"})    # never echoes the value itself
```

## Practise this (labs, in order)

1. **TryHackMe**: the Multi-Factor Authentication room this page's lab notes are drawn from, covering OTP leakage, missing enforcement, and predictable OTPs in order: https://tryhackme.com/
2. **PortSwigger**: 2FA-related access-control and authentication labs: https://portswigger.net/web-security

## Chains

A credential-stuffing hit that lands a valid password for an account protected by MFA is only a dead end if MFA is actually enforced; any one of these three failure modes (leaked OTP, missing enforcement, predictable OTP) turns that same stolen password straight into full account takeover.

## Study real reports

**HackerOne Hacktivity**, search **"2FA bypass"**, **"MFA bypass"**, **"OTP"**: https://hackerone.com/hacktivity

## Interview questions

1. Why must "primary authenticated" and "MFA verified" be tracked as two separate server-side states?
2. Why is a correctly-generated OTP that leaks through an API response just as broken as a predictable one?
3. What's the difference between hiding a dashboard link and actually enforcing MFA on that route?

## WEB1 lab notes: three MFA implementation failures

| # | Scenario | Root cause | What breaks |
|---|---|---|---|
| 1 | OTP disclosure through an API response | OTP value returned in a client-accessible XHR response instead of staying server-side | Confidentiality of the verification value itself |
| 2 | Missing server-side MFA enforcement | Protected dashboard checks only "primary auth passed", never "MFA passed" | Access control on the protected resource |
| 3 | Predictable/static OTP | Verification accepts a fixed value regardless of what was actually generated/sent | Unpredictability of the second factor |

### Scenario 1: OTP leaked via an XHR response

Requesting an OTP triggers an XHR call to a `/token`-style endpoint, and if that endpoint's JSON response includes the OTP value itself (rather than just a "sent" acknowledgement), anyone who can inspect that response — via browser dev tools, a proxy, or a script — reads the OTP directly, bypassing the SMS/email/authenticator channel it was supposed to travel through entirely. The fix isn't exotic: the endpoint simply shouldn't return the value it's meant to deliver through a separate, out-of-band channel.

### Scenario 2: dashboard reachable without completing MFA

After primary login, navigating straight to the dashboard URL (skipping the OTP submission step) succeeds if the server only checks `session.authenticated` and never checks a separate `session.mfa_verified` flag on that route. This is a textbook authorization gap: the application correctly *asks* for a second factor but never actually *enforces* it on the resource MFA was supposed to protect — the two authentication states (primary vs. MFA-complete) must be tracked and checked independently, on every protected request, not inferred from the frontend's navigation flow.

### Scenario 3: a fixed OTP value is accepted

Submitting a specific OTP value (scripted with a persistent `requests.Session()` to preserve cookies across the login and verification steps) is accepted and redirects to the dashboard. Accepting one tested value doesn't by itself prove the server always issues that exact value to everyone — but it does prove the verification step can be driven entirely by an automated script with no real secret ever observed, which is the practical definition of an OTP that isn't doing its job: a secure OTP must be unpredictable, bound to the specific user and session, and rejected once already used or expired.

**Overall lesson:** all three failures live in server-side enforcement and value-handling, not in any flaw in the *idea* of MFA — a checklist worth running on any MFA implementation: does the OTP ever appear somewhere the client can read it outside its intended channel, does every protected endpoint independently check a real MFA-completion flag, and is the OTP value itself actually unpredictable and single-use?

## Revision questions

- Why must primary authentication and MFA completion be tracked as two distinct server-side states, not one?
- Why is a correctly-generated but client-exposed OTP just as broken as a predictable one?
- What is MFA fatigue / push-bombing, and why does it target the human rather than the cryptography?
