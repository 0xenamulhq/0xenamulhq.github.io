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
    "hash-functions",
    "jwt"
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
      "title": "PortSwigger Web Security Academy: Authentication",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Authentication Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
      "kind": "official"
    }
  ],
  "depth": "standard"
}
---
## In plain words

Authentication vulnerabilities as a whole are covered across several deep-dive pages here. Start with **[Authentication](../topics/authentication/)** for the overall model, then the specific pages it links: **[MFA vulnerabilities](../topics/mfa-vulnerabilities/)**, **[Password reset vulnerabilities](../topics/password-reset-vulnerabilities/)**, **[Session management vulnerabilities](../topics/session-management-vulnerabilities/)**, and **[JWT](../topics/jwt/)**. This page is a short map.

## Definition

Authentication vulnerabilities are weaknesses that let an attacker authenticate as another user or bypass the login process: username enumeration, weak brute-force protection, flawed password reset and MFA, weak credential storage, and session/token flaws. Each is detailed on the pages above (CWE-287).

## Why it matters

Authentication is the front door; break it and every other control works for the attacker. The individual deep-dive pages give the labs, chains and interview questions.

## Core concepts

Think in **paths into a logged-in state**: primary login, second factor, password reset, "remember me", and social/SSO login. The weakest path owns the account. The **[Authentication](../topics/authentication/)** page expands this model.

## How it works

Each path has its own failure modes — enumeration and brute force on login, poisoning and predictable tokens on reset, skippable second factors, weak hashing behind the scenes. Follow the linked pages for each.

## Attack scenarios

Credential stuffing/spraying, account takeover via reset or MFA bypass, and offline cracking of weakly stored hashes — covered with labs on the respective pages.

## Defences

Slow salted hashing, generic constant-time errors, rate limiting, enforced MFA, hardened recovery, strong session handling. Full guidance on the **[Authentication](../topics/authentication/)** page and its linked topics.

## Revision questions

1. Why think of authentication as multiple paths rather than one form?
2. Which path is often the weakest?
3. Which pages here cover the details?
