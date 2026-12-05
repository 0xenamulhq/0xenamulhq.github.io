---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Sessions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 138,
  "prerequisites": [
    "cookies"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cookies",
    "authentication",
    "session-management-vulnerabilities",
    "jwt",
    "session-storage"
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
      "title": "PortSwigger Web Security Academy: Authentication and session labs",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Session Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    }
  ],
  "depth": "standard"
}
---
## In plain words

HTTP forgets you between requests. A session is the trick that makes a website remember you: after you log in, the server hands your browser a token, and your browser shows it on every request.

## Definition

A session is server-recognised state tied to a client by an identifier (a session ID or signed token), usually carried in a cookie, that links a series of HTTP requests to one authenticated user.

## Why it matters

The session token *is* your login after authentication. Steal, predict, fixate or fail to expire it and an attacker is you, without the password or the MFA. It is the usual finish line for XSS, CSRF and many chains.

## Core concepts

- **Session ID**: random identifier the server maps to user state.
- **Cookie flags**: `HttpOnly`, `Secure`, `SameSite`, scope and expiry control exposure.
- **Fixation**: the attacker sets the victim's session ID before login.
- **Expiry and invalidation**: idle and absolute timeouts, logout that really kills the server-side session.
- **Rotation**: issue a new ID on login and privilege change.
- **Server-side vs token sessions**: see [JWT](../topics/jwt/).

## How it works

1. User logs in; server creates a session record and a high-entropy ID.
2. The ID is sent in `Set-Cookie` with protective flags.
3. Browser returns it on each request; server looks up the record and authorises.
4. Logout or timeout destroys the record server-side.

## Worked example

Test: log in, note the session cookie, log out, then replay the old cookie with `curl -H 'Cookie: sid=...'`. If the old cookie still works, logout only cleared the browser: a finding. Also compare the cookie before and after login; if it does not change, fixation is possible.

## Attack scenarios

XSS reads a cookie missing `HttpOnly`; a network position reads one missing `Secure`; a weak ID generator allows guessing; fixation or a non-expiring session extends an attacker's access after the user thinks they are signed out.

## Where to learn (free resources)

PortSwigger authentication labs, OWASP Session Management Cheat Sheet, and disclosed reports about session handling.

## Defences

Long random IDs from a CSPRNG, `HttpOnly; Secure; SameSite`, rotate on login, real server-side logout, idle and absolute timeouts, bind sensitive actions to re-authentication, and invalidate on password change.

## Revision questions

- What flags protect a session cookie?
- What is session fixation and what stops it?
- Why must logout be server-side?
