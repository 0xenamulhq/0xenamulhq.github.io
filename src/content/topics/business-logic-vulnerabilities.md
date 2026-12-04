---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Business logic vulnerabilities",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 181,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "race-conditions",
    "broken-access-control",
    "authentication-vulnerabilities",
    "password-reset-vulnerabilities"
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
      "title": "PortSwigger: Business logic vulnerabilities",
      "url": "https://portswigger.net/web-security/logic-flaws",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Business Logic Testing",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/10-Business_Logic_Testing/",
      "kind": "official"
    },
    {
      "title": "CWE-840: Business Logic Errors",
      "url": "https://cwe.mitre.org/data/definitions/840.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Most bugs are "the code does something the programmer did not mean". Business logic flaws are "the code does exactly what it was written to do, but nobody thought of the **weird way a person might use it**". A shop lets you order -1 items and the total goes negative. No exploit string, no scanner alarm, just a sensible person asking "what if I do this out of order?"

## Definition

A business logic vulnerability is a flaw in the design or implementation of an application's rules (workflow, pricing, limits, state) that lets a user achieve an outcome the business did not intend, using normal features in unexpected ways.

## Why it matters

Scanners cannot find these because there is no malicious pattern; only a person who understands the rules can. They can lose money, bypass payments and break trust, so they are valued findings.

## Core concepts

- **Trusting the client**: prices, quantities and roles in hidden fields or JSON.
- **Flawed assumptions**: "users follow the pages in order", "numbers are positive", "a coupon is used once".
- **Workflow skipping**: jumping to step 3 without finishing step 2.
- **Edge values**: negative, zero, huge numbers, rounding, integer overflow.
- **Inconsistent state**: two features that each look correct but conflict.
- **Domain rules**: you must know what the system is supposed to do.

## How it works

```http
POST /cart HTTP/1.1
Content-Type: application/json

{"productId": 7, "quantity": 1, "price": 1200}
```

If the server uses the `price` from the request, setting `"price": 1` buys the item for 1. Even without a price field, `"quantity": -5` on a cheap item beside an expensive one can make the total small.

## Worked example: map, then break the rules

1. Walk through the feature normally and write the intended steps (add to cart, address, payment, confirm).
2. List assumptions at each step ("price comes from the server", "step 2 must precede 3").
3. Test each assumption in Burp: change values, remove parameters, replay step 3 straight after step 1, reuse a coupon, use a negative quantity.
4. Record the first case where the application accepts something the business would not want, and the money or data impact.

Fix: compute everything important on the server.

```python
price = db.get_price(product_id)              # never from the client
if quantity < 1 or quantity > 10: abort(400)
order.require_state("address_confirmed")      # enforce the workflow
```

## Attack scenarios

- Changing prices or discounts in requests.
- Skipping the payment step.
- Stacking discounts or reusing gift cards.
- Using a refund or cancel feature after receiving goods.
- Exploiting rounding differences between currencies.

## Common mistakes

- Validating only on the front end.
- Checking rules in one place but not others (API vs web page).
- No server-side state machine for multi-step flows.

## Defences

- Treat all client input as untrusted; recompute prices and totals on the server.
- Enforce order of steps with server-side state.
- Validate ranges and types, and add unit tests for unusual inputs.
- Log and alert on odd business events (negative totals, repeated coupons).
- Write abuse cases during design.

## Practical exercises

1. Do the PortSwigger lab "Excessive trust in client-side controls".
2. For an app you know, list five assumptions its checkout makes.

## Revision questions

1. Why can scanners not find logic flaws?
2. What does "trusting the client" mean?
3. Give an example of workflow skipping.
4. Which edge values should you test?
5. How do you defend against them?
