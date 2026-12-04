---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "GraphQL vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 188,
  "prerequisites": [
    "graphql"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "broken-access-control",
    "bola",
    "json",
    "http",
    "graphql",
    "api-authorization",
    "rate-limiting",
    "idor"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl",
    "jq"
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
      "title": "PortSwigger Web Security Academy: GraphQL API vulnerabilities",
      "url": "https://portswigger.net/web-security/graphql",
      "kind": "tutorial"
    },
    {
      "title": "OWASP GraphQL Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-285: Improper Authorization",
      "url": "https://cwe.mitre.org/data/definitions/285.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: GraphQL",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

GraphQL APIs expose one endpoint where the client asks for exactly the data it wants. That flexibility is also the risk: the server must check permissions on *every field* a client might ask for, rate-limit queries that can be nested or batched enormously, and avoid leaking its whole schema. GraphQL vulnerabilities are the places that flexibility outran the controls.

Analogy: a buffet where you fill your own plate from one counter. Convenient — but if the staff do not watch each dish, you help yourself to the kitchen's private stock, take a thousand servings at once, or read the full recipe book left on the counter.

## Definition

GraphQL vulnerabilities are security weaknesses specific to GraphQL APIs: broken object/field authorization, introspection exposure, denial of service via deep/complex or batched queries, rate-limit bypass via aliases/batching, and injection through arguments. Many map to CWE-285 (authorization) and general injection/DoS classes.

## Why it matters

- GraphQL is common in modern apps, and its per-field model means access-control bugs (the top API risk) appear in new shapes.
- Alias/batch tricks can bypass rate limits — enabling brute force and OTP guessing at scale.
- Introspection can hand an attacker the full map of hidden operations.

## Mental model

> **In REST, authorization is per endpoint; in GraphQL, it must be per *resolver/field*, because one query touches many objects and fields. Every GraphQL bug is a place where a field, an operation, a query's size, or the schema itself was not properly controlled.**

Four areas to probe:

1. **Authorization** per field/object (BOLA/BFLA in GraphQL clothing).
2. **Introspection & info exposure** (is the schema readable? do errors leak field names?).
3. **Resource control** (depth/complexity limits; alias/batch abuse of rate limits).
4. **Injection** through arguments passed unsafely to back ends.

## Core concepts

- **Resolver**: the server function that fetches each field; authorization must live here or in a shared layer.
- **Introspection**: a built-in query returning the schema; useful in dev, often should be disabled in prod.
- **Aliases**: requesting the same field many times under different names in one request — a rate-limit bypass.
- **Batching**: sending many operations in one HTTP request — also bypasses per-request limits.
- **Depth/complexity**: nested relationships can make one query extremely expensive (DoS).
- **Suggestions/errors**: "did you mean …" and verbose errors can leak schema even with introspection off.

## How it works

A client sends a query to the single GraphQL endpoint; the server runs resolvers for each requested field. Vulnerabilities appear when: a resolver returns data the user is not authorised for (change an id/argument → another user's object, or read a sensitive field); introspection or error suggestions reveal hidden operations; a query uses aliases/batching to perform many actions in one request (defeating rate limits on, say, login/OTP); a deeply nested query exhausts resources; or an argument is passed unsafely to a database (injection). You test by mapping the schema (introspection if available, else suggestions), then probing authorization, limits, and injection per the OWASP GraphQL cheat sheet.

## Deep dive

### Authorization must be per resolver, not per endpoint
The single endpoint tempts developers to check "is the user logged in?" once. But one query can request many objects and fields, so the check must run **per field/object** in resolvers or a shared policy layer. This is why GraphQL re-expresses BOLA/BFLA: change an object id in an argument (horizontal) or request an admin-only mutation (vertical), and if the resolver does not check, you win. Treat the IDOR/BOLA and access-control reasoning as directly applicable.

### Aliases and batching are the rate-limit killers
Per-request rate limiting assumes one action per request. GraphQL breaks that: with **aliases** you can call the same mutation (e.g. `login`, `verifyOtp`) hundreds of times in one request under different names; with **batching** you can send many operations together. Either can turn a protected login/OTP into an unthrottled brute force. The fix is limiting by *operation* and capping alias/batch counts — a subtlety unique to GraphQL.

### Introspection and suggestions leak the map
Introspection returns the whole schema, including hidden admin mutations. Disabling it helps, but field **suggestions** in error messages ("Did you mean `deleteUser`?") can still leak names. So "introspection off" is necessary but not sufficient; error verbosity matters too.

### Expensive queries are a DoS vector
Because clients choose the shape, deeply nested or highly connected queries can force huge amounts of work. Depth limits, complexity analysis, and timeouts are GraphQL-specific defences you should know.

## Worked example

On PortSwigger's GraphQL labs:

1. Map the schema: try introspection; if disabled, use suggestions/errors to discover fields and mutations.
2. Authorization: change an object id/argument to another user's and look for BOLA; try admin-only mutations as a normal user (BFLA).
3. Rate-limit bypass: use aliases/batching to repeat a sensitive operation many times in one request.
4. Note which control (authz, introspection, limits) failed.

## Attack scenarios

- Reading/modifying other users' objects (BOLA) or calling privileged mutations (BFLA).
- Brute-forcing login/OTP via aliased/batched operations despite rate limits.
- Mapping hidden admin functionality via introspection/suggestions.
- Denial of service via deep/complex queries.
- Injection where arguments reach a database unsafely.

## Whitebox: source to sink

Vulnerable (resolver returns an object without an ownership check):

```javascript
// SINK: resolver fetches by client arg, no authz
user: (_, { id }, ctx) => db.users.findById(id)   // any user
```

Safer (authorize per resolver; limit operations; disable introspection in prod):

```javascript
user: (_, { id }, ctx) => {
  if (!ctx.user) throw new AuthError();
  if (id !== ctx.user.id && !ctx.user.isAdmin) throw new ForbiddenError(); // per-field authz
  return db.users.findById(id);
}
// plus: depth/complexity limits, rate-limit by operation, cap aliases/batch, introspection off in prod
```

In review, confirm each resolver enforces authorization, introspection is disabled in production, rate limits count operations (not requests), and depth/complexity are bounded.

## Common mistakes

- **Testers**: not trying aliases/batching for rate-limit bypass; giving up when introspection is off (try suggestions).
- **Developers**: authorizing at the endpoint not the resolver; leaving introspection/suggestions on in prod; rate-limiting by HTTP request; no depth/complexity limits.

## Defences

1. **Per-resolver/field authorization** (or a shared policy layer); enforce object and operation permissions.
2. **Disable introspection and field suggestions in production.**
3. **Rate-limit by operation**, and **cap alias count, batch size, query depth and complexity**; set timeouts.
4. **Validate arguments** and use parameterised back-end queries.

## Practise this (labs, in order)

1. **PortSwigger — all GraphQL labs** (access control, introspection, alias-based brute force): https://portswigger.net/web-security/graphql
2. **OWASP GraphQL Cheat Sheet** for the defence checklist: https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html
3. **HackTricks — GraphQL** for enumeration and attack tips: https://book.hacktricks.wiki/

## Chains

- **GraphQL BOLA → mass data exposure** (combine with IDOR/BOLA).
- **Alias/batch rate-limit bypass → OTP/login brute force → account takeover** (combine with authentication).
- **Introspection → discover admin mutation → BFLA → privilege escalation**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"GraphQL"** — note whether the bug was authz, introspection, or rate-limit bypass: https://hackerone.com/hacktivity

## Interview questions

1. Why must GraphQL authorization be per resolver, not per endpoint?
2. How do aliases and batching bypass rate limits?
3. Is disabling introspection sufficient to hide the schema? Why or why not?
4. How can a single query cause denial of service?
5. How does BOLA appear in GraphQL?

## Revision questions

1. GraphQL exposes how many endpoints, typically?
2. Where must authorization checks live?
3. Name two ways to bypass per-request rate limits in GraphQL.
4. What leaks the schema besides introspection?
5. Name two resource-control defences.
