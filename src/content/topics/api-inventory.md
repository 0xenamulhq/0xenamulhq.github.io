---
{
  "domain": "b6-api-security",
  "subject": "API foundations",
  "title": "API inventory",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 192,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-discovery",
    "api-gateway-security",
    "rest-architecture",
    "api-security-testing-methodology"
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
    "api-security-specialist",
    "application-security-engineer",
    "product-security-engineer"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API9 Improper Inventory Management",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa9-improper-inventory-management/",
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

You cannot protect what you do not know you have. An **API inventory** is the organisation's list of every API it runs: what it does, who owns it, which version, where it is hosted, what data it touches. Without it, old test servers and forgotten `v1` endpoints keep running with no patches and no monitoring, like unlocked side doors nobody remembers building.

## Definition

API inventory management is the practice of keeping an accurate, current record of all APIs, their versions, environments, hosts, owners, data sensitivity and exposure (public, partner, internal). OWASP lists poor inventory as **API9: Improper Inventory Management** in the API Security Top 10 (2023).

## Why it matters

- Attackers do not care which API is "official". They use whichever one is weakest, often a **shadow API** (never documented) or **zombie API** (should have been retired).
- Patches and new controls are applied to the APIs teams remember. The forgotten ones fall behind.
- For a tester, inventory gaps are findings in themselves, and old versions are a reliable source of bugs.

## Core concepts

- **Shadow API**: running but undocumented, often created by one team for a quick feature.
- **Zombie API**: deprecated but still reachable, such as `/api/v1/` after `v3` shipped.
- **Environments**: production, staging, development, beta. Non-production often has weaker authentication but **real data**.
- **Data flow**: which third parties receive data through the API.
- **Ownership**: a named team responsible for each API.
- **Specification files**: OpenAPI/Swagger or GraphQL schemas that can feed the inventory automatically.

## How it works

A useful inventory entry:

| Field | Example |
|---|---|
| Name | Orders API |
| Versions live | v2 (current), v1 (deprecated, retire by 2027-03) |
| Hosts | api.shop.example.test, beta-api.shop.example.test |
| Exposure | public (mobile app) |
| Auth | OAuth 2.0 bearer tokens |
| Data | names, addresses, order history (personal data) |
| Owner | Checkout team |
| Spec | /docs/orders-v2.yaml |

Teams build and maintain it by combining sources: API gateway configuration, OpenAPI files in code repositories, DNS records, cloud load balancers, and traffic logs that reveal endpoints nobody documented.

## Worked example: spotting a zombie version

During a test of `api.shop.example.test/v2/orders/1001` you notice that `v2` returns `403` for other users' orders. You try:

```bash
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer $TOKEN" https://api.shop.example.test/v1/orders/1002
```

It returns `200` with another customer's order. The bug was fixed in `v2` but `v1` was never retired or patched. The finding is both the BOLA and the inventory failure that let `v1` stay online.

## Attack scenarios

- Calling deprecated versions that lack newer authorization fixes.
- Finding staging or beta hosts through DNS or certificate transparency and using their weaker controls on real data.
- Abusing an undocumented debug or export endpoint.
- Third-party integrations receiving more data than anyone realised.

## Common mistakes

- Treating documentation as the inventory, when documentation only lists what someone remembered to write.
- Deprecating a version in announcements but leaving it reachable.
- Copying production data into test environments.

## Defences

- Generate the inventory from real sources (gateway, specs, traffic), not memory, and review it regularly.
- Give every API an owner, a data-sensitivity label and a retirement date for old versions.
- Route all APIs through a gateway so unknown endpoints stand out.
- Apply the same security controls to every environment that holds real data, or use synthetic data.
- Retire old versions properly: remove the route, not just the documentation.

## Practical exercises

1. For a lab app, build an inventory table of every endpoint you can see in Burp's site map.
2. Try each discovered endpoint with `v1`, `v2` and `v3` in the path and record differences.
3. Write one paragraph explaining to a manager why a forgotten `v1` is a business risk.

## Revision questions

1. What is the difference between a shadow API and a zombie API?
2. Why are non-production environments risky if they hold real data?
3. Name three sources an organisation can use to build an accurate API inventory.
4. Which OWASP API Top 10 (2023) item covers inventory problems?
5. During a test, how can you check whether old API versions are still reachable?
