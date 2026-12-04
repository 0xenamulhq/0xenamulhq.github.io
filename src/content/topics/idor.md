---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "IDOR",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 166,
  "prerequisites": [
    "authorization"
  ],
  "subtopics": [
    {
      "id": "predictable-identifiers",
      "title": "Predictable identifiers"
    },
    {
      "id": "horizontal-access",
      "title": "Horizontal access"
    },
    {
      "id": "vertical-access",
      "title": "Vertical access"
    }
  ],
  "alsoIn": [],
  "related": [
    "broken-access-control",
    "bola",
    "object-level-authorization",
    "authorization",
    "business-logic-vulnerabilities"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl",
    "ffuf"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist",
    "api-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Insecure direct object references (IDOR)",
      "url": "https://portswigger.net/web-security/access-control/idor",
      "kind": "tutorial"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "HackTricks: IDOR",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep",
  "labs": [
    "portswigger-access-control-and-idor"
  ]
}
---
## In plain words

IDOR is the most common and most lucrative "beginner" bug, and it stays useful at every level. It is simply this: the app names a thing with an identifier you can see and change — `/account?id=123` — and when you change the number to someone else's, it hands you their data because it never checked the object was yours. It is one specific, very common face of broken access control.

Analogy: a coat-check where tickets are numbered 1, 2, 3… and the attendant fetches whatever coat matches the number on the ticket you hand over, without checking it is *your* ticket. Hand over number 124 and you walk out with a stranger's coat.

## Definition

IDOR (Insecure Direct Object Reference, CWE-639) is a form of broken access control where an application exposes a reference to an internal object (an ID, filename, key) and uses it to fetch or act on that object without verifying the requesting user is authorised for it. It is the horizontal access-control failure; see the broader Broken access control and Object-level authorization pages.

## Why it matters

- It is consistently among the **top-paid and most-found** bug classes in bounty programs, because it is everywhere and scanners miss it.
- It can expose or modify **every** user's data when IDs are iterable.
- It is the fastest way to build the core tester reflex: change the identifier, test as another user.

## Mental model

> **Any identifier the client sends that names an object is a question the server must answer: "is this object this user's?" IDOR is every place that question is not asked. Your job is to find identifiers and swap them.**

Three moves:

1. **Find identifiers** anywhere the client controls them: path, query, body, headers, cookies, JSON fields, filenames, GraphQL args.
2. **Swap them** for another user's value (ideally with a second test account) across every method.
3. **Confirm the check is missing** — you receive/modify the other object.

## Core concepts

