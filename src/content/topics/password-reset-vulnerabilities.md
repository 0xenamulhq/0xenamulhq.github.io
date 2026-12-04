---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Password reset vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 175,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authentication-vulnerabilities",
    "http-headers",
    "race-conditions",
    "broken-access-control",
    "authentication",
    "host-header-attacks",
    "mfa-vulnerabilities",
    "rate-limiting",
    "sessions"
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
      "title": "PortSwigger Web Security Academy: Authentication (resetting passwords)",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Forgot Password Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-640: Weak Password Recovery Mechanism for Forgotten Password",
      "url": "https://cwe.mitre.org/data/definitions/640.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: reset password / account takeover",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

"Forgot password" is a second front door to every account — and it is often weaker than the login itself. Password reset vulnerabilities are the ways that door can be forced: a reset link sent to the attacker, a token that is predictable or reusable, a flow that lets you reset *someone else's* password, or one that logs you in without really proving you own the account.

Analogy: a house with a strong front-door lock but a spare key under a mat that anyone can find, or a locksmith who cuts a new key for whoever asks without checking ID. The main lock stops mattering.

## Definition

Password reset vulnerabilities (CWE-640) are weaknesses in the forgotten-password / account-recovery flow that allow an attacker to take over an account, through predictable or leaking reset tokens, host-header poisoning of reset links, missing ownership checks, token reuse, or logic flaws that bypass proof of account control.

## Why it matters

- It is a direct, high-severity **account takeover** path and one of the most common ATO bugs in bounties.
- It ties together several topics (host header, tokens, rate limiting, MFA) into one high-value flow.
- Because it is "just a convenience feature," it is frequently under-secured, so testing it pays off.

## Mental model

> **A reset flow must prove the requester controls the account, then let *only* them set a new password, *once*. Attack the three promises: delivery (does the secret reach only the owner?), the token (is it unguessable, bound, single-use, expiring?), and the binding (is the account being reset tied to the proven owner, not a client value?).**

Questions:

1. **Delivery**: can I make the reset secret go to me (host-header poisoning, attacker-controlled email field, referrer leak)?
2. **Token**: is it random, tied to the account, single-use, and short-lived? Or guessable/reusable?
3. **Binding**: does the final "set new password" step trust a username/id I can change, letting me reset another account?

## Core concepts

- **Reset token**: a secret proving the bearer may reset; must be high-entropy, per-request, single-use, expiring, and tied to the account.
- **Host-header poisoning**: the reset link's domain is built from the request Host, so a spoofed Host sends the token to the attacker (see Host header attacks).
- **Ownership/binding**: the account being reset must be derived from the token, not from a client-supplied identifier.
- **Token leakage**: tokens in URLs can leak via `Referer`, logs, and history.
- **Rate limiting**: short codes (SMS/OTP resets) need brute-force protection.

## How it works

The user requests a reset; the server issues a token and delivers it (usually an emailed link). The user proves control by presenting the token, then sets a new password. Vulnerabilities appear at each promise: the link's domain is built from the Host header (poisoning → token to attacker); the token is predictable/sequential or not expired/single-use (guess or reuse); the final step trusts a `username`/`userId` parameter rather than the token (change it → reset someone else's account); or the token leaks via referrer. You test by walking the flow in Burp and probing each step; the host-header and binding checks are where the big bugs usually are.

## Deep dive

### Host-header poisoning is the headline ATO
If the reset email's link is `https://{Host}/reset?token=...`, an attacker triggers a reset for the victim and sets `Host` (or `X-Forwarded-Host`) to their own server. The victim gets a genuine email from the real site, but the link carries the token to the attacker — who then resets the password. The fix is to build the link from a trusted, configured base URL, never the request Host. This is the clearest cross-over with the Host header topic.

### Binding the final step to the token, not a parameter
A subtle, severe bug: the "set new password" request includes the token *and* a `username`/`userId`. If the server updates the password for the supplied username (trusting it) rather than for the account the token belongs to, an attacker with any valid token (even their own) can reset *another* user's password by swapping the identifier. The account must be derived **from the token alone**.

