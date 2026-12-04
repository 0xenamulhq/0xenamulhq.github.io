---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Race conditions",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 182,
  "prerequisites": [
    "multithreading"
  ],
  "subtopics": [
    {
      "id": "limit-overrun",
      "title": "Limit overrun"
    },
    {
      "id": "single-packet-technique",
      "title": "Single-packet technique"
    },
    {
      "id": "time-of-check-to-time-of-use",
      "title": "Time-of-check to time-of-use"
    }
  ],
  "alsoIn": [],
  "related": [
    "business-logic-vulnerabilities",
    "password-reset-vulnerabilities",
    "http",
    "sessions",
    "rate-limiting",
    "authentication",
    "http-request-smuggling"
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
      "title": "PortSwigger Web Security Academy: Race conditions",
      "url": "https://portswigger.net/web-security/race-conditions",
      "kind": "tutorial"
    },
    {
      "title": "CWE-362: Concurrent Execution using Shared Resource with Improper Synchronization (Race Condition)",
      "url": "https://cwe.mitre.org/data/definitions/362.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Research: Smashing the state machine (race conditions)",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: race condition",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Apps assume requests happen one at a time, in order. A race condition is sending several requests at **the same instant** so the app checks a condition once but acts on it several times before it updates. Classic result: a £10 gift card redeemed five times, a one-per-customer coupon used twenty times, a withdrawal that empties an account past its balance.

Analogy: one concert ticket, five people reaching the counter in the same second. The clerk checks "is it available? yes" for all five before marking it sold, and hands out five tickets for one seat.

## Definition

A race condition (CWE-362) is a flaw where the correctness of an operation depends on the timing or interleaving of concurrent actions on a shared resource. In web apps, the common form is a "time-of-check to time-of-use" (TOCTOU) gap: the app validates something, then acts on it, and parallel requests slip between the two steps.

## Why it matters

- It breaks **business logic with direct financial impact** (money, credits, limits), which bounty programs pay well for.
- It is invisible to one-request-at-a-time testing, so it rewards a specific skill and tool technique.
- Recent research (PortSwigger's "single-packet attack") made these far more reliable to find, reviving the class.

## Mental model

> **Find a check-then-act on a limited resource, then collapse the time between check and act to zero by firing many requests simultaneously, so several "acts" all pass the same single "check".**

Questions:

1. **Is there a limited/one-time resource?** Balance, coupon, invite, vote, stock, "verify once" token.
2. **Is there a window between validation and update?** Almost always, unless the DB enforces atomicity/locking.
3. **Can I hit that window with parallel requests?** Burp's parallel/single-packet features make this reliable.

## Core concepts

- **TOCTOU**: the check and the use are separate steps; concurrency slips between them.
- **Limited resource / limit**: the thing that should only happen N times.
- **Atomicity**: an operation that is indivisible (check+update as one). Its absence is the root cause.
- **Single-packet attack**: a technique to make ~20-30 requests arrive effectively simultaneously, removing network jitter — the modern way to exploit these reliably.
- **Hidden multi-step states**: some races are not about limits but about forcing the app into a state its logic did not expect (sub-states), per PortSwigger research.

## How it works

The app does: (1) read current value / check limit, (2) decide it is allowed, (3) update. If step 3 is not atomic with steps 1-2, then many requests sent together all complete step 1-2 using the same stale value, and all perform step 3. In a lab you send the same action many times in parallel (Burp's "send group in parallel" / single-packet) and observe the limit being exceeded. The skill is recognising the check-then-act pattern and delivering true concurrency; the tool handles the timing.

## Deep dive

### Why "add a rate limit" does not fix it
Rate limiting throttles *many requests over time*; races exploit *simultaneity*. A handful of requests in the same instant can slip under any per-second limit. The real fix is making the operation **atomic** at the data layer (database transactions with proper isolation, row locks, or atomic increments/conditional updates), so the check and the update cannot be separated.

### The single-packet attack changed the game
Network jitter used to make races flaky: requests you sent "together" arrived milliseconds apart, often missing the window. The single-packet technique aligns many requests to land together, making exploitation reliable and repeatable. This is why race conditions moved from "theoretical" to a standard, high-value test, and why Burp built it in.

### Races are a lens on hidden state machines
Beyond limits, PortSwigger research showed races can push apps into **sub-states** — momentary conditions the developer never considered (e.g. a user half-created, a session half-upgraded). Thinking of the app as a state machine and asking "what transient states exist between steps?" uncovers logic races, not just limit-bypass races.

### Where to look
Anything with a one-time or limited guarantee: redeeming credit/gift cards, applying coupons/discounts, withdrawing funds, voting/rating once, redeeming invites, "verify email once", multi-step purchases, and anti-brute-force counters.

## Worked example

On PortSwigger's race-condition labs:

1. Start with the **limit-overrun** lab (redeem a discount/gift card more than allowed) using Burp's parallel send.
2. Move to the **multi-endpoint** and **single-endpoint** races and the hidden-state labs.
3. For each, name the check-then-act pair and the limited resource. That pair is the vulnerability.

## Attack scenarios

- Redeeming a gift card, coupon or credit multiple times.
- Exceeding a one-per-user or stock limit (buy more than available).
- Withdrawing or transferring more than the balance.
- Bypassing anti-brute-force or one-time-use token checks.

## Whitebox: source to sink

Vulnerable (check then act, not atomic):

```python
# SOURCE: concurrent requests   SINK: non-atomic check-then-update
card = GiftCard.get(code)
if card.balance >= amount:          # check (step 1-2)
    account.credit(amount)          # act  (step 3) — a parallel request already passed the check
    card.balance -= amount
```

Safer (atomic, conditional update in the database):

```sql
UPDATE gift_cards SET balance = balance - :amount
WHERE code = :code AND balance >= :amount;   -- one atomic step; affected-rows = 0 means "denied"
```

In review, look for read-decide-write sequences on limited resources that are not wrapped in a transaction with adequate isolation, or not expressed as an atomic conditional update.

## Common mistakes

- **Testers**: testing sequentially and concluding "limit works"; not using the single-packet/parallel feature.
- **Developers**: relying on application-level checks instead of database atomicity; assuming requests are serial; using rate limits as the fix.

## Defences

1. **Make the operation atomic**: database transactions with correct isolation, row locks, or atomic conditional updates (as above).
2. **Enforce limits at the data layer**, not just in application logic.
3. **Idempotency keys** for operations that must happen once.
4. Rate limiting as defence in depth, not the primary control.

## Practise this (labs, in order)

1. **PortSwigger — all race condition labs**, using Burp's parallel / single-packet send: https://portswigger.net/web-security/race-conditions
2. **PortSwigger Research — "Smashing the state machine"** for the modern methodology and hidden-state idea: https://portswigger.net/research
3. **HackTricks — race condition** for a quick checklist: https://book.hacktricks.wiki/

## Chains

- **Race on "apply credit/coupon" → free goods / financial loss** (direct impact).
- **Race on a one-time token → reuse → account takeover or step bypass**.
- **Race to bypass an anti-brute-force counter → unlimited guessing → auth compromise** (combine with authentication).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"race condition"** — many are financial-logic bugs with clear impact: https://hackerone.com/hacktivity
- Note the limited resource and the check-then-act pair in each.

## Interview questions

1. What is TOCTOU, and how does it apply to web races?
2. Why does rate limiting not fix a race condition?
3. What makes the single-packet attack important?
4. How do you fix a "redeem once" feature correctly?
5. Where would you look first for race conditions in an app?

## Revision questions

1. What two steps does a race slip between?
2. What is the root-cause fix for limit-overrun races?
3. Why is sequential testing blind to races?
4. Name three features commonly vulnerable.
5. What does an atomic conditional `UPDATE ... WHERE balance >= :amount` guarantee?
