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
    "authorization"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "curl"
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
      "title": "PortSwigger: Insecure direct object references",
      "url": "https://portswigger.net/web-security/access-control/idor",
      "kind": "tutorial"
    },
    {
      "title": "OWASP IDOR Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    }
  ]
}
---
## Definition

An insecure direct object reference (IDOR) is an access control flaw where the application uses an identifier from the request (such as an order number) to fetch a record and does not check that the current user is allowed to see it.

## Why it matters

IDOR is simple to exploit and common, especially in APIs. It leads straight to reading or changing other users' data, and the same pattern in APIs is called broken object level authorisation (BOLA).

## Core concepts

- **Object reference**: an ID in a path, query, body, header or cookie.
- **Horizontal access**: user A accesses user B's records.
- **Vertical access**: a normal user reaches an administrator's data or functions.
- **Authentication is not authorisation**: being logged in is not the same as being allowed.
- **Unpredictable IDs help but do not fix it**: a random identifier still needs an ownership check.

## How it works

```http
GET /api/orders/10452 HTTP/1.1
Host: shop.example.test
Authorization: Bearer <alice's token>
```

If the server returns the order without checking that it belongs to Alice, changing `10452` to another number returns another customer's order.

```python
# Whitebox view: source (order id) reaches a sink (database fetch) with no ownership check
@app.get("/api/orders/<int:order_id>")
def get_order(order_id):
    return jsonify(Order.query.get_or_404(order_id).to_dict())
```

## Attack scenarios

- Reading other users' invoices, messages or documents by changing an ID.
- Changing another user's email or password-reset data by editing an ID in a write request.
- Reaching admin-only objects through guessable IDs.
- Chain: IDOR leaks an email address, which is then used in a password-reset flaw.

## Defences

- Check ownership or permission for every object access on the server, in one shared place.
- Look up objects through the current user (`WHERE id = ? AND owner_id = ?`).
- Use random identifiers as defence in depth, not as the control.
- Add automated tests that call each endpoint as a different user.

Patched version:

```python
@app.get("/api/orders/<int:order_id>")
@login_required
def get_order(order_id):
    order = Order.query.filter_by(id=order_id, owner_id=current_user.id).first_or_404()
    return jsonify(order.to_dict())
```

## Practical exercises

1. Work the PortSwigger access control labs.
2. For one of your own apps, list every endpoint that takes an ID and write a test that calls it as a second user.

## Revision questions

1. Why is a random UUID not a complete fix for IDOR?
2. What is the difference between horizontal and vertical privilege escalation here?
3. Where should an ownership check live so it cannot be forgotten?
