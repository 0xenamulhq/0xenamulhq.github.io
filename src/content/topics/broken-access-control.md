---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Broken Access Control",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 168,
  "prerequisites": [
    "authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authorization",
    "idor",
    "bola",
    "http-methods",
    "jwt",
    "authentication-vulnerabilities",
    "function-level-authorization",
    "object-level-authorization",
    "authentication",
    "business-logic-vulnerabilities"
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
      "title": "PortSwigger Web Security Academy: Access control vulnerabilities",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Top 10 A01:2021 Broken Access Control",
      "url": "https://owasp.org/Top10/A01_2021-Broken_Access_Control/",
      "kind": "official"
    },
    {
      "title": "OWASP Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-284: Improper Access Control",
      "url": "https://cwe.mitre.org/data/definitions/284.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Authorization Testing",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "Hack The Box Academy (web modules)",
      "url": "https://academy.hackthebox.com/",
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

Authentication proves **who you are**. Access control (authorization) decides **what you are allowed to do**. Broken access control is when the app checks who you are but not whether you are allowed to touch this particular thing or use this particular feature. So a normal user asks for someone else's invoice, or calls an admin-only action, and the app simply does it.

Analogy: a hotel checks your ID at the door (authentication) but then every room key opens every room, and the staff never check whether the room is yours (broken authorization). Getting in the building was never the problem.

## Definition

Broken access control (CWE-284; OWASP A01:2021, the top category) is the failure to enforce, on the server, the rules about which authenticated users may perform which actions on which resources. It covers reading or changing other users' data, reaching higher-privilege functions, and bypassing the intended order or limits of a workflow.

## Why it matters

- It is **number one** in the OWASP Top 10 and the single most common serious finding in real web assessments.
- Scanners are poor at it, because a tool does not know who *should* own what, so it is a skill where a thoughtful human tester beats automation. That makes it high value for your career.
- Impact is usually direct and high: read all customers' data, act as any user, become an admin.

## Mental model

> **For every request, the server must independently answer: is *this* identity allowed to do *this action* on *this specific object*? If any of the three is taken from the client instead of enforced on the server, access control is broken.**

Three questions, and a bug is a missing check on any one:

1. **Identity** — derived from the authenticated session/token on the server, never from a value the client sends (`userId=`, `role=admin`, a header).
2. **Action/function** — is this operation allowed for this role? (Vertical: user reaching admin functions.)
3. **Object** — does this identity have a right to this exact record? (Horizontal: one user reaching another's data — this is IDOR/BOLA.)

Almost every access-control bug is one of these three checks missing, trusted to the client, or enforced only in the UI.

## Core concepts

- **Vertical access control**: rules between privilege levels (user vs admin). Breaking it is **privilege escalation**.
- **Horizontal access control**: rules between users at the same level. Breaking it is **IDOR** (web) / **BOLA** (API).
- **Context-dependent access control**: rules that depend on state or order (you may not change an order after it ships; you may not skip a checkout step).
- **Enforcement point**: access control must live on the **server**, at the resource. Hiding a button in the UI is not access control.
- **Deny by default**: an action with no explicit rule should be refused, not allowed.
- **Direct object reference**: an identifier (number, UUID, filename) the client supplies to name a resource; safe only if the server checks ownership.

## How it works

A user views their own order:

```http
GET /api/orders/1001 HTTP/1.1
Cookie: session=<user A's session>
```

The server knows it is user A (from the session). If it returns order 1001 only after confirming A owns 1001, access control holds. If it returns the order purely because A is logged in, then changing `1001` to `1002` returns user B's order. The identity check passed; the **object** check was missing. That single missing comparison is the whole bug, and it repeats across the OWASP Top 10's number-one category.

Vertical version: a normal user sends a request to an admin function (a different path or a different HTTP method). If the server checks "are you logged in?" but not "are you an admin?", the action runs. The UI never showed the button, but the UI was never the control.

## Deep dive

### The UI is not a security boundary
The most common root cause is enforcing access control by what the interface shows. Hiding a button, greying out a menu, or only linking admin pages to admins all fail instantly against a tester who sends the request directly. Access control is a property of the *server's handling of a request*, and the request can be crafted by hand. Internalising this one sentence prevents most beginner mistakes.

### Identity must come from the server's trust, not the request
A recurring pattern: the app reads `userId` from a parameter, a hidden field, a cookie it set but the client can edit, or a header like `X-User-Id`. All of these are client-controlled. The only trustworthy identity is the one the server derived from the authenticated session or a verified token. When you see the app *telling itself* who the user is via request data, that is almost always a finding.

### Horizontal, vertical and ordering are three different lenses on one picture
IDOR (horizontal) and privilege escalation (vertical) feel like different bugs, but they are the same missing check at different points of the triple (object vs action). Context-dependent flaws add a fourth dimension: *state*. A mature tester runs all three lenses over every feature rather than hunting one pattern.

### Why UUIDs are not access control
Teams sometimes replace numeric IDs with random UUIDs and feel safe because they are "unguessable". But IDs leak: in other responses, emails, logs, shared links, referer headers. Unpredictability raises the cost of *finding* an ID; it does not make it *yours*. The object check is still required.

### Enforcement belongs in one place
Access-control logic scattered across controllers drifts: one endpoint gets the check, a new one forgets it, the REST and GraphQL versions disagree. Experts look for a central authorization layer and treat its absence as a systemic risk, not a per-endpoint bug.

## Worked example

On PortSwigger's access-control labs, practise the method:

1. Create (or use) two accounts. Do everything as user A with Burp recording.
2. For each request that names a resource (an ID in the path, query or body) or performs an action, replay it with user B's session and see whether it still works. Burp's "Autorize" extension automates exactly this.
3. For vertical checks, take an admin request (if you can observe one) and replay it as a normal user; also try changing the HTTP method and guessing admin paths.
4. Record which identity, action and object combination was allowed when it should not have been. That triple is your finding and your report.

## Attack scenarios

- Reading or editing other users' records by changing an identifier (IDOR/BOLA).
- Calling admin functions as a normal user (privilege escalation).
- Skipping steps or limits in a workflow (apply a discount twice, act after a deadline).
- Combining a leaked ID with a missing object check to enumerate every record.

## Whitebox: source to sink

Vulnerable (checks login, not ownership):

```python
@app.get("/api/orders/<int:order_id>")
@login_required
def get_order(order_id):
    order = Order.get(order_id)          # any order, for any logged-in user
    return order.to_json()
```

Fixed (checks the object against the server-derived identity):

```python
@app.get("/api/orders/<int:order_id>")
@login_required
def get_order(order_id):
    order = Order.get(order_id)
    if order is None or order.user_id != current_user.id:   # the missing check
        abort(404)                                          # 404, not 403, to avoid confirming existence
    return order.to_json()
```

For vertical control, the check is on the action (`require_role("admin")`), enforced server-side. In review you look for: identity taken from the request instead of the session; resources fetched by client-supplied ID without an ownership comparison; and admin functions guarded only in the UI or not at all.

## Detection and evidence

- The reliable method is **differential testing**: the same request as two identities, comparing responses. Burp Autorize and manual replay are the tools.
- Logs show one account accessing many sequential IDs, or a low-privilege account hitting admin endpoints.
- For a report, the evidence is two requests (yours and the victim's object) and the responses, using your own test accounts only.

## Common mistakes

- **Testers**: testing with one account; only looking for numeric IDs and missing UUIDs, methods and functions; stopping at the UI.
- **Developers**: enforcing in the front end; trusting client-supplied identity; adding checks endpoint-by-endpoint so new routes miss them; returning `403` (confirms existence) where `404` is safer.

## Defences

1. **Deny by default** and enforce every rule on the server at the resource.
2. **Derive identity from the session/token only**, never from request data.
3. **Check the object**: fetch resources scoped to the current user (`WHERE id = ? AND user_id = ?`), so an unauthorised record is never loaded.
4. **Centralise authorization** so every route goes through one policy, and add tests that call endpoints as the wrong user and expect refusal.
5. **Log and alert** on repeated authorization failures.

## How an expert learns and practises this

1. **Understand** the identity/action/object triple and "the UI is not a boundary" well enough to teach them.
2. **Always test with two accounts**; make it a reflex, not a step you remember.
3. **Reproduce by hand** every PortSwigger access-control lab, then re-run them with the Autorize extension to feel what automation does and does not catch.
4. **Build and break your own** app: the vulnerable Python above, exploited, then fixed with the ownership check.
5. **Read real code** and look specifically for where identity comes from and whether ownership is checked.
6. **Audit your own projects** (SecureVault, Moviemania): list every endpoint and the exact access check it performs.
7. **Explain** it in a five-part note; access control is a favourite interview topic, so practise saying it.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: Access control vulnerabilities** — excellent free labs covering horizontal, vertical and context-dependent cases. Start here.
- **OWASP A01:2021 Broken Access Control** — the category description and prevention guidance.
- **OWASP Authorization Cheat Sheet** — the defender's reference.
- **OWASP Web Security Testing Guide: Authorization Testing** — the professional methodology.
- **CWE-284** — definition and related weaknesses.
- **Hack The Box Academy / TryHackMe** web modules for guided, sandboxed practice.

## Real-world cases

Broken access control, especially IDOR/BOLA on APIs, is behind many of the largest reported data exposures, where changing an identifier returned other customers' records at scale. The recurring pattern in post-incident reports is an API that authenticated the caller but never checked object ownership. Study national-CERT and vendor advisories for responsible descriptions of these incidents.

## Practical exercises

1. In a two-account lab, replay every resource-referencing request as the other user and record the results.
2. Rewrite the vulnerable handler above in a framework you know, then confirm the fix with both accounts.
3. Audit one of your own projects for the identity/action/object triple on every endpoint.

## Interview questions

1. Difference between authentication and authorization, with one example of each failing.
2. Explain horizontal vs vertical access control, and name the web and API terms for horizontal flaws.
3. Why is hiding a button not access control?
4. Why do random UUIDs not fix IDOR?
5. How would you test a whole app's access control efficiently?
6. Why might you return `404` instead of `403` for an object the user may not see?

## Practise this (labs, in order)

1. **PortSwigger — all access control labs** (horizontal, vertical, context-dependent). Do every one: https://portswigger.net/web-security/access-control
2. Re-run them with the **Autorize** Burp extension so you feel what automation catches and misses.
3. **PortSwigger Mystery Lab** for discovery: https://portswigger.net/web-security/learning-paths
4. **HackTricks — access control / IDOR** notes: https://book.hacktricks.wiki/

## Chains

- **IDOR → mass enumeration → full dataset exposure**.
- **Vertical escalation → admin function → takeover of other accounts**.
- **IDOR on a token/reset endpoint → account takeover**.
Practise in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weaknesses **IDOR** and **Broken Access Control** — among the most-paid classes: https://hackerone.com/hacktivity
- Note how reporters showed scale (many IDs) responsibly, using only their own/test objects.

## Revision questions

1. What three things must the server check on every request?
2. Where must the user's identity come from?
3. What is IDOR, and what is its API name?
4. What does "deny by default" mean?
5. Why is testing with two accounts essential?
