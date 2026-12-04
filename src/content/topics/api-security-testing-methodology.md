---
{
  "domain": "b6-api-security",
  "subject": "API testing",
  "title": "API security testing methodology",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 205,
  "prerequisites": [
    "api-testing"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-testing",
    "api-discovery",
    "api-inventory",
    "object-level-authorization",
    "function-level-authorization",
    "mass-assignment",
    "rate-limiting",
    "reporting",
    "scope-and-authorization"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq",
    "ffuf",
    "postman",
    "nuclei"
  ],
  "tools": [
    "burp-suite",
    "ffuf"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023)",
      "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
      "kind": "official"
    },
    {
      "title": "OWASP Web Security Testing Guide",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "PortSwigger: API testing",
      "url": "https://portswigger.net/web-security/api-testing",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A methodology is your **checklist and order of work**, so you test every API the same thorough way and do not forget the boring parts that hold the critical bugs. It turns "poke around and hope" into a repeatable process you can explain in an interview and show in a report.

## Definition

An API security testing methodology is a structured, repeatable sequence of phases (scoping, discovery, authentication analysis, authorization testing, input and logic testing, configuration review, reporting and retesting) mapped to a recognised risk list such as the OWASP API Security Top 10 (2023).

## Why it matters

- Coverage: every endpoint gets every relevant test.
- Consistency: results can be compared between tests and testers.
- Credibility: clients, managers and interviewers trust a tester who can name the process.
- It matches the five-stage pipeline on your portfolio: recon, enumeration and hypothesis, exploitation and chaining, whitebox verification, reporting.

## Core concepts

1. **Scope and rules**: hosts, versions, accounts, rate limits, forbidden actions, contact person, written authorisation.
2. **Discovery and mapping**: endpoints, methods, parameters, specs, versions, environments.
3. **Authentication**: how tokens are issued, validated, expired and revoked.
4. **Authorization**: object, property and function level with multiple accounts and roles.
5. **Input handling**: injection, type confusion, size limits, parsers (JSON, XML, multipart).
6. **Business logic and resource use**: flows, limits, race conditions, abuse of costly features.
7. **Configuration**: TLS, CORS, headers, errors, debug endpoints, old versions.
8. **Reporting and retest**: evidence, impact, fix, then verify the fix.

## How it works

A checklist mapped to the OWASP API Security Top 10 (2023):

| OWASP item | Test |
|---|---|
| API1 Object level authz | Swap IDs between two users on every method |
| API2 Authentication | Missing/expired/forged tokens, brute force on login and OTP |
| API3 Property level authz | Hidden fields in responses; extra fields in writes |
| API4 Resource consumption | Rate limits, page size, payload size, batching |
| API5 Function level authz | Admin operations with user tokens; method switching |
| API6 Sensitive business flows | Automate purchase, signup, coupon or booking flows |
| API7 SSRF | URL parameters (webhooks, imports, image fetch) to internal addresses |
| API8 Misconfiguration | CORS, TLS, verbose errors, default endpoints, headers |
| API9 Inventory | Old versions, beta hosts, undocumented endpoints |
| API10 Unsafe consumption | How the API trusts data from third-party APIs it calls |

## Worked example: one finding through all stages

1. **Recon**: JavaScript bundle reveals `GET /api/v1/invoices/{id}` while the app uses `/v2/`.
2. **Hypothesis**: v1 may lack the ownership check added to v2.
3. **Exploit (minimal)**: user B requests user A's invoice on v1 and receives it. Two test accounts only, one record viewed.
4. **Chain**: invoice responses include `email` and `address`, so IDs 1 to N would expose all customers (property-level and inventory issues stack on top of BOLA).
5. **Whitebox view** (if source is available): v1 handler calls `Invoice.findById(id)` without tenant scope.
6. **Report**: title, severity, affected endpoint, steps, request and response, impact in business terms, fix (scoped query, retire v1), and retest result.

## Attack scenarios

The methodology exists to find the same scenarios covered on the individual pages: BOLA, broken authentication, mass assignment, excessive data exposure, missing rate limits, BFLA, SSRF, misconfiguration and forgotten versions. Its value is that each one is tested deliberately rather than by chance.

## Common mistakes

- Skipping scoping, then testing a host that is out of scope.
- Spending all the time on injection and none on authorization.
- Destructive tests (deleting real data, mass requests) without permission.
- Reports with "SQL error seen" but no impact or fix.

## Defences

For organisations: test APIs against this methodology before release and after major changes, feed findings back into secure design and automated tests, keep an accurate inventory, and retest every fix.

## Practical exercises

1. Turn the OWASP table above into a personal checklist in your report template.
2. Apply the full methodology to one deliberately vulnerable API in your lab and write a short report.
3. Practise explaining the eight phases out loud in two minutes, as you would in an interview.

## Revision questions

1. What must be agreed in writing before an API test starts?
2. List the ten OWASP API Security Top 10 (2023) categories.
3. Why should authorization testing get a large share of test time?
4. What does a complete finding in a report contain?
5. How does this methodology map to the five-stage pipeline on your portfolio?
