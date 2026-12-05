---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "JSON and XML",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 92,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "apis",
    "serialization",
    "xml-external-entity",
    "rest-apis"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "jq",
    "curl"
  ],
  "tools": [],
  "references": [
    {
      "title": "MDN: JSON",
      "url": "https://developer.mozilla.org/docs/Learn/JavaScript/Objects/JSON",
      "kind": "official"
    },
    {
      "title": "OWASP: XXE Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html",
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

JSON and XML are the two main text formats programs use to exchange structured data.

## Definition

JSON: lightweight key/value format. XML: tagged, extensible markup with schemas, namespaces and entities.

## Why it matters

Parsers are an attack surface: XML entities (XXE), duplicate keys and type confusion in JSON, parser differentials between components.

## Core concepts

- **JSON types**.
- **XML elements/attributes**.
- **Entities and DTDs**.
- **Schemas**.
- **Content-Type handling**.

## How it works

1. Client serialises data.
2. Server parses it.
3. Parser resolves features (entities, duplicates).
4. App uses the result.

## Worked example

Pipe an API response through `jq .` and then craft a JSON body with a duplicate key against a lab to see which value the parser keeps.

## Attack scenarios

XXE via DTD processing; JSON/XML parser differences cause validation bypasses.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Disable DTDs and external entities, strict schemas, same parser in validation and use.

## Revision questions

- What is XXE?
- Why do parser differentials matter?
