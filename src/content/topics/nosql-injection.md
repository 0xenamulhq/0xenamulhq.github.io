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
    "server-side-template-injection"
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
      "title": "PortSwigger: NoSQL injection",
      "url": "https://portswigger.net/web-security/nosql-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Testing for NoSQL Injection",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/05.6-Testing_for_NoSQL_Injection",
      "kind": "official"
    },
    {
      "title": "CWE-943: Improper Neutralization in Data Query Logic",
      "url": "https://cwe.mitre.org/data/definitions/943.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

SQL injection tricks a database by smuggling in SQL text. NoSQL databases (MongoDB and similar) do not use SQL, but they have their own query language, often written as **objects**. If an application lets a user send an object where it expected a plain string, the user can write the query instead of just the value. It is the same mistake with different syntax.

## Definition

NoSQL injection is a flaw where untrusted input changes the structure or meaning of a query sent to a NoSQL database, by injecting operators or syntax that the developer expected to be plain data.

## Why it matters

It commonly gives **authentication bypass** and data exposure. Developers often assume "no SQL means no injection", so these flaws are frequently left untested.

## Core concepts

- **Operator injection**: MongoDB queries use operators such as `$ne` (not equal), `$gt` (greater than), `$regex` and `$where`.
- **JSON type confusion**: a login that reads `{"user":"alice","pass":"secret"}` and passes it straight into a query also accepts `{"pass":{"$ne":null}}`.
- **Syntax injection**: breaking out of a string in a query built by concatenation (including JavaScript in `$where`).
- **Query-string objects**: some frameworks turn `pass[$ne]=x` into an object.

## How it works

Vulnerable Node.js login:

```javascript
app.post("/login", async (req, res) => {
  const user = await db.collection("users").findOne({
    username: req.body.username,
    password: req.body.password       // whatever object the client sent
  });
  if (user) { /* log in */ }
});
```

Normal request:

```http
POST /login HTTP/1.1
Content-Type: application/json

{"username":"alice","password":"hunter2"}
```

Attack request:

```http
POST /login HTTP/1.1
Content-Type: application/json

{"username":"admin","password":{"$ne":null}}
```

The query now means "username is admin AND password is not null". Any account with a password matches, so the check passes without knowing it.

## Worked example: testing in a lab

1. Send a valid login and note the success response.
2. Change the password string to `{"$ne":""}`. If you are logged in or the error changes from "invalid password" to success, the input is reaching the query unchecked.
3. To learn about a field, use `$regex` with a prefix (`{"$regex":"^a"}`) and watch the response differ per guess. This shows how an attacker could extract data character by character. In a report, show one example and stop.

Fix: force the type, and hash and compare passwords outside the query.

```javascript
const username = String(req.body.username);
const password = String(req.body.password);          // an object becomes a harmless string
const user = await users.findOne({ username });
if (user && await bcrypt.compare(password, user.hash)) { /* ok */ }
```

## Attack scenarios

- Login bypass with `$ne`, `$gt` or `$regex`.
- Extracting field values with regex timing or boolean differences.
- JavaScript execution through `$where` in older setups.
- Reading other users' records by injecting a condition into a filter.

## Common mistakes

- Trusting the type of JSON input.
- Building `$where` strings from input.
- Comparing plain passwords in the query.

## Defences

- Cast and validate every input to the expected type (string, number) before it reaches a query.
- Use schema validation (for example a validation library or ODM schema).
- Never use `$where` or server-side JavaScript with user data.
- Compare password hashes in application code, and use least-privilege database accounts.

## Practical exercises

1. Do the PortSwigger NoSQL injection labs (operator injection first).
2. Write a login handler that is safe, and test it with the `$ne` body.
3. Search a sample project for `findOne(req.body` style code.

## Revision questions

1. Why can NoSQL injection exist without any SQL?
2. What does `{"$ne":null}` mean in a query?
3. How does casting input to a string stop operator injection?
4. Why should passwords not be compared inside the query?
5. Why is `$where` considered dangerous?
