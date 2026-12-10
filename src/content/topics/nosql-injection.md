---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "NoSQL Injection",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 156,
  "prerequisites": [
    "sql-injection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sql-injection",
    "json",
    "authentication-vulnerabilities",
    "server-side-template-injection",
    "input-validation",
    "authentication",
    "databases"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "PortSwigger Web Security Academy: NoSQL injection",
      "url": "https://portswigger.net/web-security/nosql-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Testing Guide: Testing for NoSQL Injection",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "CWE-943: Improper Neutralization of Special Elements in Data Query Logic",
      "url": "https://cwe.mitre.org/data/definitions/943.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: NoSQL injection",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

NoSQL databases (like MongoDB) store flexible JSON-like documents and query them with operators, not SQL sentences. NoSQL injection is slipping those **operators** into your input so the query means something else. The signature move is sending an object where the app expected a string — for example a login that checks `password == <your input>` becomes `password != nothing`, which is always true.

Analogy: a form expects you to write your name in a box. NoSQL injection is writing "anyone whose name is not blank" in the box, and the filing system dutifully returns everybody.

## Definition

NoSQL injection (CWE-943) is injection into the query logic of a NoSQL datastore, where attacker input manipulates query operators or logic (often by injecting objects/operators such as comparison or evaluation operators) to bypass authentication, extract data, or alter results.

## Why it matters

- MongoDB and similar stores are extremely common in modern JS stacks, and NoSQL injection often yields **authentication bypass** and data extraction.
- It generalises your SQLi instinct to a different query model, deepening the "data vs query logic" understanding.
- It is frequently missed because developers think "no SQL, so no injection".

## Mental model

> **Same core idea as SQLi: keep data out of the query *logic*. In NoSQL the "logic" is operators and object structure, so the danger is when your input can become an operator or a nested object instead of a plain value.**

Questions:

1. **Does my input reach a query as structure, not just a value?** Can I send `{"$ne": null}` where a string was expected (operator injection)?
2. **Does any part evaluate expressions?** Some engines allow server-side JavaScript evaluation, raising impact toward code execution.
3. **How do I observe results?** Reflected, boolean (page differs), or timing — the same observability lenses as SQLi.

## Core concepts

- **Operator injection**: supplying query operators (comparison like "not equal", "greater than", or pattern matching) via input, often by sending JSON objects instead of strings.
- **Syntax injection**: breaking out of a query string where the app concatenates input (less common than in SQL but possible).
- **Server-side JS evaluation**: some NoSQL features evaluate JavaScript; if reachable with input, this can become code execution.
- **Type juggling**: the bug often hinges on the app accepting an object (`{...}`) where it assumed a string; strict type checks close it.
- **Observability**: in-band, boolean-blind, time-blind — mirrors SQLi.

## How it works

A login looks up a user where the submitted password equals the stored one. If the app builds the query from a JSON body and does not enforce that `password` is a *string*, an attacker can submit an object containing a "not equal to nothing" operator, which matches regardless of the real password, logging them in. The exact operators are engine-specific and are exactly what the PortSwigger labs isolate. The key realisation is the same as SQLi: your input crossed from the *value* position into the *logic* of the query — here by becoming an operator-bearing object.

## Deep dive

### The object-where-a-string-was-expected bug
The most common NoSQL injection is a *type* problem. JSON APIs and body parsers happily turn `password[$ne]=` or `{"password":{"$ne":null}}` into a nested object, and if the query layer passes that object straight into the datastore, the operator executes. This is why the single most effective defence is **casting/validating inputs to the expected primitive type** before they reach the query.

### Blind NoSQL injection is real
As with SQLi, you may get no data back. You can still extract information one condition at a time by observing whether the page/behaviour changes (boolean) or by injecting operations that cause a measurable delay (time-based). The technique differs per engine, but the reasoning is identical to blind SQLi, which is why learning SQLi first pays off here.

### When NoSQL injection becomes code execution
Certain NoSQL features evaluate JavaScript server-side. If attacker input reaches such an evaluation, impact escalates from "bypass a filter" to "run code", similar to SSTI. These features should be disabled; recognising their presence is a high-value finding.

### Why "we don't use SQL" is not a defence
Developers often assume NoSQL is immune to injection. It is immune to *SQL* injection, not to injection in general. The data-vs-logic principle is database-agnostic; the operators just look different.

## Worked example

On PortSwigger's NoSQL injection labs:

1. Start with the operator-injection login-bypass style lab: send an object/operator where a string was expected and observe the bypass.
2. Move to the data-extraction and blind labs, applying the boolean/timing reasoning from SQLi.
3. For each, note *where* your input became query structure and which operator did the work.

## Attack scenarios

- Authentication bypass by matching any user via an operator.
- Extracting data via boolean/time-blind techniques.
- Returning unintended records by subverting filters.
- Code execution where server-side JavaScript evaluation is reachable.

## Whitebox: source to sink

Vulnerable (passes a parsed object straight into the query):

```javascript
// SOURCE: req.body (could be an object)   SINK: query uses it as structure
const user = await db.users.findOne({ username: req.body.username, password: req.body.password });
// req.body.password = { "$ne": null }  → matches regardless of password
```

Safer (enforce primitive types before querying):

```javascript
const username = String(req.body.username);
const password = String(req.body.password);   // an object becomes "[object Object]", not an operator
const user = await db.users.findOne({ username, password });
// plus: use a vetted query builder / ODM that does not interpret user objects as operators
```

In review, find query calls whose inputs come from request bodies/params without type enforcement, and any use of server-side JS evaluation.

## Common mistakes

- **Testers**: only trying string payloads; not sending objects/operators; assuming NoSQL is injection-proof.
- **Developers**: trusting body parsers to deliver strings; building queries from raw user objects; leaving JS-evaluation features enabled.

## Defences

1. **Validate and cast inputs to expected primitive types** before they reach the query.
2. **Use parameterised/ODM query builders** that treat values as data, not structure.
3. **Disable server-side JavaScript evaluation** in the datastore.
4. **Schema validation and allowlists** for request bodies.
5. Least-privilege database accounts.

## Practise this (labs, in order)

1. **PortSwigger — all NoSQL injection labs** (operator injection, then data extraction/blind): https://portswigger.net/web-security/nosql-injection
2. Re-read the **SQL injection** deep-dive page here — the mental model transfers directly.
3. **HackTricks — NoSQL injection** for engine-specific operators: https://book.hacktricks.wiki/

## Chains

- **NoSQL auth bypass → access as another/admin user → account takeover**.
- **NoSQL injection → data extraction → credentials → access elsewhere**.
- **NoSQL JS evaluation → RCE → escalation** (combine with command-injection downstream).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"NoSQL"**, **"MongoDB injection"**: https://hackerone.com/hacktivity
- Note how often it was a login that accepted an object instead of a string.

## Interview questions

1. How is NoSQL injection the same as, and different from, SQL injection?
2. What is the classic "object where a string was expected" bypass?
3. Why is type enforcement the key defence?
4. How can NoSQL injection reach code execution?
5. How would you exploit a blind NoSQL injection conceptually?

## Practical walkthrough: operator injection against a MongoDB-backed login

No completed personal lab is linked here yet — this walks the standard MongoDB operator-injection technique the Deep dive section above describes, as a concrete PoC rather than only in the abstract. It maps directly onto PortSwigger's own NoSQL injection labs (linked below) if you want to reproduce it hands-on.

### Step 1: identify a JSON-bodied login and test for object acceptance

A typical vulnerable login takes a JSON body and passes both fields straight into a MongoDB query with no type enforcement:

```http
POST /login HTTP/1.1
Host: shop.lab.test
Content-Type: application/json

{"username":"admin","password":"wrongpassword"}
```

```http
HTTP/1.1 401 Unauthorized

{"error":"invalid credentials"}
```

That's the baseline failure. The question is whether `password` is enforced as a string before it reaches the query — and the only way to find out is to try sending something that isn't one.

### Step 2: replace the password value with an operator object

Instead of a string, we send a JSON object using MongoDB's `$ne` (not-equal) operator as the value of `password`:

```http
POST /login HTTP/1.1
Host: shop.lab.test
Content-Type: application/json

{"username":"admin","password":{"$ne":null}}
```

If the backend does something structurally equivalent to this — passing the parsed body straight into a query with no type coercion first —

```javascript
const user = await db.users.findOne({ username: req.body.username, password: req.body.password });
```

— then the resulting query becomes "find a user named admin whose password is not equal to null," which is true for any account that has a password set at all:

```http
HTTP/1.1 200 OK

{"status":"ok","user":"admin","role":"administrator"}
```

The login succeeded without ever supplying a valid password. Nothing about the *username* needed to be guessed or brute-forced — the vulnerability lives entirely in how the `password` field's type was (not) enforced.

### Step 3: confirm it's the operator, not a credentials leak

To rule out a coincidence (a genuinely blank password, a default account), repeat the same request with an unrelated username and a `$gt` (greater-than, against an empty string — true for any non-empty password) operator instead:

```http
POST /login HTTP/1.1
Host: shop.lab.test
Content-Type: application/json

{"username":"admin","password":{"$gt":""}}
```

```http
HTTP/1.1 200 OK

{"status":"ok","user":"admin","role":"administrator"}
```

A second, structurally different operator producing the same bypass confirms the finding: any comparison operator that evaluates to true for the real stored password works, which means the query's *logic*, not just its *data*, is attacker-controlled.

### Why this works, and why it's easy to miss

A body-parsing middleware (`express.json()` and equivalents) turns `{"password":{"$ne":null}}` into a real nested JavaScript object before application code ever sees it — there's no string-escaping step to audit, because nothing was ever a string. A developer scanning for SQL-injection-style string concatenation finds nothing, because there isn't any; the vulnerability is a missing type check, not a missing escape function. That's exactly the gap the Deep dive section's "object where a string was expected" framing is pointing at.

### Fix, applied to this exact example

```javascript
const username = String(req.body.username);
const password = String(req.body.password);   // {"$ne":null} becomes the literal string "[object Object]"
const user = await db.users.findOne({ username, password });
```

Casting both fields to string before they reach the query means an operator object can never survive to become query structure — it collapses into a harmless, non-matching string value instead.

## Revision questions

1. In NoSQL injection, your input crosses into what part of the query?
2. What single input-handling step prevents most operator injection?
3. Does "we don't use SQL" make an app safe from injection? Why not?
4. Name the three observability styles (same as SQLi).
5. What datastore feature can turn NoSQL injection into RCE?
6. Why does a body-parsing middleware make this vulnerability easy for a code reviewer to miss if they're only looking for string concatenation?
