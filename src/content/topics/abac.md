---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "ABAC",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 420,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rbac"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

ABAC asks a richer question than RBAC's 'what role do you hold' — it asks 'given who you are, what you're trying to do, what you're doing it to, and the circumstances right now, should this specific request be allowed.'

## Definition

Attribute-Based Access Control: an authorization model where access decisions are computed dynamically from attributes of the user (department, clearance level), the resource (classification, owner), the action, and the environment (time of day, location, device posture), rather than from a fixed role assignment alone.

## Why it matters

RBAC struggles to express genuinely contextual rules ('a manager can approve expenses, but only for their own direct reports, only under $5,000, only during business hours') without creating an unmanageable explosion of narrow roles — ABAC expresses exactly these rules naturally, as policy logic over attributes instead.

## Core concepts

- **Policy engine evaluates attributes at request time**: unlike RBAC's relatively static role-permission mapping, ABAC decisions are computed dynamically for each specific request.
- **Four attribute categories**: subject (the user), resource (what's being accessed), action (what's being attempted), and environment (context like time/location/device) all feed into the decision.
- **More expressive, but harder to audit**: a complex ABAC policy set can make it genuinely difficult to answer 'who can access what' at a glance, compared to RBAC's simpler role list.
- **Can combine with RBAC**: many real systems use role as one attribute among several, rather than treating RBAC and ABAC as mutually exclusive choices.
- **Policy correctness is the whole security model**: since there's no simple role list to eyeball, ABAC's actual security depends entirely on whether the policy logic itself was written and tested correctly.

## How it works

1. A request arrives specifying a subject, an action, a resource, and environmental context.
2. The policy engine evaluates the applicable attribute-based rules against all four categories.
3. A decision (permit/deny) is computed dynamically for this specific combination of attributes.
4. The decision is enforced; no static role-permission table is consulted directly.

## Worked example

Write a plain-language ABAC policy for a hypothetical document system: 'a user can view a document if their department matches the document's department attribute AND their clearance level is at or above the document's classification AND the current time is within business hours' — then identify which single attribute, if misconfigured, would cause the broadest unintended access.

## Attack scenarios

A healthcare records system using ABAC to grant access 'if clinician.department == patient.department' without also checking an active treatment relationship can inadvertently let any clinician in a large department view any patient's records in that department, a textbook example of an ABAC policy that was technically correct but too permissive.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Test ABAC policies as rigorously as code (since policy bugs are access-control bugs), keep policies auditable even as they grow in complexity, and avoid over-broad attribute matches that look reasonable in isolation but grant unintended access in combination.

## Revision questions

- Why can ABAC express rules RBAC struggles with, without creating role explosion?
- What are the four attribute categories ABAC decisions draw from?
- Why is a complex ABAC policy set harder to audit than a simple RBAC role list, and why does that matter for security review?