### Token quality and lifecycle
Tokens must be high-entropy (not sequential, timestamps, or weak hashes of known values), single-use (invalidated after reset), short-lived, and invalidated when a new reset is requested. Predictable tokens can be guessed; reusable or long-lived tokens widen the attacker's window. For code-based resets (SMS OTP), add rate limiting and lockout as for any OTP.

### Leakage and session handling
Tokens in URLs can leak through the `Referer` header to third-party resources on the reset page, and through logs/history. And after a reset, existing sessions should be invalidated so a previously-present attacker is kicked out. These details separate a thorough tester from a casual one.

## Worked example

On PortSwigger's reset-flow labs:

1. Walk the flow: request a reset, capture every request, and inspect the token (entropy, where it is used).
2. Host-header test: does the link domain follow the `Host`/`X-Forwarded-Host` you send?
3. Binding test: at the final step, change the username/id parameter and see whether you can reset another account.
4. Token test: is it single-use and expiring? Reuse it and reason about predictability.
Write which promise (delivery/token/binding) failed.

## Attack scenarios

- Host-header poisoning → token to attacker → account takeover.
- Changing the username/id at the final step → reset any account.
- Guessing predictable tokens, or reusing a valid token.
- Token leakage via referrer/logs.

## Whitebox: source to sink

Vulnerable (link from Host; final step trusts a username param):

```python
link = f"https://{request.headers['Host']}/reset?token={token}"   # host poisoning
# later:
reset_password(request.form["username"], request.form["newpw"])   # trusts client username
```

Safer (trusted base URL; derive the account from the token; single-use):

```python
link = f"{BASE_URL}/reset?token={token}"          # trusted config, not request Host
# later:
account = lookup_account_by_token(token)          # account comes FROM the token
if not account or token_expired(token): abort(400)
set_password(account, request.form["newpw"])
invalidate_token(token)                           # single-use
invalidate_other_sessions(account)
```

In review, confirm: links built from trusted config; high-entropy, single-use, expiring tokens tied to the account; the account derived from the token (not a client field); and session invalidation after reset.

## Common mistakes

- **Testers**: not testing host-header poisoning or the username-binding swap; not checking token reuse.
- **Developers**: building links from the request Host; trusting a client username at the final step; predictable/reusable/long-lived tokens; tokens in URLs leaking via referrer; not invalidating sessions after reset.

## Defences

1. **Build reset links from a trusted, configured base URL**; validate Host against an allowlist.
2. **High-entropy, single-use, short-lived tokens bound to the account**; derive the account from the token only.
3. **Rate-limit** code-based resets; detect brute force.
4. **Invalidate the token after use and other sessions after reset.**
5. Avoid leaking tokens (referrer policy; prefer not embedding secrets in third-party-loading pages).

## Practise this (labs, in order)

1. **PortSwigger — authentication / reset labs** (host-header poisoning, token and logic flaws): https://portswigger.net/web-security/authentication
2. **OWASP Forgot Password Cheat Sheet** for the full secure design: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
3. **HackTricks — reset password / ATO** for bypass ideas: https://book.hacktricks.wiki/

## Chains

- **Host header → reset-link poisoning → account takeover** (the headline chain; combine with Host header page).
- **Reset flow that skips MFA → ATO despite MFA** (combine with MFA page).
- **Username-binding swap → reset any account → mass takeover**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"password reset"**, **"account takeover"** — note which promise (delivery/token/binding) each exploited: https://hackerone.com/hacktivity

## Interview questions

1. Why is the reset flow often the weakest authentication path?
2. Explain host-header reset poisoning and its fix.
3. Why must the account be derived from the token, not a parameter?
4. List the properties a reset token must have.
5. Why invalidate other sessions after a reset?

## Revision questions

1. Name the three promises a reset flow must keep.
2. What builds a poisonable reset link, and what should it use instead?
3. What is the username-binding bug?
4. Give four required properties of a reset token.
5. What should happen to sessions after a successful reset?
