---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "Mass assignment",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 199,
  "prerequisites": [
    "apis"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "excessive-data-exposure",
    "api-authorization",
    "input-validation",
    "business-logic-vulnerabilities",
    "json"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "secure-code-reviewer"
  ],
  "references": [
    {
      "title": "OWASP Mass Assignment Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "OWASP API Security Top 10 (2023): API3 Broken Object Property Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/",
      "kind": "official"
    },
    {
      "title": "CWE-915: Improperly Controlled Modification of Dynamically-Determined Object Attributes",
      "url": "https://cwe.mitre.org/data/definitions/915.html",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

You fill in a "update my profile" form with your name and phone number. Behind the scenes, the API takes **whatever JSON you send** and copies every field straight into your user record. So you add one more field the form never showed: `"isAdmin": true`. The API copies that too. That is **mass assignment**: the server trusts the client to send only the fields it is supposed to.

## Definition

Mass assignment (also called auto-binding or over-posting) occurs when a framework or handler automatically binds client-supplied parameters to internal object properties without restricting which properties may be set. It is the write side of **API3: Broken Object Property Level Authorization** in the OWASP API Security Top 10 (2023) and is catalogued as CWE-915.

## Why it matters

Modern frameworks make it convenient to write `user.update(request.body)`. The convenience hides a dangerous assumption. Sensitive properties such as role, account balance, verification status, owner ID or price can be changed by anyone who guesses the property name, and the names are often visible in API responses.

## Core concepts

- **Auto-binding**: framework features that map request fields onto model attributes.
- **Sensitive properties**: `role`, `isAdmin`, `verified`, `balance`, `credits`, `ownerId`, `tenantId`, `price`, `status`.
- **Read vs write models**: the fields an API *shows* are not the fields a user may *change*.
- **Allowlist (safe)** vs **blocklist (fragile)**: name the fields you accept, rather than the fields you refuse.
- **DTOs / input schemas**: dedicated input classes or schemas containing only allowed fields.

## How it works

Vulnerable handler (Node.js with an ORM):

```javascript
app.patch('/api/me', requireLogin, async (req, res) => {
  await User.update(req.body, { where: { id: req.user.id } });   // every field accepted
  res.sendStatus(204);
});
```

The intended request:

```http
PATCH /api/me HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJ...

{"displayName":"Maria","phone":"+8801700000000"}
```

The attack:

```http
PATCH /api/me HTTP/1.1
Content-Type: application/json
Authorization: Bearer eyJ...

{"displayName":"Maria","role":"admin","emailVerified":true}
```

Fixed handler using an allowlist:

```javascript
const allowed = ['displayName', 'phone'];
const changes = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
await User.update(changes, { where: { id: req.user.id } });
```

## Worked example: finding the property names

1. Call `GET /api/me` and look at the response: `{"id":17,"displayName":"Maria","role":"user","emailVerified":false,"credits":0}`.
2. Every field there is a candidate for writing. Send `PATCH /api/me` with `"credits": 1000`.
3. Call `GET /api/me` again. If credits changed, it is mass assignment.
4. Try names from other sources: JavaScript bundles, API specs, admin responses, error messages, and common guesses (`isAdmin`, `admin`, `role_id`).
5. Also try nested objects (`"account": {"plan": "enterprise"}`) and the registration endpoint, which often binds the whole body.

## Attack scenarios

- Self-promotion to admin through a profile update or sign-up request.
- Skipping email or KYC verification by setting `verified: true`.
- Changing `price` or `discount` in an order creation request.
- Moving an object into another tenant by setting `tenantId` or `ownerId`.
- A widely cited early example: in 2012 a researcher used a Ruby on Rails mass-assignment flaw on GitHub to attach his SSH key in a way that gave him commit access to the Rails repository, which led Rails to change its defaults.

## Common mistakes

- Using a blocklist that misses newly added sensitive fields.
- Reusing the database model as the input schema.
- Validating field *values* but not which fields are allowed.

## Defences

- Bind only an explicit allowlist of fields, using separate input DTOs or schemas per operation.
- Mark sensitive attributes as read-only in the framework where supported.
- Reject requests containing unknown fields (strict schema validation) instead of silently ignoring them.
- Set ownership, role and tenant fields on the server from the authenticated identity.
- Add tests that send forbidden fields and assert they are not saved.

## Practical exercises

1. Build a tiny vulnerable endpoint (as above) in your own lab, exploit it, then fix it with an allowlist.
2. For a lab API, compare each `GET` response's fields with the fields its `PATCH`/`POST` accepts.
3. Complete the PortSwigger API testing lab on mass assignment.

## Revision questions

1. What is mass assignment, and why do frameworks make it easy to introduce?
2. Why is an allowlist safer than a blocklist here?
3. Where can you find candidate property names to test?
4. Which OWASP API Top 10 (2023) category includes mass assignment?
5. Why should `ownerId` or `tenantId` never come from the request body?
