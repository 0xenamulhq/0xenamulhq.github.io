---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Identity on the web",
  "title": "Authentication",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 147,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b16-identity-and-access-management"
  ],
  "related": [
    "authorization",
    "sessions",
    "cookies",
    "authentication-vulnerabilities",
    "jwt",
    "hash-functions",
    "mfa-vulnerabilities",
    "password-reset-vulnerabilities",
    "oauth-2-0"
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
      "title": "OWASP Authentication Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy: Authentication",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "NIST SP 800-63B: Digital Identity Guidelines (Authentication)",
      "url": "https://pages.nist.gov/800-63-3/sp800-63b.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Password Storage Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-287: Improper Authentication",
      "url": "https://cwe.mitre.org/data/definitions/287.html",
      "kind": "standard"
    },
    {
      "title": "Hack The Box Academy (Login/Authentication modules)",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Authentication answers one question: **are you who you say you are?** It is the doorman checking your ID. It is not about what you may do once inside (that is authorization). A system can have perfect authentication and still let any logged-in user read everyone's data, so keep the two ideas apart.

## Definition

Authentication (CWE-287 covers its failures) is the process of proving that a user, device or service is who it claims to be. A claim ("I am maria") is paired with evidence called a **factor**: something you know, something you have, or something you are.

## Why it matters

- It is the front door of every application. If it is weak, an attacker becomes a legitimate user, and every other control then works *for* them.
- Credential attacks (stuffing, spraying, phishing) are among the most common real-world intrusions, so authentication is where a lot of defensive value lives.
- Testing it well means understanding hashing, sessions, tokens, MFA and recovery flows together, which makes it a backbone topic for the whole web domain.

## Mental model

> **Authentication is a set of *paths to a logged-in state*. The account is only as secure as the weakest path into it.**

List every path and test them all:

1. **Primary login** (password, passkey).
2. **Second factor** (if any) — and whether it can be skipped.
3. **Password reset / account recovery** — often the weakest path.
4. **"Remember me" / persistent login**.
5. **Social / SSO login** (OAuth, OpenID Connect).
6. **Any API or legacy endpoint** that also authenticates.

Attackers do not attack the strong front door; they find the side door (a weak reset flow, an MFA step that can be bypassed, an endpoint that skips a check). Enumerating paths is the expert habit.

## Core concepts

- **Three factor types**: know (password, PIN), have (phone, security key), are (biometric). **MFA** combines two *different* types.
- **Credential storage**: never store passwords; store a slow, salted hash (Argon2, scrypt or bcrypt). A fast hash like plain SHA-256 is the wrong tool for passwords.
- **Session establishment**: after login the server issues a session token (usually a cookie); session security is a separate topic but part of the same journey.
- **Username enumeration**: when the app reveals which accounts exist (via messages, timing or status), making guessing far easier.
- **Rate limiting and lockout**: blunt brute force and stuffing, without creating a denial-of-service lever.
- **Recovery**: reset links and codes are authentication; they must be as strong as the password.

## How it works

A password login, conceptually:

```http
POST /login HTTP/1.1
Content-Type: application/json

{"username":"maria","password":"<secret>"}
```

Server side: look up the user, hash the submitted password with the stored salt and cost, compare in constant time, and on success issue a fresh session. On failure, return **one generic message** ("invalid username or password") so the response does not reveal which part was wrong. The security of this flow depends less on the happy path and more on everything around it: how failures are worded and timed, whether attempts are limited, how resets work, and whether a second factor can be skipped.

## Deep dive

### Why slow, salted hashing is non-negotiable
If a database leaks, the attacker's next move is to crack the hashes offline. A fast hash lets them test enormous numbers of guesses per second, and identical passwords produce identical hashes, so one cracked hash reveals many accounts. A **salt** (unique per user) defeats precomputed tables and makes identical passwords hash differently. A **slow** algorithm (Argon2/scrypt/bcrypt, with a tuned cost) makes each guess expensive. Together they turn a catastrophic leak into a merely bad one. This is why the choice of hash is a security decision, not a performance footnote.

### Username enumeration quietly breaks everything
If an attacker can learn which usernames or emails are valid, every other attack gets cheaper: targeted phishing, password spraying against known-valid accounts, and credential stuffing with higher hit rates. Enumeration leaks through different error messages, different response times, or different behaviour on registration and reset forms. Closing it means making valid and invalid accounts indistinguishable across *all* of those channels — a subtlety beginners miss because they only check the login error text.

### The reset flow is usually the weakest path
Teams harden the login and forget that "forgot password" is a parallel way in. Common failures: predictable or long-lived reset tokens, tokens delivered over insecure channels, flows that log you in without proving control of the account, or host-header manipulation that sends the reset link to an attacker's domain. An expert tests the reset flow as carefully as the login, often more.

### MFA is only as good as its enforcement
Multi-factor authentication fails not usually in the cryptography but in the *flow*: a second-factor step that can be skipped by navigating straight to the post-login page, a factor that can be brute-forced because it is not rate-limited, or a "trust this device" feature that is weak. The lesson: MFA is a property of the whole authentication state machine, not a single checkbox.

### Design for the attacker's economics
Good authentication raises the attacker's cost: breached-password checks stop reuse of known-leaked passwords; rate limiting and spraying detection raise the cost of guessing; MFA raises the cost of a stolen password. You are not trying to make attacks impossible; you are trying to make them uneconomic, which is how NIST's modern guidance frames it (long passwords, breach checks, no forced periodic rotation or silly complexity rules).

## Worked example

On PortSwigger's authentication labs, practise path-thinking:

1. Enumerate the paths this app offers (login, reset, "remember me", any second factor).
2. For username enumeration, compare responses for a known-valid vs clearly-invalid username — message, status and timing — and decide whether they differ.
3. For the reset flow, inspect the token: where it comes from, how long it lives, whether the host it points to can be influenced.
4. For MFA labs, try reaching a post-login page without completing the second step. Note that the bug is in the *flow*, not the code of the factor.

## Attack scenarios

- Credential stuffing and password spraying against accounts, especially when enumeration confirms valid usernames.
- Account takeover via a weak reset flow (predictable token, host-header redirect, flow that skips proof of ownership).
- MFA bypass by skipping the second step or brute-forcing an unthrottled code.
- Offline cracking of leaked password hashes when storage is weak.

## Whitebox: source to sink

Weak storage (fast, unsalted):

```python
# SINK: fast hash, no per-user salt
stored = sha256(password.encode()).hexdigest()   # wrong tool for passwords
```

Correct storage (slow, salted, via a vetted library):

```python
from argon2 import PasswordHasher
ph = PasswordHasher()
stored = ph.hash(password)        # salt + cost handled by the library
# verify:
ph.verify(stored, submitted)      # raises on mismatch; constant-time
```

In review, check: is the hash slow and salted? Are login errors generic and constant-time? Are attempts rate-limited? Is the reset token random, short-lived and single-use? Can the MFA step be bypassed by direct navigation?

## Detection and evidence

- Spikes in failed logins per account and per source, and logins from unusual locations, are the key defensive signals (feed them to the SIEM).
- Many password-reset requests, or resets followed immediately by sensitive changes, indicate takeover attempts.
- For a report, demonstrate enumeration or a reset weakness with your own test accounts; never attack real users' accounts.

## Common mistakes

- **Testers**: testing only the login form and ignoring reset, MFA and legacy endpoints.
- **Developers**: fast/unsalted hashing; different messages or timing for valid vs invalid users; no rate limiting; reset tokens that are predictable, long-lived or reusable; MFA that can be skipped.

## Defences

1. **Slow, salted hashing** (Argon2id/scrypt/bcrypt) via a vetted library.
2. **Generic, constant-time failures** to prevent enumeration, applied to login, registration and reset.
3. **Rate limiting, spraying detection and sensible lockout** that cannot be abused for denial of service.
4. **MFA** (prefer phishing-resistant factors like passkeys) enforced in the flow, not just offered.
5. **Hardened recovery**: random, short-lived, single-use tokens; prove account control; fix the host used in links.
6. **Modern password policy**: allow long passphrases, check against breach lists, drop forced rotation and arbitrary complexity (per NIST SP 800-63B).

## How an expert learns and practises this

1. **Understand** the "paths into a logged-in state" model and the salted-slow-hash reasoning well enough to teach them.
2. **Enumerate paths** as a reflex on every app you test.
3. **Reproduce by hand** the PortSwigger authentication labs (enumeration, brute force protections, reset flaws, MFA bypass).
4. **Build and break your own** login: start with SHA-256 storage and a specific error message, exploit both, then fix with Argon2 and generic errors.
5. **Study your own project** (SecureVault already uses strong auth): audit each path and the storage.
6. **Read NIST SP 800-63B** once; it reshapes how you think about password rules.
7. **Explain** it as a five-part note.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: Authentication** — labs across login, reset and MFA. Start here.
- **OWASP Authentication Cheat Sheet** and **Password Storage Cheat Sheet** — the defender's references.
- **NIST SP 800-63B** — the modern standard for authentication policy.
- **CWE-287** — definition and related weaknesses.
- **Hack The Box Academy / TryHackMe** login-attack modules for guided practice.

## Real-world cases

Large-scale account-takeover waves driven by credential stuffing (reusing passwords leaked from other breaches) are regularly reported across consumer platforms; the defensive answer in those write-ups is consistently MFA, breached-password checks and stuffing detection. Weak password storage turning a database leak into mass account compromise is another recurring pattern. Study breach post-mortems to see which specific control would have broken each chain.

## Practical exercises

1. In a lab app, make login errors generic and constant-time, and verify enumeration no longer works via message or timing.
2. Solve PortSwigger reset-flow and MFA-bypass labs, naming the flawed path each time.
3. Audit SecureVault's authentication paths and write the control each one relies on.

## Interview questions

1. Difference between authentication and authorization, with an example of each failing.
2. Why salt *and* slow-hash passwords? What does each defend against?
3. What is username enumeration and through which channels can it leak?
4. Why is the password-reset flow often the weakest path, and what hardens it?
5. How does MFA fail in practice even when the cryptography is fine?

## Practise this (labs, in order)

1. **PortSwigger — all authentication labs**: login flaws, brute-force protections, reset flows, MFA bypass. https://portswigger.net/web-security/authentication
2. **PortSwigger — OAuth and JWT labs** next, since real auth bugs often live there: https://portswigger.net/web-security/oauth
3. **HackTricks — authentication / reset / OAuth** notes: https://book.hacktricks.wiki/

## Chains

- **Username enumeration → password spraying → ATO**.
- **Weak reset token / host-header injection → reset link to attacker → ATO**.
- **MFA step skippable → bypass → full access**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"password reset"**, **"account takeover"**, **"MFA bypass"**: https://hackerone.com/hacktivity
- Note which *path* (not the login) was the weak one in each.

## Revision questions

1. Name the three factor types with an example of each.
2. Why is SHA-256 the wrong choice for password storage?
3. What does a per-user salt defend against that a slow hash does not?
4. Name three channels through which username enumeration can leak.
5. Why is authentication best thought of as multiple paths rather than one login form?
