---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: essential",
  "title": "SQL learning path",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 115,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sql-injection",
    "databases"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [
    "sqlmap"
  ],
  "references": [
    {
      "title": "W3Schools: SQL Tutorial",
      "url": "https://www.w3schools.com/sql/",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

SQL is the language you'll read and write constantly in this field: every SQL injection payload, every database-fundamentals question, and most CTF web challenges assume you can read a query fluently.

## Definition

A learning path for the SQL you need as a pentester/analyst: reading and writing SELECT/JOIN/WHERE queries, understanding how an application builds a query from user input, and recognising the query structures that make injection possible.

## Why it matters

You can't reliably exploit or explain SQL injection if you can't read the underlying query, and SQL literacy pays off far beyond injection — log analysis, CTF forensics challenges, and understanding ORM-generated queries all lean on it.

## Core concepts

- **Core syntax**: SELECT/FROM/WHERE/JOIN/GROUP BY/ORDER BY — read before write.
- **String concatenation in queries** is where injection lives: `"SELECT * FROM users WHERE id='" + input + "'"` is the pattern to recognise instantly.
- **UNION-based thinking**: knowing how UNION SELECT works is the foundation for most classic SQLi techniques.
- **Database-specific quirks** (MySQL vs PostgreSQL vs MSSQL) matter once you move from theory to a real target.
- **Parameterised queries** are the fix — understanding *why* they work (input is data, never code) is as important as knowing SQL itself.

## How it works

1. Learn SELECT/WHERE/JOIN syntax on a free interactive tutorial.
2. Practise writing queries against a small sample database (SQLite is the easiest to start with locally).
3. Study how a web app typically builds a query string from a form field.
4. Work through PortSwigger's SQL injection labs, reading the vulnerable query in each lab's explanation.
5. Learn to read `sqlmap` output and map it back to the actual query being manipulated.

## Worked example

Install SQLite locally (`sqlite3` ships with most distros), create a three-table sample schema (users, orders, products), and practise JOIN queries across them before ever touching an injection payload.

## Attack scenarios

A developer who concatenates a search-box value straight into a WHERE clause has, without knowing it, written the exact pattern every SQL injection payload is designed to exploit.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Parameterised queries / prepared statements, input validation, least-privilege database accounts, and never building query strings via concatenation.

## Revision questions

- Why do parameterised queries fix injection at the root, while input sanitisation alone doesn't?
- What's the difference between a UNION-based and a boolean-based blind SQLi technique, conceptually?
- Why does learning SQL help even for forensics or log-analysis work that has nothing to do with injection?