- **Direct object reference**: a client-controlled value that maps to a server object.
- **Horizontal vs vertical**: IDOR is horizontal (another user's data at the same level); vertical is privilege escalation (see Broken access control).
- **Guessable vs leaked IDs**: sequential integers are trivial to iterate; UUIDs raise the cost of *finding* an ID but do not make it yours (IDs leak in responses, emails, links).
- **Read vs write IDOR**: reading others' data vs modifying/deleting it; both matter, write is usually higher severity.
- **Scoped queries**: the fix — fetch the object through the user (`WHERE id=? AND owner=?`) so an unauthorised object is never loaded.

## How it works

The request carries an identifier; the server uses it to fetch or modify an object, checking only that the user is logged in, not that the object belongs to them. Change the identifier to another user's and the server complies. In a lab you prove it by creating two accounts, taking an action as user A that references A's object, then replaying it with B's session (or swapping the ID) and seeing A's object returned or changed. Burp's Autorize extension automates the "replay as another user" step across the whole site.

## Deep dive

### IDOR is BOLA with a web face
On APIs the same bug is called BOLA (Broken Object Level Authorization) and tops the OWASP API Top 10. IDOR and BOLA are the same missing ownership check; the name differs by context (classic web params vs API objects). Learn one and you have the other; the API page covers the API-specific angles.

### UUIDs are a cost, not a control
Teams replace integers with random UUIDs and feel safe. But IDs leak constantly — in other API responses, shared links, referrer headers, emails, logs. Unpredictability raises the effort to *discover* an ID; it never makes the object *yours*. The ownership check is still mandatory. Treat "it uses UUIDs" as "harder to enumerate", not "fixed".

### The identifier is not always a visible number
Experienced testers find IDOR in less obvious places: a filename in a download link, a base64 or hashed ID (decode and tamper), a value in a cookie or custom header, a nested JSON field, a GraphQL argument, or a "second-order" reference stored earlier and used later. Widening where you look for identifiers is what separates a beginner's IDOR hunt from a thorough one.

### Showing scale, responsibly
Impact jumps when IDs are iterable: one missing check becomes "read every user". In a report you demonstrate the pattern with your own/test accounts and a *small* sample, and describe the scale, rather than actually dumping real users' data. Programs want the proof, not the breach.

## Worked example

On PortSwigger's IDOR/access-control labs:

1. Create/observe two accounts. Record every request that carries an identifier.
2. Swap A's identifier for B's (and try adjacent/sequential values) across GET/PUT/PATCH/DELETE.
3. Use Autorize to replay all traffic as the other user automatically and flag anything that still works.
4. For each hit, write the identifier, the location, and read-vs-write impact.

## Attack scenarios

- Reading other users' records (profiles, orders, messages, documents).
- Modifying or deleting others' objects (write IDOR).
- Enumerating sequential IDs to harvest an entire dataset.
- Accessing files or exports by guessing/altering a filename or key.

## Whitebox: source to sink

Vulnerable (uses the client ID without an ownership check):

```python
@app.get("/api/messages/<int:mid>")
@login_required
def get_message(mid):
    return Message.get(mid).to_json()   # any message, for any logged-in user
```

Safer (scoped query ties the object to the user):

```python
@app.get("/api/messages/<int:mid>")
@login_required
def get_message(mid):
    msg = Message.query.filter_by(id=mid, owner_id=current_user.id).first()
    if not msg:
        abort(404)                       # do not confirm existence
    return msg.to_json()
```

In review, find every handler that loads/acts on an object by a client-supplied identifier and confirm an ownership/authorisation check (ideally a scoped query).

## Common mistakes

- **Testers**: only looking for integer IDs in the URL; testing with one account; missing encoded/nested/second-order identifiers.
- **Developers**: checking login but not ownership; trusting UUID unpredictability; adding the check per-endpoint so new routes forget it.

## Defences

1. **Check object ownership on every request**, ideally via a scoped query that cannot load an unauthorised object.
2. **Centralise authorization** so new endpoints inherit the check.
3. **Do not rely on unguessable IDs** as the control.
4. **Automated tests**: "user B requests user A's object → refused."
5. Log/alert on repeated authorization failures and sequential-ID access.

## Practise this (labs, in order)

1. **PortSwigger — access control & IDOR labs**, then re-run with the **Autorize** extension: https://portswigger.net/web-security/access-control/idor
2. Read the **Broken access control** and **Object-level authorization** deep-dives here for the full framework.
3. **HackTricks — IDOR** for places identifiers hide: https://book.hacktricks.wiki/

## Chains

- **IDOR → mass enumeration → full dataset exposure**.
- **IDOR on a reset/token object → account takeover**.
- **IDOR write → modify another user's settings → escalation**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **IDOR** — among the most frequently disclosed; note where the identifier hid and how scale was shown responsibly: https://hackerone.com/hacktivity

## Interview questions

1. What is IDOR, and how does it relate to broken access control and BOLA?
2. Why don't UUIDs fix IDOR?
3. Where, besides a URL integer, can object identifiers appear?
4. How do you test for IDOR efficiently across a whole app?
5. What is the correct code-level fix?

## Revision questions

1. What does the attacker change in an IDOR?
2. Horizontal or vertical access-control failure?
3. What is the API name for the same bug?
4. Why is a scoped query the robust fix?
5. How do you demonstrate scale without breaching real data?
