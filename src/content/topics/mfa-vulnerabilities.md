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
    "session-management-vulnerabilities"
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
      "title": "PortSwigger: Vulnerabilities in multi-factor authentication",
      "url": "https://portswigger.net/web-security/authentication/multi-factor",
      "kind": "tutorial"
    },
    {
      "title": "OWASP MFA Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "NIST SP 800-63B Digital Identity Guidelines",
      "url": "https://pages.nist.gov/800-63-3/sp800-63b.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Multi-factor authentication (MFA) adds a second proof, like a code from your phone, so a stolen password is not enough. But MFA is only as strong as **how it is wired in**. If the code check can be skipped, guessed or tricked, the second lock is painted on the wall.

## Definition

MFA vulnerabilities are weaknesses in the implementation or surrounding flows of multi-factor authentication that allow an attacker to bypass, brute force or otherwise defeat the second factor.

## Why it matters

Organisations rely on MFA to stop account takeover. A bypass defeats that trust completely, and attackers actively look for it.

## Core concepts

- **Factors**: something you know, have, or are.
- **OTP**: a one-time code (SMS, authenticator app).
- **Step-up flow**: login in two requests (password, then code).
- **Partial authentication state**: the user is "half logged in" between the two steps.
- **Backup codes and recovery**: alternative paths that may skip MFA.
- **Phishing resistance**: passkeys and hardware keys resist real-time phishing; SMS and app codes do not.

## How it works

```text
1. POST /login        {user, password}     -> 302 to /login2   (session marks "password ok")
2. POST /login2       {code: 483920}       -> 302 to /account  (session marks "mfa ok")
```

## Worked example: three classic bugs

1. **Skipping the second step.** After step 1, request `/account` directly. If it loads, the server only checked the password.
2. **Broken ownership of the code.** In step 2 the request has `Cookie: verify=alice`. A tester changes it to another **test** account name. If the server verifies the code for whoever the cookie says, the attacker can target any user.
3. **No limit on guesses.** A 6-digit code has a million values. Without lockout, an automated test in a lab can cycle through them, so check how many wrong tries are allowed.

Report each with the exact requests. Only test accounts you own.

## Attack scenarios

- Direct navigation to a post-login page.
- Changing the user identifier in the second step.
- Brute forcing short codes without lockout or rate limit.
- Race conditions that let one code be used several times.
- Falling back to a weaker method (SMS) or an insecure recovery option.
- Phishing real-time codes through a proxy page.

## Common mistakes

- Marking the session fully authenticated after the password.
- Not binding the code to the user and the session.
- Allowing unlimited attempts or long-lived codes.
- Recovery flows that skip MFA.

## Defences

- Keep the session in a "pending" state until MFA completes; check it on every protected route.
- Bind the code to the session and user, make it single use and short lived.
- Rate limit and lock after a small number of wrong codes.
- Protect recovery with equivalent strength; notify users on changes.
- Offer phishing-resistant methods such as passkeys.

## Practical exercises

1. Do the PortSwigger lab "2FA simple bypass".
2. Draw the two-step login as a state diagram and mark where each check happens.

## Revision questions

1. What is a partial authentication state?
2. How can an attacker skip the MFA step?
3. Why does a 6-digit code need rate limiting?
4. How can recovery undo MFA?
5. Which factor types resist phishing?
