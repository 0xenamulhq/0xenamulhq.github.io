---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "BOLA",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 167,
  "prerequisites": [
    "idor",
    "rest-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "idor",
    "broken-access-control",
    "graphql-vulnerabilities",
    "authorization",
    "object-level-authorization",
    "api-authorization",
    "function-level-authorization"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl",
    "ffuf"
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
      "title": "OWASP API Security Top 10 (2023): API1 Broken Object Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy: Access control (and API testing)",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: IDOR / BOLA",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep",
  "labs": [
    "portswigger-access-control-and-idor"
  ]
}
---
## In plain words

BOLA is IDOR's name in the API world. An API endpoint takes an object ID and returns or changes that object; if it only checks that you are authenticated and not that the object is *yours*, you change the ID and get someone else's. Because APIs are built to be called by programs and expose IDs everywhere, BOLA is the **number one API vulnerability**.

Analogy: same coat-check as IDOR, but now it is a drive-through window handing coats to cars by ticket number, all day, very fast. Automation makes the missing check even more damaging.

## Definition

BOLA (Broken Object Level Authorization) is the API-context failure to verify that an authenticated caller is authorised for the specific object referenced by an identifier in the request. It is OWASP **API1:2023**, the top API risk, and maps to CWE-639. It is the same core flaw as IDOR; this page focuses on the API angle.

## Why it matters

- It is the **most common and most impactful API bug**, behind many large data exposures.
- Modern apps are API-first, so this is where the data (and the bounties) are.
- The test is cheap for an attacker (change an ID, script it), so impact scales fast.

## Mental model

> **Every object ID an API accepts is a promise the server must keep: "only the owner, or an authorised party, may touch this object." BOLA is every endpoint that breaks the promise. On APIs the IDs are abundant and automatable, so find them and swap them, at scale.**

Same three moves as IDOR, in an API context:

1. **Find object IDs** in paths, query, body, and especially nested/related resources (`/users/{id}/cards/{cardId}`).
2. **Swap** to another user's ID across every method and every version (`/v1`, `/v2`).
3. **Confirm** the ownership check is missing.

## Core concepts

- **Object-level authorization**: the check that must run per object (see that page for the defensive detail).
- **Horizontal scope**: BOLA is horizontal (another user's object); function-level (BFLA) is vertical.
- **Nested and related objects**: `/projects/{p}/files/{f}` must verify both the parent and that the child belongs to it.
- **Mass assignment / property-level (API3)**: a cousin bug about *fields*; BOLA is about *objects*.
- **Automation**: scripts iterate IDs quickly, so BOLA often means full-dataset exposure.

## How it works

The API authenticates the caller (valid token) and then fetches the object named by the ID without checking ownership. Swap the ID for another user's and the object comes back. With sequential or leakable IDs, a short script retrieves everyone's objects. You confirm in a lab with two accounts, replaying A's object requests with B's token (Autorize automates this), across methods and API versions. The fix is identical to IDOR's: load objects scoped to the caller.

## Deep dive

### Why BOLA dominates the API Top 10
APIs expose object references directly and are designed for programmatic access, so the "change the ID" attack costs nothing and automates perfectly. Meanwhile authorization logic is easy to forget on a new endpoint or a new version. The result is that BOLA is both the most common and among the highest-impact API findings — which is why OWASP ranks it #1 and why it is a bounty staple.

### Old versions and nested resources are goldmines
Two BOLA hotspots: (1) **deprecated versions** (`/v1`) that lack the ownership check added in `/v2`; always test every version you can find. (2) **Nested/related resources**, where the app checks the top-level object but not the child (`/orders/{mine}/items/{notMine}`), or vice versa. Thorough BOLA testing walks every relationship.

### Scanners can't, humans can
A scanner does not know who *should* own object 1002, so automated tools largely miss BOLA. This is exactly why it is a high-value manual-testing skill and a reliable bounty source: the work rewards a human who sets up two accounts and reasons about ownership.

### Showing impact responsibly
As with IDOR, demonstrate the pattern with your own/test objects and a small sample, and describe the scale. Do not actually exfiltrate real users' data to "prove" it.

## Worked example

On PortSwigger's access-control/API labs:

1. Map the API with two accounts; list every endpoint that takes an object ID (including nested ones).
2. Replay A's requests with B's token across GET/PUT/PATCH/DELETE and across `/v1`, `/v2`.
3. Use Autorize to automate the cross-user replay and flag successes.
4. Record endpoint, ID location, method, version, and read-vs-write impact.

## Attack scenarios

- Reading or modifying any user's objects by changing the ID.
- Harvesting a whole dataset by iterating sequential IDs.
- Reaching a child object through a parent you own (or vice versa).
- Using a forgotten `/v1` that lacks the ownership check.

## Whitebox: source to sink

Vulnerable (API handler trusts the ID, checks only auth):

```javascript
app.get('/api/v2/cards/:id', requireAuth, async (req, res) => {
  const card = await Card.findById(req.params.id);   // any card
  res.json(card);
});
```

Safer (scoped query ties object to the authenticated user):

```javascript
app.get('/api/v2/cards/:id', requireAuth, async (req, res) => {
  const card = await Card.findOne({ _id: req.params.id, ownerId: req.user.id });
  if (!card) return res.sendStatus(404);
  res.json(card);
});
```

In review, confirm every object-by-ID handler enforces ownership via a scoped query or a central policy, for every version and nested relationship.

## Common mistakes

- **Testers**: testing one account; one version; top-level objects only.
- **Developers**: checking auth not ownership; per-endpoint checks that new routes/versions miss; trusting UUIDs; checking the parent but not the child.

## Defences

1. **Enforce object-level authorization on every request**, via scoped queries or a central policy (see Object-level authorization).
2. **Apply it to every version and nested resource**; retire old versions.
3. **Automated cross-user tests** in CI.
4. **Do not rely on unguessable IDs**; monitor for sequential-ID access.

## Practise this (labs, in order)

1. **PortSwigger — access control & IDOR labs** (the API-style ones), with **Autorize**: https://portswigger.net/web-security/access-control
2. Practise on a deliberately vulnerable API you run (e.g. OWASP crAPI) to feel BOLA at API scale.
3. **HackTricks — IDOR/BOLA** for API-specific tips: https://book.hacktricks.wiki/

## Chains

- **BOLA → mass data exposure** (the dominant API breach pattern).
- **BOLA on a token/credential object → account takeover**.
- **BOLA + BFLA (function-level) → full account/admin compromise**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weaknesses **IDOR / Broken Access Control** on APIs — study how changing one ID exposed data at scale: https://hackerone.com/hacktivity

## Interview questions

1. What is BOLA, and how does it relate to IDOR and the OWASP API Top 10?
2. Why is BOLA the #1 API risk?
3. Why do scanners struggle with it?
4. Name two BOLA hotspots (hint: versions, relationships).
5. What is the code-level fix?

## Revision questions

1. BOLA is the API name for which web bug?
2. Which OWASP API Top 10 item is it?
3. Why do APIs make this especially dangerous?
4. What two places are BOLA hotspots?
5. What is the robust fix?
