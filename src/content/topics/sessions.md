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
  "depth": "deep"
}
---
## In plain words

HTTP forgets you between requests. A session is the trick that makes a website remember you: after you log in, the server hands your browser a token, and your browser shows it on every request.

## Definition

A session is server-recognised state tied to a client by an identifier (a session ID or signed token), usually carried in a cookie, that links a series of HTTP requests to one authenticated user.

## Why it matters

The session token *is* your login after authentication. Steal, predict, fixate or fail to expire it and an attacker is you, without the password or the MFA. It is the usual finish line for XSS, CSRF and many chains.

## Mental model

A session is a promissory note: the server can't remember you between requests, so it hands you a token that says 'the bearer of this is logged in,' and trusts whoever presents it next.

## Deep dive

The whole model rests on one assumption: possession of the token equals being that user. Everything that goes wrong with sessions is a way that assumption breaks — the token is guessable (weak entropy), the token is handed to the wrong person before they've even logged in (fixation), the token is stolen after a valid login (hijacking via XSS or plaintext transport), or the token keeps working after the server should have revoked it (no server-side logout, no timeout). None of these are cryptographic weaknesses; they're all lifecycle and plumbing mistakes, which is exactly why they're so common and so testable with nothing more than a browser and curl.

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

## Whitebox: source to sink

```python
# Vulnerable: reuses whatever session existed before login (fixation),
# and never tells the browser to protect the cookie
@app.route('/login', methods=['POST'])
def login():
    if check_credentials(request.form):
        session['user_id'] = user.id          # same session id as before login
        return redirect('/dashboard')

# Fixed: issue a brand-new, unguessable id at the moment of login
@app.route('/login', methods=['POST'])
def login():
    if check_credentials(request.form):
        session.regenerate_id()               # new sid — defeats fixation
        session['user_id'] = user.id
        resp = make_response(redirect('/dashboard'))
        resp.set_cookie('sid', session.id, httponly=True, secure=True, samesite='Lax')
        return resp
```

## Practise this (labs, in order)

1. **PortSwigger — authentication labs** (session handling specifically): https://portswigger.net/web-security/authentication
2. **OWASP Session Management Cheat Sheet** for the full control checklist: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html

## Chains

XSS steals a session cookie missing `HttpOnly` → attacker replays it → full account takeover. Or: session fixation → victim logs in on the attacker's pre-set token → attacker already holds a valid, authenticated session without ever seeing a password.

## Study real reports

**HackerOne Hacktivity**, search **"session fixation"**, **"session hijacking"**: https://hackerone.com/hacktivity

## Interview questions

1. What does a session token actually prove, and what doesn't it prove?
2. Walk through testing for session fixation with two requests.
3. Why is client-side-only logout a finding worth reporting?
4. What's the difference between idle timeout and absolute timeout?

## Revision questions

- What flags protect a session cookie?
- What is session fixation and what stops it?
- Why must logout be server-side?
