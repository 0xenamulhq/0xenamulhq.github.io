---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "JSON",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 144,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "nosql-injection",
    "prototype-pollution",
    "jwt-vulnerabilities"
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
      "title": "MDN: Working with JSON",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON",
      "kind": "official"
    },
    {
      "title": "RFC 8259: JSON",
      "url": "https://www.rfc-editor.org/rfc/rfc8259",
      "kind": "standard"
    },
    {
      "title": "OWASP REST Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

JSON is a plain-text way to write down structured data so two programs can swap it. It is like a labelled form: names on the left, values on the right. Almost every modern API speaks it.

## Definition

JSON (JavaScript Object Notation) is a lightweight text data format of objects (`{}` of key/value pairs), arrays (`[]`), strings, numbers, booleans and `null`.

## Why it matters

Testers read and edit JSON constantly. Many bugs come from how servers treat it: type confusion, mass assignment, injection into databases and prototype pollution.

## Core concepts

- **Types**: string, number, boolean, null, object, array. Keys are always strings in double quotes.
- **Content-Type**: `application/json`.
- **Parsing**: `JSON.parse()` (JS), `json.loads()` (Python).
- **Duplicate keys**: parsers differ on which wins, which can create bypasses.
- **Type confusion**: `"5"` vs `5`, or an object where a string was expected.
- **Mass assignment**: the server copies every JSON field into a record, including ones the user should not set.

## How it works

```http
POST /api/profile HTTP/1.1
Content-Type: application/json

{"name": "Alice", "age": 30, "tags": ["student", "ctf"], "address": {"city": "Dhaka"}}
```

## Worked example: mass assignment

1. A normal update sends `{"name":"Alice"}`.
2. A tester adds a field seen in other responses: `{"name":"Alice","role":"admin"}`.
3. If a later `GET /api/profile` shows `"role":"admin"`, the server blindly bound input to the model.

Fix: whitelist the allowed fields.

```python
ALLOWED = {"name", "age", "city"}
data = {k: v for k, v in request.json.items() if k in ALLOWED}
```

## Attack scenarios

- Mass assignment to raise privileges.
- Type confusion bypasses (`{"password": {"$ne": null}}`).
- Duplicate-key and parser-differential bypasses.
- Oversized or deeply nested JSON for denial of service.
- Prototype pollution via `__proto__` keys.

## Common mistakes

- Binding request bodies directly to database models.
- Not validating types.
- Trusting content type alone.

## Defences

- Validate against a schema and reject unknown fields.
- Whitelist writable fields.
- Limit body size and nesting depth.
- Use a standard parser consistently on both sides.

## Practical exercises

1. Format a captured API response in Burp's JSON tab and list each field's type.
2. Write a schema (JSON Schema) for one endpoint.

## Revision questions

1. What are the JSON data types?
2. What is mass assignment?
3. Why can duplicate keys be a problem?
4. How does schema validation help?
5. Which header marks a JSON body?
