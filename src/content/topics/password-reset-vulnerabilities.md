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
    "broken-access-control"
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
      "title": "PortSwigger: Password reset poisoning",
      "url": "https://portswigger.net/web-security/authentication/other-mechanisms/lab-password-reset-poisoning-via-middleware",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Forgot Password Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-640: Weak Password Recovery Mechanism",
      "url": "https://cwe.mitre.org/data/definitions/640.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

"Forgot password" is a second front door. If the main door needs a password but the second door only needs an email link, then the **strength of the whole account equals the strength of that link**. Attackers look for resets that can be guessed, reused, redirected or hijacked.

## Definition

Password reset vulnerabilities are flaws in the recovery flow (token generation, delivery, validation, expiry, or the reset form) that allow an attacker to reset or learn another person's password and take over the account.

## Why it matters

Reset flaws are among the most common routes to account takeover, and they bypass otherwise strong login protection, even multi-factor authentication when the reset skips it.

## Core concepts

- **Reset token**: a secret in the emailed link that proves control of the mailbox.
- **Predictable tokens**: based on time, user ID or a counter, so they can be guessed.
- **Token not bound to the user**: the token works for any account.
- **Long-lived or reusable tokens**.
- **Host header poisoning**: the application builds the reset link from the `Host` header, which the attacker controls.
- **User enumeration**: different messages for "email found" and "not found".
- **Security questions**: guessable answers.
- **Weak rate limits** on code or token guessing.

## How it works

```http
POST /forgot-password HTTP/1.1
Host: shop.example.test
Content-Type: application/x-www-form-urlencoded

email=victim%40example.test
```

The server emails: `https://shop.example.test/reset?token=abc123...` The victim opens the link and chooses a new password.

## Worked example: Host header poisoning

1. The application creates the link with the incoming `Host` value:

```python
link = "https://" + request.headers["Host"] + "/reset?token=" + token   # trusts the header
```

2. In a lab, the tester sends the reset request for **their own test account** with a changed Host:

```http
POST /forgot-password HTTP/1.1
Host: attacker.test
```

3. The email arrives with `https://attacker.test/reset?token=...`. For a real victim, clicking the link (or a mail scanner fetching it) sends the token to the attacker's server. The attacker then uses the real site's reset page with the stolen token.

Fix: use a fixed, configured base URL:

```python
link = settings.BASE_URL + "/reset?token=" + token
```

## Attack scenarios

- Guessing or brute forcing short numeric codes.
- Host header poisoning to leak the token.
- Token reuse after the password is already changed.
- Changing the `user` or `email` field in the final reset request, so the token for one account resets another.
- Reset that does not invalidate existing sessions.
- Different error messages that reveal which emails have accounts.

## Common mistakes

- Using `random()` or timestamps for tokens.
- Building links from request headers.
- Not expiring tokens or not making them single use.
- Sending the new password by email.

## Defences

- Generate tokens with a cryptographically secure random source (at least 128 bits), store only a hash, bind them to the account, expire within minutes, and use once.
- Build links from a fixed configuration value.
- Return the same message whether or not the account exists.
- Rate limit requests and guesses, and require re-authentication or MFA for sensitive changes.
- Invalidate sessions after a reset and notify the user.

## Practical exercises

1. Write the reset flow for a small app with a secure token and expiry.
2. Test your own staging app by changing the `Host` header on the reset request.
3. List three differences in responses that could reveal whether an email is registered.

## Revision questions

1. Why is the reset flow as important as the login?
2. How does Host header poisoning steal a token?
3. What makes a token secure?
4. Why should the same message be shown for known and unknown emails?
5. What should happen to existing sessions after a reset?
