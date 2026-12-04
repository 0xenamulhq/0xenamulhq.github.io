---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "Object-level authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 197,
  "prerequisites": [
    "api-authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "bola",
    "idor",
    "api-authorization",
    "broken-access-control",
    "function-level-authorization"
  ],
  "written": true,
  "commands": [
    "curl",
    "ffuf"
  ],
  "tools": [
    "burp-suite"
  ],
  "labs": [
    "portswigger-access-control-and-idor"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "secure-code-reviewer"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API1 Broken Object Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/",
      "kind": "official"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger: Insecure direct object references (IDOR)",
      "url": "https://portswigger.net/web-security/access-control/idor",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Object-level authorization is the **check that should stop BOLA**. Every time an API receives an ID ("show invoice 8812"), it must ask: *does this caller have a right to this particular invoice?* This page is about designing and verifying that check. The BOLA page covers the vulnerability side in more detail.

## Definition

Object-level authorization is the server-side verification, performed for every request that references an object by identifier, that the authenticated caller is permitted to perform the requested action on that specific object. Missing or flawed checks cause **API1: Broken Object Level Authorization**, the top item in the OWASP API Security Top 10 (2023).

## Why it matters

Object IDs are everywhere in APIs: paths, query strings, JSON bodies, headers, GraphQL arguments, file names. Each one is a place where the check can be forgotten. The impact is often mass data exposure, because an attacker can simply loop through IDs.

## Core concepts

- **Ownership checks**: `order.owner_id == current_user.id`.
- **Relationship checks**: the caller belongs to the same organisation, project or group (multi-tenant apps).
- **Action matters**: read, update and delete may have different rules for the same object.
- **Indirect references**: endpoints such as `/me/orders` that never take a raw ID remove a whole class of mistakes.
- **Scoped queries**: fetch the object *through* the user (`WHERE id = ? AND tenant_id = ?`), so an unauthorised object is never loaded.
- **Child objects**: `/projects/5/files/99` must check that file 99 belongs to project 5 and that the user can access project 5.

## How it works

Weak pattern (checks login only):

```javascript
app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  const inv = await db.invoice.findById(req.params.id);   // any invoice
  res.json(inv);
});
```

Strong pattern (scoped query):

```javascript
app.get('/api/invoices/:id', requireLogin, async (req, res) => {
  const inv = await db.invoice.findOne({
    where: { id: req.params.id, tenantId: req.user.tenantId }   // only this tenant's invoices
  });
  if (!inv) return res.sendStatus(404);
  res.json(InvoiceView(inv));
});
```

The second version cannot return another tenant's invoice, even if a developer forgets an extra check later.

## Worked example: testing for missing checks

1. Log in as user A and B in two browsers. Create an object as each (A owns invoice 8812, B owns 8813).
2. Send A's request for 8812 to Burp Repeater. Replace A's token with B's. Expect `403` or `404`.
3. Try the same swap for every method (`GET`, `PATCH`, `DELETE`) and for IDs inside JSON bodies.
4. Check nested routes: `/projects/{B's project}/files/{A's file}`.
5. If IDs look random (UUIDs), find where they leak: lists, shared links, notifications, other API responses.
6. Confirm impact with the minimum data needed, using test accounts only.

## Attack scenarios

- Iterating numeric IDs to read every customer record.
- Swapping a tenant or organisation ID in a multi-tenant SaaS API.
- Updating or deleting another user's object through `PUT`/`DELETE` when only `GET` is checked.
- Accessing a child object through a parent the attacker does own.
- Using leaked UUIDs from public pages to access private objects.

Public reporting on several large incidents, such as the 2022 Optus breach in Australia, described exposed API endpoints returning customer records when identifiers were changed. That pattern is exactly what this check prevents.

## Common mistakes

- Trusting that IDs are unguessable.
- Checking the parent object but not the child.
- Adding checks endpoint by endpoint instead of in a shared layer.
- Returning `403` (confirms the object exists) where `404` is safer.

## Defences

- Load objects through scoped queries tied to the authenticated user or tenant.
- Use one central policy function for "can user X do action Y on object Z".
- Prefer `/me/...` style endpoints where the object is implied by the token.
- Add automated tests: "user B requests user A's object → refused".
- Log and alert on many authorization failures from one account.

## Practical exercises

1. Complete the PortSwigger IDOR and access control labs.
2. Rewrite the weak Express handler above in your own words for a framework you know (PHP, Flask, Spring).
3. For SecureVault or another project of yours, list every endpoint that takes an ID and write the check each one performs.

## Revision questions

1. What question must object-level authorization answer on every request?
2. Why is a scoped query safer than "fetch, then check"?
3. Why do UUIDs not replace authorization?
4. How do you test a nested route such as `/projects/5/files/99`?
5. Where, besides the URL path, can object IDs appear?
