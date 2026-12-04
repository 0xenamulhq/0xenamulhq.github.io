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
    "sessions"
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
      "title": "PortSwigger: Race conditions",
      "url": "https://portswigger.net/web-security/race-conditions",
      "kind": "tutorial"
    },
    {
      "title": "CWE-362: Race Condition",
      "url": "https://cwe.mitre.org/data/definitions/362.html",
      "kind": "standard"
    },
    {
      "title": "OWASP: Testing for Race Conditions",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/10-Business_Logic_Testing/",
      "kind": "official"
    }
  ]
}
---
## In plain words

Two people try to use the last gift voucher at the same instant. The cashier checks "is it unused?" for both of them, both answers are "yes", and both get the discount. The voucher worked once but was spent twice. A web race condition is the same: **check, then act** happens in two steps, and the attacker slips a second request into the gap.

## Definition

A race condition is a flaw where the outcome depends on the timing of concurrent operations. In web apps, an attacker sends many requests at nearly the same moment to bypass limits that are checked before they are updated (time-of-check to time-of-use).

## Why it matters

Races break one-time rules: coupons, gift cards, withdrawals, votes, invite codes, rate limits and "one account per email". Because each request looks normal, scanners rarely find them and developers rarely test them.

## Core concepts

- **Race window**: the time between the check and the update.
- **TOCTOU** (time-of-check to time-of-use).
- **Limit overrun**: exceeding a limit meant to be used once.
- **Atomic operation**: check and update happen as one indivisible step.
- **Transaction and locking**: database tools that serialise conflicting work.
- **Single-packet attack**: sending many HTTP/2 requests in one network packet so they arrive together, reducing jitter. Burp Repeater has "Send group in parallel".
- **Sub-states**: a record briefly exists in an unfinished state that other code trusts.

## How it works

Vulnerable redeem code:

```python
def redeem(code, user):
    coupon = db.get(code)
    if coupon.used:                      # 1. check
        return "already used"
    user.balance += coupon.value         # 2. act
    coupon.used = True                   # 3. update (too late)
```

If two requests both run step 1 before either reaches step 3, both pass the check and the balance goes up twice.

```http
POST /redeem HTTP/1.1
Host: shop.example.test
Content-Type: application/x-www-form-urlencoded
Cookie: session=...

code=WELCOME10
```

## Worked example: proving it in a lab

1. Redeem a coupon once and record the normal result ("applied").
2. In Burp Repeater, place the redeem request in a tab group, duplicate it about 20 times, and choose **Send group in parallel**.
3. Count the "applied" responses and check the balance. More than one success proves the limit can be overrun.
4. Report the number of successes against the intended one. Do not drain real balances; use test coupons you own.

Fix with one atomic statement:

```python
updated = db.execute("UPDATE coupons SET used = true WHERE code = %s AND used = false", [code])
if updated.rowcount == 1:
    user.balance += coupon.value        # only the winner of the update gets here
```

## Attack scenarios

- Redeeming a gift card or coupon many times.
- Withdrawing more than the balance.
- Bypassing a login or code rate limit by sending all guesses at once.
- Creating multiple accounts with the same unique email.
- Confirming an email or reset token during a half-finished state.

## Common mistakes

- Doing "check then update" in application code without a lock.
- Believing the framework serialises requests for you.
- Only testing one request at a time.

## Defences

- Make the check and update one atomic database operation (unique constraints, conditional updates, `SELECT ... FOR UPDATE`, transactions with the right isolation level).
- Use idempotency keys for payments and one-time actions.
- Enforce rate limits at a layer that counts atomically (for example a counter in a shared store).
- Test critical flows with parallel requests.

## Practical exercises

1. Do the PortSwigger limit-overrun lab.
2. Rewrite the `redeem` function so it is safe, and prove it with a parallel test script against your own app.
3. List five features in an app that rely on "only once".

## Revision questions

1. What is the race window?
2. Why do check-then-update patterns fail under concurrency?
3. How does a single-packet attack reduce timing noise?
4. What does making an operation atomic mean?
5. Which application features are most at risk?
