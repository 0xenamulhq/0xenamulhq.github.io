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
      "title": "OWASP Authentication Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Authentication",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "NIST SP 800-63B: Digital Identity Guidelines, Authentication",
      "url": "https://pages.nist.gov/800-63-3/sp800-63b.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Authentication answers one question: **"Who are you?"** It is the doorman checking your ID. It is not about what you are allowed to do inside (that is authorization). A system can have perfect authentication and still let any logged-in user read everyone else's data, so keep the two ideas apart.

## Definition

Authentication is the process of proving that a user, device or service is who it claims to be. A claim ("I am maria") is paired with evidence called a **factor**.

## Why it matters

Authentication is the front door of every application. If it is weak, an attacker becomes a legitimate user, and every other control then works for them. Stolen or guessed credentials are one of the most common ways accounts are taken over.

## Core concepts

- **Three kinds of factor**: something you **know** (password, PIN), something you **have** (phone, hardware key), something you **are** (fingerprint). **Multi-factor authentication (MFA)** combines two or more different kinds.
- **Credential storage**: a server should never store passwords. It stores a slow, salted hash (bcrypt, scrypt or Argon2). A fast hash such as plain SHA-256 is the wrong tool for passwords.
- **Session**: after login, the server gives the browser a token (usually in a cookie) so the user does not log in on every request.
- **Password reset and recovery** are also authentication paths. They are as strong as the weakest one.
- **Single sign-on (SSO)**: another service vouches for the user (OAuth 2.0, OpenID Connect, SAML).

## How it works

A typical password login:

```http
POST /login HTTP/1.1
Host: shop.example.test
Content-Type: application/json

{"username":"maria","password":"correct horse battery"}
```

On the server:

1. Look up the user `maria` and read the stored salt and hash.
2. Hash the submitted password with the same salt and cost.
3. Compare the two hashes in constant time.
4. If they match, create a new session and send it back:

```http
HTTP/1.1 200 OK
Set-Cookie: session=9b1c...; HttpOnly; Secure; SameSite=Lax
```

If anything fails, return one **generic** message such as "Wrong username or password", so the response does not reveal which part was wrong.

## Worked example: why a salted slow hash

Suppose a database leaks. Compare two ways of storing the password `Summer2024!`:

- **Plain or fast hash** (`sha256("Summer2024!")`): an attacker with a graphics card can test billions of guesses per second, and identical passwords produce identical hashes, so a precomputed table cracks many accounts at once.
- **Argon2 or bcrypt with a unique salt**: every guess costs real time and memory, and two users with the same password still have different hashes. The attacker must attack each account separately and slowly.

The login still works the same way for the user. Only the storage differs.

## Attack scenarios

- **Credential stuffing**: trying leaked username and password pairs from other sites.
- **Brute force and password spraying**: many guesses, or one common password across many accounts.
- **Username enumeration** through different messages, codes or response times.
- **Weak recovery**: a reset question or email link that is easier to attack than the password.
- **MFA bypass**: skipping the second step by going straight to a later page.

## Common mistakes

- Building custom cryptography or password storage instead of a proven library.
- Rejecting long passphrases or blocking paste, which pushes people to weak passwords.
- Allowing unlimited login attempts.
- Sending the password in a URL.

## Defences

- Use a slow salted hash (Argon2id, bcrypt or scrypt) and a well-tested library.
- Require MFA for sensitive accounts and offer passkeys where possible.
- Rate-limit and monitor failed logins per account and per address, and add lock-outs that cannot be abused for denial of service.
- Return identical messages and similar timing for unknown users and wrong passwords.
- Allow long passwords and check them against known breached passwords, as NIST guidance suggests, instead of forcing odd complexity rules.
- Create a fresh session ID on login and expire it on logout.

## Practical exercises

1. In a lab app you own, log in with a wrong password and then a non-existent user. Compare the message, status and response time.
2. Write down, for an app you use, every way to regain access to an account. Which is the weakest?
3. Explain in your own words why adding a salt does not slow down one guess, but does stop precomputed tables.

## Revision questions

1. What is the difference between authentication and authorization?
2. Name the three factor types and give one example of each.
3. Why should passwords be stored with bcrypt or Argon2 rather than SHA-256?
4. What is credential stuffing and why does a unique password per site stop it?
5. Why must a login error message be the same for an unknown user and a wrong password?
