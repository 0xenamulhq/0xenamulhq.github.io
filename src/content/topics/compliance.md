---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Compliance",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 474,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-audits"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST Cybersecurity Framework",
      "url": "https://csrc.nist.gov/projects/cybersecurity-framework",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Compliance is meeting the specific security and privacy requirements imposed by law, regulation, or a contractual standard — a necessary but not sufficient condition for actually being secure, since meeting a checklist and resisting real attackers aren't automatically the same thing.

## Definition

Compliance is the state of meeting a defined set of external requirements — legal (GDPR), regulatory (PCI DSS for payment processors), industry-standard (ISO 27001), or contractual (a customer's security requirements) — typically verified through audits, assessments, or certifications.

## Why it matters

Many organizations are legally or contractually required to demonstrate compliance with specific frameworks before they're allowed to operate in a market, process certain data, or win certain customers — understanding compliance as distinct from security helps avoid the common trap of treating a compliance certification as proof of actual security rather than as proof of meeting a specific, often minimum, bar.

## Core concepts

- **Compliance is a floor, not a ceiling**: meeting a standard's minimum requirements doesn't guarantee resilience against real-world attackers, who don't limit themselves to the gaps a specific framework happens to cover
- **Common frameworks and their scope**: GDPR (EU personal-data protection), PCI DSS (payment-card data), SOC 2 (service-organization controls, often required by B2B customers), ISO 27001 (general ISMS certification) — each targets a different regulatory or contractual need
- **Certification vs. self-assessment**: some frameworks require independent third-party certification (ISO 27001, SOC 2); others are self-assessed with potential regulatory audit exposure (parts of GDPR compliance)
- **Compliance drives but doesn't replace risk management**: compliance requirements are often a useful forcing function and baseline, but a mature security program treats its own risk assessment as the primary driver, with compliance as one input and output
- **Compliance scope creep**: chasing every applicable framework without a unified underlying control set leads to duplicated, inconsistent effort — mapping overlapping framework requirements to one common control set reduces this overhead significantly

## How it works

1. Determine which compliance frameworks actually apply, based on jurisdiction, industry, data handled, and customer contractual requirements
2. Map the framework's specific requirements to the organization's existing (or planned) security controls and policies
3. Identify and close gaps between current practice and the framework's requirements
4. Undergo the required assessment or certification process (self-assessment, third-party audit, or formal certification body review)
5. Maintain ongoing compliance through continuous monitoring and periodic re-certification, since most frameworks require periodic re-assessment rather than a one-time pass

## Worked example

A SaaS company pursuing enterprise customers obtains a SOC 2 Type II report to satisfy customer due-diligence requirements, while separately ensuring GDPR compliance because it processes EU residents' personal data — two different compliance obligations driven by two different business needs, each requiring its own specific control mapping and evidence.

## Attack scenarios

An organization that achieves a compliance certification and then treats security as "done" is exposed to attackers who don't care what framework was certified against — compliance frameworks are typically backward-looking minimum baselines, updated periodically, and a certified-compliant organization can still have exploitable gaps the specific framework in question simply doesn't require it to address.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat compliance as one output of a broader, risk-driven security program rather than the program's primary goal, map overlapping framework requirements to a single underlying control set to reduce duplicated effort, and continue independent risk assessment and red-teaming/audits beyond whatever a specific compliance framework strictly requires.

## Revision questions

- Why is compliance described as a floor rather than a ceiling for actual security?
- Why might an organization need to pursue multiple, different compliance frameworks simultaneously?
- What's the risk of treating a compliance certification as proof that an organization is adequately secure?
