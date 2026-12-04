---
{
  "domain": "b6-api-security",
  "subject": "API protections",
  "title": "Rate limiting",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 201,
  "prerequisites": [
    "apis"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-authentication",
    "authentication-vulnerabilities",
    "race-conditions",
    "api-gateway-security",
    "ddos",
    "graphql"
  ],
  "written": true,
  "commands": [
    "curl",
    "ffuf"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "application-security-engineer",
    "web-application-penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API4 Unrestricted Resource Consumption",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/",
      "kind": "official"
    },
    {
      "title": "RFC 6585: Additional HTTP Status Codes (429 Too Many Requests)",
      "url": "https://www.rfc-editor.org/rfc/rfc6585",
      "kind": "standard"
    },
    {
      "title": "PortSwigger: Vulnerabilities in password-based login (brute-force protection)",
      "url": "https://portswigger.net/web-security/authentication/password-based",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A rate limit is a **bouncer counting how many times you come through the door**. Five login attempts a minute is normal. Five thousand is a robot. Without limits, an attacker can guess passwords and one-time codes, scrape the whole database, send thousands of SMS messages at the company's expense, or simply overload the server.

## Definition

Rate limiting restricts how many requests (or how much of a resource) a client may consume in a time window, identified by user, token, API key, IP address or another key. Missing or weak limits are part of **API4: Unrestricted Resource Consumption** in the OWASP API Security Top 10 (2023). The standard response when a limit is hit is `429 Too Many Requests`, often with a `Retry-After` header.

## Why it matters

- **Security**: stops brute force, credential stuffing, OTP guessing and enumeration.
- **Cost**: SMS, email, AI and third-party API calls cost money per request.
- **Availability**: protects servers and databases from overload.
- **Abuse of business flows**: limits bots buying all tickets or claiming all coupons (related to API6 in the 2023 list).

## Core concepts

- **Algorithms**: fixed window, sliding window, token bucket, leaky bucket.
- **Keys**: per user account, per token, per API key, per IP, per device. Good systems combine several.
- **Scope**: global limits plus tighter limits on sensitive endpoints (login, OTP, password reset, signup, search, export).
- **Resource limits**: payload size, page size, file size, query complexity, execution time, not only request counts.
- **Headers**: `429`, `Retry-After`, and informational headers such as `RateLimit-Remaining` (naming varies).

## How it works

A token bucket in plain terms: each user has a bucket that holds 10 tokens and refills at 1 token per second. Each request removes a token. Empty bucket means `429`.

```python
# simplified token bucket, per user
def allow(user_id, now):
    b = buckets.setdefault(user_id, {"tokens": 10, "ts": now})
    b["tokens"] = min(10, b["tokens"] + (now - b["ts"]) * 1.0)   # refill 1/sec
    b["ts"] = now
    if b["tokens"] >= 1:
        b["tokens"] -= 1
        return True
    return False
```

In production this lives in a gateway or shared store (such as Redis) so every server instance sees the same counts.

## Worked example: testing an OTP endpoint in a lab

1. Request a one-time code for your own test account.
2. Send `POST /api/verify-otp {"code":"000000"}` to Burp Intruder and run 100 wrong codes slowly (within the lab's rules).
3. Watch for `429`, lockout, or a change in response. If all 100 are processed, a 6-digit code (one million options) is guessable.
4. Check bypasses: does adding `X-Forwarded-For: 10.0.0.1` reset the counter? Does the counter reset when you request a new code? Can you send many codes in one JSON array or one GraphQL batched request?
5. Report what was limited, by which key, and how it was bypassed.

## Attack scenarios

- Brute-forcing passwords, PINs or OTP codes.
- Credential stuffing from many IP addresses (per-IP limits alone fail).
- Bypassing limits by spoofing `X-Forwarded-For` when the server trusts it.
- Batching: many operations in one request (GraphQL aliases, JSON arrays).
- Requesting `?limit=100000` to dump data or exhaust memory.
- SMS or email bombing through "resend code" endpoints, costing money.

## Common mistakes

- Limiting by IP only, or trusting client-supplied IP headers.
- Counting HTTP requests instead of operations.
- Limits that reset when a new code or session is requested.
- No maximum page size or upload size.

## Defences

- Apply layered limits: per account, per token, per IP and globally, with tighter limits on sensitive actions.
- Count operations (including batch items) and enforce maximum page, payload and query sizes.
- Take the client IP only from trusted proxies.
- Use progressive delays, CAPTCHAs or step-up checks after repeated failures, without enabling account-lockout abuse.
- Monitor and alert on spikes, and set spending caps on paid third-party services.

## Practical exercises

1. Complete the PortSwigger labs on broken brute-force protection, including the one using `X-Forwarded-For`.
2. Write out how a fixed-window limit can allow double the rate at a window boundary.
3. For one of your own APIs, list every endpoint that costs money or reveals whether an account exists, and propose a limit for each.

## Revision questions

1. Which status code signals "too many requests", and which header can tell the client when to retry?
2. Why is limiting only by IP address weak?
3. How can GraphQL aliases or batch requests bypass a rate limit?
4. Name three resource limits besides request count.
5. Which endpoints deserve the strictest limits, and why?
