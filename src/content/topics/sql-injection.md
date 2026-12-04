---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "SQL Injection",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 155,
  "prerequisites": [
    "sql-learning-path",
    "databases"
  ],
  "subtopics": [
    {
      "id": "in-band-union-and-error-based",
      "title": "In-band (union and error-based)"
    },
    {
      "id": "blind-boolean-and-time-based",
      "title": "Blind (boolean and time-based)"
    },
    {
      "id": "out-of-band",
      "title": "Out-of-band"
    },
    {
      "id": "second-order-injection",
      "title": "Second-order injection"
    },
    {
      "id": "parameterised-queries",
      "title": "Parameterised queries"
    }
  ],
  "alsoIn": [],
  "related": [
    "nosql-injection",
    "sql-learning-path",
    "databases",
    "broken-access-control"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
    "sqlmap"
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
      "title": "PortSwigger: SQL injection",
      "url": "https://portswigger.net/web-security/sql-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP SQL Injection Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-89: SQL Injection",
      "url": "https://cwe.mitre.org/data/definitions/89.html",
      "kind": "standard"
    }
  ]
}
---
## Definition

SQL injection happens when untrusted input is placed into a SQL statement in a way that lets it change the statement's meaning, not just its data.

## Why it matters

The database often holds everything: users, orders, secrets. A single injectable parameter can expose or change all of it, which is why SQL injection remains a classic high-impact finding.

## Core concepts

- **In-band**: the result comes back in the normal response (error-based, UNION-based).
- **Blind**: no data is shown, but behaviour differs (boolean) or timing differs (time-based).
- **Out-of-band**: the database makes a network request to carry data out.
- **Second-order**: the payload is stored safely first and used unsafely later.
- **Parameterised queries** keep code and data separate and are the primary fix.

## How it works

The application builds a query by concatenating input:

```python
# Whitebox view: source (request parameter) reaches a sink (query execution)
def get_product(request, cursor):
    category = request.args["category"]
    query = "SELECT name, price FROM products WHERE category = '" + category + "'"
    cursor.execute(query)
```

If `category` contains a quote and extra SQL, the database sees a different query. A raw request used in a lab to look for the first signal (an error or changed response) is:

```http
GET /products?category=Gifts' HTTP/1.1
Host: lab.example.test
```

A database error or a different page for a single quote suggests the input reaches a query unchanged. In an authorised lab, the next steps are working out the number of columns and which are displayed, then reading from other tables, as the PortSwigger labs teach.

## Attack scenarios

- Reading other tables, such as credentials, through UNION-based injection.
- Bypassing login with a condition that is always true.
- Inferring data one bit at a time with blind techniques.
- On some configurations, reading files or running commands through database features.
- Chain: SQL injection reads password hashes, which are cracked offline and reused on other services.

## Defences

- Use parameterised queries or a safe ORM everywhere.
- Allow-list values that cannot be parameterised (column names, sort order).
- Give the application database account the minimum rights.
- Hide detailed database errors from users.
- Test with static analysis and in code review.

Patched version:

```python
def get_product(request, cursor):
    category = request.args["category"]
    cursor.execute("SELECT name, price FROM products WHERE category = %s", (category,))
```

## Practical exercises

1. Complete the PortSwigger labs for UNION and blind SQL injection.
2. Rewrite three concatenated queries from one of your own projects using parameters.

## Revision questions

1. Why do parameterised queries prevent injection when escaping sometimes fails?
2. How can you tell an injection point exists when the page shows no data?
3. Which values cannot be parameterised, and how do you handle them?
