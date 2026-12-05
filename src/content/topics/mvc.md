---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "MVC",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 104,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-architecture",
    "client-server-architecture",
    "rest-apis",
    "object-oriented-programming"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MDN: MVC glossary",
      "url": "https://developer.mozilla.org/docs/Glossary/MVC",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

MVC splits an app into Model (data), View (what the user sees) and Controller (the glue).

## Definition

An architectural pattern separating data and business logic (model), presentation (view) and request handling (controller), common in web frameworks.

## Why it matters

Authorisation belongs in the controller or a service layer; mass assignment happens when models bind request fields blindly.

## Core concepts

- **Model, View, Controller**.
- **Routing**.
- **Templates**: XSS and SSTI surface.
- **Model binding**: mass assignment.
- **Middleware**.

## How it works

1. Router maps URL to controller.
2. Controller loads/updates models.
3. View renders output.
4. Response is sent.

## Worked example

Trace one route in a lab framework from router to controller to view and note where input is validated.

## Attack scenarios

Mass assignment through auto-bound models, SSTI in view layers, missing checks in controllers.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Allowlist bindable fields, escape in views, central authorization middleware.

## Revision questions

- Where should authorisation live?
- What is mass assignment?
