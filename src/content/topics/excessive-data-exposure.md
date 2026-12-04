---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "Excessive data exposure",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 200,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mass-assignment",
    "api-authorization",
    "graphql-vulnerabilities",
    "json",
    "data-classification"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "privacy-engineer"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API3 Broken Object Property Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/",
      "kind": "official"
    },
    {
      "title": "CWE-213: Exposure of Sensitive Information Due to Incompatible Policies",
      "url": "https://cwe.mitre.org/data/definitions/213.html",
      "kind": "standard"
    },
    {
      "title": "OWASP REST Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

The app shows you a friend's **name and photo**. But if you open DevTools, the API response behind that screen contains their **email, phone number, home address and date of birth**. The front end simply chose not to display them. That is excessive data exposure: the API sends more than the user is entitled to see and trusts the client to hide it.

## Definition

Excessive data exposure is an API returning object properties that the caller is not authorised to read, typically because the server serialises whole internal objects and relies on client-side filtering. In the OWASP API Security Top 10 (2023) it forms the read side of **API3: Broken Object Property Level Authorization** (it was a separate item, API3:2019, in the previous edition).

## Why it matters

- Anyone can read raw API responses with a proxy or DevTools, so "hidden in the UI" means nothing.
- The leaked fields are often the most sensitive: contact details, internal flags, password reset tokens, password hashes, location.
- It frequently combines with BOLA: if you can request any user *and* each response includes private fields, one loop exposes everyone.

## Core concepts

- **Generic serialisation**: `return user.toJSON()` sends every column.
- **Response schemas / view models**: explicit lists of fields for each audience (owner, other users, admin).
- **Property-level authorization**: the same object can have public, owner-only and admin-only fields.
- **Data minimisation**: a privacy principle. Collect and return only what is needed.
- **GraphQL nuance**: clients choose fields, so the server must check permission per field.

## How it works

Vulnerable pattern:

```python
@app.get("/api/users/<int:uid>/public-profile")
def profile(uid):
    return jsonify(User.query.get_or_404(uid).to_dict())   # every column
```

What a tester sees:

```json
{"id":18,"displayName":"Rafi","avatar":"/a/18.png",
 "email":"rafi@example.test","phone":"+880...","dob":"2001-03-04",
 "passwordHash":"$2b$12$...","resetToken":"9f2c...","isAdmin":false}
```

Fixed with an explicit public view:

```python
PUBLIC_FIELDS = ("id", "displayName", "avatar")
return jsonify({k: getattr(user, k) for k in PUBLIC_FIELDS})
```

## Worked example: comparing screen and response

1. Open a page that shows information about other users (profiles, comments, team lists, search results).
2. In DevTools → Network, open the JSON response and list every field.
3. Mark each field: shown on screen, or hidden.
4. For each hidden field, ask whether this caller should know it. Email and phone of a stranger, internal flags and tokens are findings.
5. Check list endpoints (search, comments) too. They often embed full user objects for every row.

## Attack scenarios

- Harvesting emails and phone numbers of all users from a comments or search API.
- Reading `resetToken` from a profile response and taking over the account.
- Learning internal fields (`isAdmin`, `internalNotes`, `riskScore`) that help later attacks.
- Location or private-profile data exposed in social and fitness apps. For example, in 2021 researchers reported that a fitness company's API returned private profile details to requests the app was not meant to allow.

## Common mistakes

- Relying on the front end to filter.
- Reusing one serialiser for every endpoint and every audience.
- Adding a new sensitive database column that automatically appears in every response.

## Defences

- Define explicit response schemas per endpoint and per audience, and never return raw model objects.
- Apply property-level authorization (owner, other user, admin) on the server.
- Treat new columns as hidden until explicitly added to a view.
- Review API responses in code review and with automated tests that assert sensitive fields are absent.
- In GraphQL, authorise each sensitive field in its resolver.

## Practical exercises

1. In a lab app, pick three screens and complete the "shown vs hidden" field table.
2. Write an explicit response schema (allowlist) for a user object in a framework you know.
3. Find one place in your own projects where a whole model is returned and fix it.

## Revision questions

1. Why is filtering data in the front end not a security control?
2. How did OWASP change the placement of excessive data exposure between the 2019 and 2023 lists?
3. Why does excessive data exposure become worse when combined with BOLA?
4. What is a response schema or view model?
5. Which field types should never appear in a response to another user?
