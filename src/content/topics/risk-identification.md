---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Risk identification",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 468,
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

Risk identification is the first step of risk management: systematically finding and listing the things that could go wrong — threats, vulnerabilities, and the assets they could affect — before you can assess or treat any of them.

## Definition

Risk identification is the process of systematically discovering and documenting potential threats, vulnerabilities, and the organizational assets they could affect, producing the risk register that feeds the subsequent risk-assessment and risk-treatment stages.

## Why it matters

You can't assess or treat a risk you haven't identified — this stage sets the ceiling on everything downstream in a risk-management program, which is why incomplete or superficial risk identification is one of the most common root causes of an organization being blindsided by an incident nobody had on their radar.

## Core concepts

- **Asset inventory as a prerequisite**: you can't identify risks to assets you don't know you have, which is why asset inventory typically precedes or runs alongside risk identification
- **Threat sources**: external attackers, malicious insiders, accidental human error, natural/environmental events, and third-party/vendor failures are all distinct threat-source categories worth considering separately
- **Vulnerability identification**: technical (unpatched software), procedural (no offboarding checklist), and physical (unsecured server room) vulnerabilities all belong in scope
- **Risk register**: the structured, living document capturing each identified risk, its associated asset, threat source, and vulnerability, which downstream risk-assessment work will score
- **Structured identification techniques**: brainstorming, checklists against known threat/vulnerability catalogs, historical incident review, and structured frameworks (like STRIDE for a specific system) are all common methods for surfacing risks systematically rather than relying on memory alone

## How it works

1. Inventory the organization's assets (systems, data, processes, third-party dependencies) that risk identification needs to cover
2. For each asset, brainstorm or systematically enumerate plausible threat sources (external, insider, accidental, environmental, third-party)
3. Identify vulnerabilities — technical, procedural, or physical — that could let each threat source actually affect the asset
4. Document each identified (asset, threat, vulnerability) combination in a risk register
5. Review and update the risk register periodically and after significant organizational or technical changes, since risk identification isn't a one-time exercise

## Worked example

During an annual risk-identification exercise, a company's security team reviews its asset inventory and flags: an unpatched legacy server still running a retired application, a third-party vendor with broad API access and no recent security review, and a lack of a documented offboarding checklist that could leave departed employees' access active — three distinct risks, none caught by any single automated scanner.

## Attack scenarios

Organizations that skip or superficially perform risk identification — relying only on automated vulnerability scanners, which catch technical vulnerabilities but miss procedural and third-party risks entirely — routinely get blindsided by incidents stemming from exactly the categories a scanner can't see: an ex-employee's still-active account, an unreviewed vendor integration, or a process gap nobody wrote down.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a structured, repeatable risk-identification process covering all threat-source categories (not just automated technical scanning), maintain a living risk register, and schedule periodic re-identification tied to both a regular cadence and significant organizational changes.

## Revision questions

- Why does risk identification set the ceiling on the entire risk-management program?
- Why are procedural and third-party risks easy for an organization to miss if it relies only on automated technical scanning?
- What is a risk register, and what role does it play in connecting risk identification to risk assessment?
