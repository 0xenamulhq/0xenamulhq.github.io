---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "BOLA",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 167,
  "prerequisites": [
    "idor",
    "rest-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "idor",
    "broken-access-control",
    "graphql-vulnerabilities",
    "authorization"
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
      "title": "OWASP API Security Top 10: Broken Object Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Insecure direct object references",
      "url": "https://portswigger.net/web-security/access-control/idor",
      "kind": "tutorial"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Imagine a hotel where room keys open the door of the room number printed on them, and the front desk never checks that you are the guest of that room. BOLA (Broken Object Level Authorization) is the API version: you ask for `/orders/1001`, then `/orders/1002`, and the API hands over other people's orders because it only checked that you were logged in.

## Definition

BOLA is the API security name for IDOR: an API endpoint accepts an object identifier from the client and returns or changes that object without verifying that the caller is allowed to access it. It is number one in the OWASP API Security Top 10.

## Why it matters

APIs expose many object IDs in paths, queries and bodies. A single missing check can leak every user's data, and the attack needs only a changed number.

## Core concepts

- **Object ID**: user ID, order number, UUID, file name.
- **Authentication vs object authorisation**: "who are you?" is not "is this yours?".
- **Horizontal access**: another user's data at the same level.
- **UUIDs are not authorisation**: unpredictable IDs make guessing harder but leak through other endpoints.
- **Where IDs hide**: paths, JSON bodies, headers, GraphQL arguments, batch requests.

## How it works

```http
GET /api/v1/invoices/8812 HTTP/1.1
Authorization: Bearer <token for alice>
```

```http
HTTP/1.1 200 OK
{"id":8812,"owner":"bob","total":420.00,"address":"..."}
```

Alice's token is valid, but the invoice belongs to Bob and the server never compared the owner.

## Worked example: two-account test

1. Create two **test** accounts, A and B. Create an object as B (an invoice).
2. Log in as A. Replay B's request but with A's token.
3. If A receives B's object, report BOLA. Repeat for `PUT`, `PATCH` and `DELETE`.
4. Check other places the ID appears (nested paths, query parameters, batch endpoints).

Fix:

```python
invoice = Invoice.query.filter_by(id=invoice_id, owner_id=current_user.id).first_or_404()
```

## Attack scenarios

- Reading or editing other users' records by changing an ID.
- Mass data extraction by iterating IDs.
- Acting on objects through related endpoints that skip the check.

## Common mistakes

- Checking login only.
- Authorising at the page but not in the API.
- Relying on hidden or random IDs.

## Defences

- Check ownership or permission in a central policy function on every object access.
- Filter queries by the current user.
- Do not accept the user ID from the client; derive it from the token.
- Write automated tests with two users for each endpoint.

## Practical exercises

1. Do the PortSwigger IDOR lab.
2. Write a two-user test for one endpoint in your own app.

## Revision questions

1. What is BOLA?
2. Why is a UUID not a defence?
3. Where else can object IDs appear?
4. What does a good fix look like?
5. How do you test for it?
