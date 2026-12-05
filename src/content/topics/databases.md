---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Databases",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 107,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sql-injection",
    "nosql-injection",
    "data-structures",
    "caching"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "python"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP: SQL Injection Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy (see the bugs in context)",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A database stores and retrieves an application's data reliably and quickly.

## Definition

Relational (SQL) and non-relational (NoSQL) systems offering structured storage, queries, transactions and access control.

## Why it matters

Databases hold the crown jewels; injection, weak credentials and exposure are classic ways to lose them.

## Core concepts

- **Tables, rows, indexes**.
- **SQL queries**.
- **Transactions and constraints**.
- **Users and privileges**.
- **Backups**.

## How it works

1. App opens a connection.
2. Sends a query.
3. Database checks privileges and executes.
4. Returns rows.

## Worked example

Create a SQLite table in Python, write a parameterised query and a concatenated one; compare how each treats a quote character.

## Attack scenarios

SQL injection, over-privileged DB accounts, exposed database ports, leaked backups.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Parameterised queries, least-privilege DB users, network isolation, encrypted backups.

## Revision questions

- Why parameterise queries?
- Why use a least-privilege DB user?
