---
{
  "domain": "b6-api-security",
  "subject": "API foundations",
  "title": "API discovery",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 193,
  "prerequisites": [
    "api-inventory"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-inventory",
    "api-testing",
    "rest-architecture",
    "graphql",
    "subdomain-discovery"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq",
    "ffuf",
    "httpx",
    "grep"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools",
    "ffuf"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP Web Security Testing Guide: Map Application Architecture",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/10-Map_Application_Architecture",
      "kind": "official"
    },
    {
      "title": "PortSwigger: API testing",
      "url": "https://portswigger.net/web-security/api-testing",
      "kind": "tutorial"
    },
    {
      "title": "OWASP API Security Top 10 (2023): API9 Improper Inventory Management",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa9-improper-inventory-management/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

API discovery is the tester's version of inventory: **finding every endpoint, method and parameter an API accepts**, including the ones the app never shows you. The visible app is the tip of the iceberg. The documentation, the JavaScript files, the mobile app and old versions show you the rest.

## Definition

API discovery is the reconnaissance phase of API testing: identifying API hosts, base paths, versions, endpoints, HTTP methods, parameters, data formats and authentication schemes, through passive sources (documentation, code, traffic) and active probing (requests and wordlists), within the authorised scope.

## Why it matters

You can only test what you find. Most serious API bugs sit in endpoints the normal user interface rarely calls: admin functions, export features, old versions, debug routes. Good discovery is often the difference between "no findings" and a critical one.

## Core concepts

- **Passive sources**: browser traffic, JavaScript bundles, mobile app traffic, public docs, OpenAPI/Swagger files, GraphQL introspection, `robots.txt`, archived URLs.
- **Active sources**: requesting common documentation paths, fuzzing paths and parameters with wordlists, trying other methods.
- **Spec files**: `openapi.json`, `swagger.json`, `/v2/api-docs`, `/swagger-ui/`. A spec is a full map.
- **Parameter discovery**: hidden query or JSON parameters such as `debug`, `admin`, `role`.
- **Scope**: discovery must stay within the hosts and paths you are authorised to test.

## How it works

1. **Browse the app with Burp running.** Use every feature as two different users. Burp's site map becomes your first endpoint list.
2. **Read the JavaScript.** Front-end bundles contain route strings:

```bash
curl -s https://app.example.test/static/main.js | grep -oE '"/api/[a-zA-Z0-9_/{}.-]+"' | sort -u
```

3. **Look for documentation and specs:**

```bash
for p in swagger.json openapi.json api-docs v2/api-docs v3/api-docs swagger-ui/ graphql; do
  printf "%s " "$p"; curl -s -o /dev/null -w "%{http_code}\n" "https://api.example.test/$p"
done
```

4. **Fuzz paths carefully** (respecting rate limits and scope):

```bash
ffuf -u https://api.example.test/api/v2/FUZZ -w api-words.txt -mc 200,201,204,301,302,401,403,405 -rate 20
```

A `401`, `403` or `405` still proves the route exists.

5. **Try other methods and versions** on each found path (`OPTIONS`, `PUT`, `DELETE`, `/v1/`).
6. **Discover hidden parameters** with Burp's Param Miner extension or by adding candidate fields (`"isAdmin":true`) and watching for changed behaviour.

## Worked example: a spec file left online

`curl https://api.example.test/v3/api-docs` returns a 2,000-line OpenAPI document. Loading it into Postman or Burp shows 140 operations, while the web app only uses 35. Among the rest: `DELETE /admin/users/{id}` and `GET /reports/export?format=csv`. These go straight to the top of the test plan for function-level and object-level authorization.

## Attack scenarios

- Public OpenAPI/Swagger files revealing admin and internal operations.
- Old versions (`/v1`) still reachable with weaker checks.
- Debug endpoints (`/actuator`, `/debug`, `/metrics`) exposing configuration or secrets.
- Endpoints referenced in mobile apps but missing authentication because "only our app knows the URL".

## Common mistakes

- Testing only what the UI shows.
- Fuzzing aggressively without permission or rate limits, causing outages.
- Ignoring `403` and `405` responses, which confirm that an endpoint exists.

## Defences

- Keep specs and documentation behind authentication when they describe internal operations.
- Never rely on secret URLs. Every endpoint needs authentication and authorization.
- Remove debug and management endpoints from production, or restrict them to internal networks.
- Monitor for requests to unknown routes and for spec-file access.

## Practical exercises

1. Proxy a lab app through Burp, use every feature, and export the site map as an endpoint list.
2. Grep a JavaScript bundle for `/api/` strings and compare the result with the site map.
3. Complete the PortSwigger API testing labs on finding and exploiting unused endpoints.

## Revision questions

1. Name four passive sources of API endpoints.
2. Why does a `405 Method Not Allowed` response still help discovery?
3. Which paths commonly host OpenAPI or Swagger documentation?
4. Why is "nobody knows the URL" not a security control?
5. What must you confirm before fuzzing an API?
