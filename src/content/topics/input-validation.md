---
{
  "domain": "b6-api-security",
  "subject": "API protections",
  "title": "Input validation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 202,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sql-injection",
    "nosql-injection",
    "command-injection",
    "mass-assignment",
    "xml-external-entity",
    "json",
    "cross-site-scripting-xss"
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
    "application-security-engineer",
    "secure-code-reviewer",
    "api-security-specialist"
  ],
  "references": [
    {
      "title": "OWASP Input Validation Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-20: Improper Input Validation",
      "url": "https://cwe.mitre.org/data/definitions/20.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Application Security Verification Standard (ASVS)",
      "url": "https://owasp.org/www-project-application-security-verification-standard/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Input validation is the API's **reception desk check**: is this a real date, a number between 1 and 100, an email address, a string under 200 characters, and only the fields we expect? It stops a lot of nonsense early. But it is **not** the cure for injection on its own. Safe handling at the point of use (parameterised queries, output encoding) is still required. Think "validate at the door, and handle safely in every room".

## Definition

Input validation is checking that data received from any untrusted source conforms to expected type, format, length, range and allowed set of values before it is processed. In APIs this is usually done with a **schema** (JSON Schema, OpenAPI, Pydantic, Joi, Bean Validation) applied to every request.

## Why it matters

- Rejects malformed and hostile data before it reaches business logic.
- Prevents business-logic abuse (negative quantities, huge prices, impossible dates).
- Reduces attack surface for injection, deserialization and parser bugs.
- Strict schemas also block mass assignment by refusing unknown fields.

## Core concepts

- **Syntactic validation**: right type and format (integer, ISO date, UUID, email).
- **Semantic validation**: makes sense in context (end date after start date, quantity > 0, currency allowed for this account).
- **Allowlist over blocklist**: define what is allowed. Blocklists of "bad characters" are always incomplete.
- **Server-side only counts**: client-side checks are for user experience.
- **Canonicalise first**: decode (URL, Unicode) before validating, so `%2e%2e%2f` cannot slip past a `../` check.
- **Validation is not encoding**: a valid name like `O'Brien` still needs a parameterised query, and a valid comment still needs HTML encoding on output.

## How it works

A request schema with Pydantic (Python):

```python
from pydantic import BaseModel, Field, ConfigDict
from typing import Literal

class CreateOrder(BaseModel):
    model_config = ConfigDict(extra="forbid")            # unknown fields rejected
    sku: str = Field(pattern=r"^[A-Z]{1,3}\d{1,6}$")
    quantity: int = Field(ge=1, le=50)
    delivery: Literal["standard", "express"]
    note: str | None = Field(default=None, max_length=300)
```

A request that fails:

```http
POST /api/orders HTTP/1.1
Content-Type: application/json

{"sku":"A12","quantity":-5,"delivery":"drone","price":0.01}
```

```http
HTTP/1.1 422 Unprocessable Content
{"errors":["quantity must be >= 1","delivery must be one of standard, express","price: extra field not permitted"]}
```

Three attacks (negative quantity, unexpected value, price tampering) are stopped by one schema.

## Worked example: what validation does and does not stop

| Input | Validation result | Still needed |
|---|---|---|
| `quantity: -5` | rejected (range) | nothing more |
| `name: "O'Brien"` | accepted (valid name) | parameterised SQL |
| `comment: "<b>hi</b>"` | accepted (valid text) | HTML encoding on output |
| `"role":"admin"` | rejected (extra field) | server sets role itself |
| `url: "http://169.254.169.254/"` | accepted (valid URL) | SSRF allowlist of hosts |

This table is the key idea: validation narrows input; context-specific defences finish the job.

## Attack scenarios

- Negative or huge numbers breaking prices, stock or balances.
- Type confusion, for example sending an object `{"$ne": null}` where a string was expected (NoSQL injection).
- Very long strings or deep JSON causing denial of service.
- Unexpected fields enabling mass assignment.
- Encoded payloads bypassing naive filters.

## Common mistakes

- Validating only in JavaScript in the browser.
- Blocklisting characters such as `'` or `<script>` instead of allowlisting formats.
- Treating validation as a replacement for parameterised queries or output encoding.
- Silently ignoring unknown fields instead of rejecting them, which hides attacks.

## Defences

- Validate every request on the server against a strict schema (types, formats, ranges, lengths, enums, no extra fields).
- Add semantic checks in business logic.
- Canonicalise before validating, and set size limits on bodies, strings, arrays and nesting depth.
- Combine with parameterised queries, safe APIs, output encoding and SSRF allowlists.
- Return clear `400`/`422` errors without echoing raw input or stack traces.

## Practical exercises

1. Write a schema for a "create user" request in a framework you know, forbidding extra fields.
2. Send negative, huge, wrong-type and extra-field values to a lab API and record which are rejected.
3. Fill in the "still needed" column for five more inputs of your own.

## Revision questions

1. What is the difference between syntactic and semantic validation?
2. Why are allowlists preferred over blocklists?
3. Why is input validation not enough to prevent SQL injection or XSS?
4. What does "canonicalise before validating" mean?
5. How does a strict schema help against mass assignment?
