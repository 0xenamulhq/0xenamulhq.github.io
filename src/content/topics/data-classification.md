---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Data classification",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 479,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "information-security-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-53",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Data classification is labeling data by sensitivity (public, internal, confidential, restricted) so that the right level of protection — access control, encryption, retention, handling rules — can actually be applied consistently, rather than treating all data the same or guessing case by case.

## Definition

Data classification is the practice of categorizing an organization's data according to its sensitivity and the impact of its unauthorized disclosure, modification, or loss, assigning each category a defined set of required handling, access, and protection controls.

## Why it matters

Applying uniform, maximum security to all data is prohibitively expensive and slows down legitimate work with low-sensitivity data, while applying uniform minimal security risks under-protecting the organization's most sensitive assets — classification is what lets protection effort scale proportionally to actual sensitivity, which is a prerequisite for nearly every other control in this domain (access control policies, encryption requirements, retention rules) to be applied sensibly rather than arbitrarily.

## Core concepts

- **Common classification tiers**: public, internal, confidential, and restricted (or similarly named tiers) are a common scheme, each with progressively stricter handling requirements
- **Classification by impact, not just by data type**: the right classification level depends on the impact of exposure (a customer's SSN vs. an internal memo), not simply what category of data it nominally is
- **Labeling and handling rules per tier**: each classification tier should map to concrete, enforceable rules — who can access it, whether it can be emailed externally, how long it's retained, whether it must be encrypted at rest
- **Classification drives other controls**: data classification is a direct input to access control policies, encryption requirements, DLP (data loss prevention) rules, and retention schedules — it's a foundational control other controls depend on
- **Re-classification over time**: data's sensitivity can change (a draft financial report becomes public after an earnings call), so classification needs periodic review rather than being a one-time label applied at creation

## How it works

1. Define the organization's classification tiers and the specific impact criteria that place data into each one
2. Classify existing data assets against these tiers, prioritizing systems most likely to hold sensitive data
3. Define and document concrete handling requirements for each tier (access restrictions, encryption, retention, external-sharing rules)
4. Apply classification labels at the point of data creation going forward, and implement tooling (DLP, access controls) that enforces tier-specific rules automatically where feasible
5. Periodically review classifications, since data sensitivity can change over its lifecycle

## Worked example

A company classifies customer payment data as "restricted" (requiring encryption at rest, strict access logging, and a ban on external email transmission), internal project plans as "confidential" (accessible only to employees, no external sharing), and its published marketing materials as "public" — applying encryption and strict access control only where the restricted tier's impact actually justifies the cost.

## Attack scenarios

An organization with no data classification scheme tends to either over-restrict everything (crippling legitimate collaboration on low-sensitivity internal documents) or, more commonly in practice, under-protect its most sensitive data because it's stored alongside low-sensitivity data with the same default access controls — a classic cause of a sensitive spreadsheet ending up in a broadly-shared folder because nothing distinguished it from the hundreds of unremarkable files around it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Define clear classification tiers with concrete, enforceable handling rules per tier, apply classification at data creation rather than retroactively only, and use automated tooling (DLP, access-control integration) to enforce tier-specific rules consistently rather than relying on manual discipline alone.

## Revision questions

- Why is uniform protection for all data both expensive and risky compared to a classification-based approach?
- What other controls depend on data classification as a foundational input?
- Why does data classification need periodic review rather than being a one-time label?
