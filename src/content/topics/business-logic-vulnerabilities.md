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
    "password-reset-vulnerabilities",
    "authentication",
    "input-validation",
    "api-testing"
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
      "title": "PortSwigger Web Security Academy: Business logic vulnerabilities",
      "url": "https://portswigger.net/web-security/logic-flaws",
      "kind": "tutorial"
    },
    {
      "title": "CWE-840: Business Logic Errors",
      "url": "https://cwe.mitre.org/data/definitions/840.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Business Logic Testing",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "HackTricks: business logic",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Most bugs are the app doing something *wrong* (running your code). Business logic bugs are the app doing exactly what it was *told*, but the rules were flawed. There is no malformed input — you just use the feature in a way the designers did not anticipate: a negative quantity that credits you, a discount applied twice, skipping the payment step, changing a price the client was trusted to send. The app happily obeys its own broken rules.

Analogy: a vending machine that gives change before checking the coin is real, or that lets you press "refund" and "dispense" at the same time. Nothing is "hacked"; the *process* was designed wrong.

## Definition

Business logic vulnerabilities (CWE-840) are flaws in the design and implementation of an application's workflows and rules that allow unintended behaviour, typically by making assumptions about how users will interact that an attacker deliberately violates. They are logic flaws, not input-handling flaws.

## Why it matters

- They cause **direct financial and fraud impact** (free goods, money, bypassed limits) and are highly valued in bounties.
- Automated tools cannot find them — they require understanding the *intended* process and imagining misuse, which is a senior, high-value skill.
- They force you to think like a designer and an abuser at once, sharpening the whole craft.

## Mental model

> **Map the intended workflow as a state machine, then attack the assumptions between states: what if a step is skipped, repeated, reordered, done with an unexpected value, or done by the wrong party? Business logic bugs live in the gaps the happy path never explores.**

Questions on every multi-step feature:

1. **What does the app assume I will do?** (Follow steps in order, send sane values, not tamper with hidden fields.)
2. **What happens if I break each assumption?** Skip a step, replay one, send a negative/huge/zero value, change a "server-should-own" field.
3. **Who is trusted with what?** Values the client sends (price, discount, role) that the server should compute itself.

## Core concepts

- **Trusting client-side values**: prices, totals, discounts, user IDs, roles sent from the browser and not re-validated server-side.
- **Workflow/step bypass**: reaching a later state without completing required earlier ones (skip payment, skip verification).
- **Insufficient value validation**: negative numbers, zero, extreme values, type confusion producing unintended outcomes.
- **Flawed assumptions about sequence/quantity**: replaying actions, doing them out of order, or concurrently (overlaps with race conditions).
- **Abuse of legitimate features**: using discounts, referrals, refunds or limits in combinations never intended.

## How it works

The developer implemented the "normal" path and assumed users follow it. An attacker does not: they intercept requests and change values the server trusted, skip or reorder steps, or repeat actions. Because the input is well-formed and the app is doing what its rules say, nothing errors — the outcome is just wrong (money lost, limits bypassed). You find these by understanding the feature's purpose, then systematically testing each assumption in Burp. There is no single payload; there is a method of questioning every step.

## Deep dive

### The server must own anything that matters
The deepest root cause is trusting the client with authoritative data. Prices, discounts, totals, user identity, roles, quantities-allowed — if the browser sends them and the server uses them without recomputing/validating, an attacker changes them. The principle: **the client proposes, the server decides.** Re-derive every security- or money-relevant value server-side from trusted data.

### Think in states and transitions
Model the feature as states (cart → address → payment → confirmation) and transitions. Then ask, for each transition, whether the server enforces that prerequisites were met. Many logic bugs are "I reached confirmation without a valid payment state." Drawing the state machine, including the states the designer did not draw, is the expert technique (it also connects to race conditions, which exploit *transient* states).

### Validation is about meaning, not format
Input validation (type/length) does not catch "quantity = -5 credits my account" because `-5` is a valid integer. Logic validation is semantic: quantities are positive, discounts within policy, dates ordered, totals recomputed. Testers probe the *meaning* of values, not just their shape.

### These bugs are unique per app
Unlike XSS or SQLi, logic bugs do not transfer as payloads; each app's rules differ. What transfers is the *method*: understand the intent, enumerate assumptions, violate them. This is why logic testing is a reasoning skill and why it pays — fewer people do it well.

## Worked example

On PortSwigger's business-logic labs:

1. For each lab, write the intended workflow and the assumption the designer made.
2. Break it in Burp: tamper a trusted value (price/discount/quantity/role), skip or reorder a step, or send an unexpected value (negative, zero, huge).
3. Confirm the unintended outcome (cheaper/free purchase, bypassed check, elevated access).
4. State the flawed assumption — that is the finding and the report.

## Attack scenarios

- Buying items for an altered or negative price; applying discounts beyond policy.
- Skipping payment, email verification, or an approval step.
- Exceeding limits ("one per customer", stock) by replay or reorder.
- Privilege or workflow bypass by sending values the server should own.

## Whitebox: source to sink

Vulnerable (trusts a client-sent price/total):

```python
# SOURCE: client sends the price   SINK: order uses it directly
total = float(request.json["price"]) * request.json["qty"]   # both attacker-controlled
charge(user, total)
```

Safer (server owns authoritative values; validate semantics):

```python
item = Catalog.get(request.json["itemId"])     # server looks up the real price
qty = int(request.json["qty"])
if qty < 1 or qty > item.max_per_order: abort(400)   # semantic validation
total = item.price * qty                        # computed server-side
# enforce workflow: verify payment state before confirming the order
```

In review, find security/money-relevant values taken from the client and used without server-side recomputation, and workflow steps not guarded by prerequisite checks.

## Common mistakes

- **Testers**: only running payload-based tests and missing logic entirely; not mapping the workflow.
- **Developers**: trusting client-sent prices/roles/quantities; enforcing steps only in UI order; validating format but not meaning; assuming users follow the happy path.

## Defences

1. **Server owns authoritative data**: recompute prices/totals/roles from trusted sources.
2. **Enforce workflow state server-side**: each step checks prerequisites.
3. **Semantic validation**: sensible ranges, signs, and policy limits.
4. **Threat-model features** at design time, asking how each step could be abused.
5. Make operations atomic where limits/money are involved (see race conditions).

## Practise this (labs, in order)

1. **PortSwigger — all business logic labs** (value tampering, step bypass, assumption breaks): https://portswigger.net/web-security/logic-flaws
2. **OWASP WSTG — Business Logic Testing** for the methodology: https://owasp.org/www-project-web-security-testing-guide/
3. **HackTricks — business logic** for idea lists: https://book.hacktricks.wiki/

## Chains

- **Price/discount tampering → financial loss** (direct).
- **Step bypass → skip payment/verification → fraud or access**.
- **Logic flaw + race condition → amplify limit bypass** (combine with race conditions).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"business logic"**, **"price manipulation"**, **"logic flaw"** — note the flawed assumption each exploited: https://hackerone.com/hacktivity

## Interview questions

1. How do business logic bugs differ from injection/XSS?
2. Why can't scanners find them?
3. What is the single most common root cause?
4. How do you approach testing a multi-step feature?
5. Why is semantic validation different from input validation?

## Revision questions

1. In a logic bug, is the input malformed?
2. What principle governs who owns prices and roles?
3. Name three assumptions you deliberately break.
4. Why don't logic bugs transfer as payloads between apps?
5. What design-time practice helps prevent them?
