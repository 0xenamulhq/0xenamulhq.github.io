---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "API keys",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 196,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-authentication",
    "secrets-management",
    "rate-limiting",
    "access-tokens"
  ],
  "written": true,
  "commands": [
    "curl",
    "grep"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "application-security-engineer",
    "devsecops-engineer"
  ],
  "references": [
    {
      "title": "OWASP Secrets Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "OWASP REST Security Cheat Sheet: API Keys",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-798: Use of Hard-coded Credentials",
      "url": "https://cwe.mitre.org/data/definitions/798.html",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

An API key is a long random string that a service gives to a **project or application**, like a membership card for a company rather than a person. The API uses it to know which customer is calling, to count usage and to apply limits. The trouble starts when people treat it like a password for a user, or leave it lying around in code where anyone can copy it.

## Definition

An API key is a static secret (or semi-secret) identifier issued to a client application and sent with each request, usually in a header such as `X-API-Key` or `Authorization`. It mainly identifies the calling project for access, billing and rate limiting. On its own it does not prove which human user is acting.

## Why it matters

- Leaked keys are one of the most common cloud and SaaS security incidents. Keys pushed to public GitHub repositories are found by automated scanners within minutes.
- A leaked key for a paid service (maps, AI, SMS, email) can run up large bills or be used to send spam in the victim's name.
- A leaked **secret** key for an admin or payment API can expose data or move money.

## Core concepts

- **Publishable vs secret keys**: some services issue a public key meant for browsers (heavily restricted) and a secret key that must stay on the server.
- **Scopes and restrictions**: limiting a key to certain APIs, actions, IP addresses, referrers or app identifiers.
- **Rotation**: replacing a key regularly and immediately after exposure.
- **Storage**: environment variables or a secrets manager, never source code.
- **Static vs short-lived**: keys usually do not expire. Tokens do. That makes keys riskier to leak.

## How it works

```http
GET /v1/geocode?q=Dhaka HTTP/1.1
Host: api.maps.example.test
X-API-Key: sk_live_4f9a2c7e81b34d...
```

Server side:

1. Look up the key (stored as a hash, like a password).
2. Find the project, its allowed APIs, quotas and restrictions.
3. Check the restrictions (allowed IP, referrer, scope).
4. Count the call for rate limiting and billing.

Keeping a key out of code in a small Python service:

```python
import os
API_KEY = os.environ["MAPS_API_KEY"]   # set by the deployment, not committed to git
```

## Worked example: finding a leaked key (on your own project)

1. Search your own repositories and history for key patterns:

```bash
git log -p | grep -nE "(api[_-]?key|secret|sk_live_|AKIA[0-9A-Z]{16})" | head
```

2. Tools such as Gitleaks (in the Command Library) do this properly with many rules.
3. In a front-end bundle, search for `key=` or `apiKey`. A key there is public by definition, so it must be a restricted publishable key.
4. If you find a real secret: **rotate it first**, then remove it from history. Deleting the line from the latest commit is not enough, because history keeps it.

## Attack scenarios

- Keys committed to public repositories or pasted in forums and tickets.
- Secret keys embedded in mobile apps or JavaScript and extracted by anyone.
- Unrestricted keys reused for any API on the account.
- Keys passed in URLs and then stored in logs, browser history and proxy logs.
- Treating a key as user authentication, so anyone with the app's key acts as any user.

## Common mistakes

- One key shared by every environment and every developer.
- No expiry or rotation process.
- Removing a leaked key from code without revoking it.

## Defences

- Keep secret keys on the server only, in a secrets manager or environment variables.
- Restrict each key to the minimum APIs, actions and sources it needs.
- Rotate keys regularly and revoke immediately on exposure.
- Scan commits for secrets before they are pushed (pre-commit hooks, CI scanning).
- Use real user authentication (OAuth tokens) where you need to know which person is acting.
- Store keys hashed on the server side and send them only in headers over HTTPS.

## Practical exercises

1. Run a secrets scanner (such as Gitleaks) on one of your own repositories and review every hit.
2. Create a free API key on a service you use and explore its restriction settings. Write which restrictions you would apply.
3. Explain the difference between a publishable key and a secret key in two sentences.

## Revision questions

1. What does an API key identify, and what does it not prove?
2. Why is deleting a leaked key from the latest commit not enough?
3. Name three restrictions you can usually place on an API key.
4. Why are API keys riskier to leak than short-lived tokens?
5. Where should a server application read its API keys from?
