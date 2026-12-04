---
{
  "domain": "b6-api-security",
  "subject": "API testing",
  "title": "API testing",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 204,
  "prerequisites": [
    "rest-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-security-testing-methodology",
    "api-discovery",
    "rest-architecture",
    "graphql",
    "api-authentication",
    "api-authorization"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq",
    "http",
    "postman",
    "owasp-zap",
    "nuclei"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "application-security-engineer"
  ],
  "references": [
    {
      "title": "PortSwigger: API testing",
      "url": "https://portswigger.net/web-security/api-testing",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Web Security Testing Guide",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "OWASP API Security Project",
      "url": "https://owasp.org/www-project-api-security/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

API testing means **talking to the API directly instead of through the app's buttons**. The app only sends the requests its designers planned. You send the requests an attacker would: other IDs, other methods, missing tokens, extra fields, strange values. This page covers the tools and hands-on skills. The methodology page puts them into an ordered process.

## Definition

API security testing is the hands-on evaluation of an API's endpoints, authentication, authorization, input handling, business logic and configuration by crafting and replaying requests, using intercepting proxies, HTTP clients, scripts and scanners, within an authorised scope.

## Why it matters

Most modern applications are an API with a thin front end. Testing only through the UI misses hidden endpoints, unchecked methods and fields the UI never sends. Employers hiring web and API testers expect you to be fluent with Burp, curl and a collection tool such as Postman.

## Core concepts

- **Intercepting proxy** (Burp Suite, OWASP ZAP): see, modify and replay every request.
- **HTTP clients** (curl, HTTPie, Postman): build requests from scratch and script them.
- **Specs as test input**: import OpenAPI or GraphQL schemas to generate a request for every operation.
- **Two-account testing**: always test with at least two users (and two roles if possible).
- **Automation vs manual**: scanners find known patterns (missing headers, injection signatures). Humans find authorization and logic flaws.
- **Evidence**: save the exact request and response that prove each finding.

## How it works

The core toolkit in action:

```bash
# Read a resource and pretty-print the JSON
curl -s -H "Authorization: Bearer $A" https://api.example.test/v2/orders/1001 | jq

# Same with HTTPie (readable syntax)
http GET https://api.example.test/v2/orders/1001 "Authorization:Bearer $A"

# Replay as user B (authorization test)
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer $B" https://api.example.test/v2/orders/1001

# Try other methods on the same path
for m in GET PUT PATCH DELETE OPTIONS; do
  printf "%s " $m; curl -s -o /dev/null -w "%{http_code}\n" -X $m -H "Authorization: Bearer $B" https://api.example.test/v2/orders/1001
done
```

In Burp: send interesting requests to **Repeater** for manual edits, **Intruder** for controlled lists of values, and use the **Autorize** extension to replay all traffic with a second user's token automatically.

## Worked example: a one-hour API test plan for a lab

| Time | Task | Tool |
|---|---|---|
| 0-10 min | Use every feature as user A and B with Burp on | Browser + Burp |
| 10-20 | Collect endpoints, import any OpenAPI spec | Burp site map, Postman |
| 20-35 | Swap tokens A↔B on every request with an ID | Repeater, Autorize |
| 35-45 | Remove token; try other methods and `/v1/` | Repeater, curl loop |
| 45-55 | Add extra fields (`role`, `price`), bad types, huge values | Repeater |
| 55-60 | Write down findings with request/response evidence | Notes |

## Attack scenarios

API tests target the OWASP API Security Top 10 (2023) categories: object-level authorization, authentication, property-level authorization (data exposure and mass assignment), resource consumption, function-level authorization, sensitive business flows, SSRF, misconfiguration, inventory and unsafe consumption of third-party APIs. Plus classic injection (SQL, NoSQL, command, XXE) in parameters and bodies.

## Common mistakes

- Running a scanner and stopping there.
- Testing with only one account.
- Forgetting non-JSON content types (XML, form data, multipart) the API may also accept.
- Not saving evidence while testing, then being unable to reproduce.

## Defences

For developers, the matching practices: automated authorization tests for every endpoint, schema validation, contract tests generated from the OpenAPI spec, a DAST scan (such as ZAP) in CI, and periodic manual testing by someone who did not build the API.

## Practical exercises

1. Write a small Bash script that checks one endpoint with tokens A, B and none, and prints the three status codes.
2. Import an OpenAPI file into Postman and send every request once.
3. Complete the PortSwigger API testing labs.
4. Practise on a deliberately vulnerable API you run yourself (for example OWASP crAPI) in your own lab.

## Revision questions

1. Why should API testing use at least two accounts?
2. What kinds of bugs do scanners find well, and what kinds need manual testing?
3. What does the Autorize extension automate?
4. Why import an OpenAPI spec before testing?
5. What should you save as evidence for each finding?
