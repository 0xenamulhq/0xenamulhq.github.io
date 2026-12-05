---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "Serialization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 93,
  "prerequisites": [
    "json-and-xml"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "json-and-xml",
    "insecure-deserialization",
    "object-oriented-programming",
    "apis"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "OWASP: Deserialization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html",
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

Serialization converts an in-memory object into bytes or text so it can be stored or sent; deserialization turns it back.

## Definition

Formats and libraries (JSON, XML, protobuf, Java/PHP/Python native serialization) that encode and decode data structures.

## Why it matters

Native deserialization of untrusted data can trigger code via object graphs ([Insecure deserialization](../topics/insecure-deserialization/)).

## Core concepts

- **Text vs binary formats**.
- **Native object serialization**.
- **Type metadata**.
- **Signing/integrity**.
- **Allowlists of classes**.

## How it works

1. Object is encoded.
2. Data is transmitted or stored.
3. Receiver decodes and rebuilds.
4. Methods may run during rebuild.

## Worked example

Serialise a simple object with `pickle` in a throwaway lab and read the docs warning on untrusted data.

## Attack scenarios

Attacker-supplied serialized objects reaching native deserializers lead to code execution.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use data-only formats (JSON), sign data, restrict classes, never deserialize untrusted native objects.

## Revision questions

- Why is pickle unsafe for untrusted data?
- What is a safer format?
