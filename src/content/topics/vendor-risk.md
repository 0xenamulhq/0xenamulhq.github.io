---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Vendor risk",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 477,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "risk-assessment"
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

Vendor risk is the security and privacy exposure an organization takes on through its third-party relationships — a vendor with access to your data or systems is effectively an extension of your own attack surface, whether or not you control their security practices directly.

## Definition

Vendor risk (third-party risk) is the risk introduced to an organization through its relationships with external vendors, suppliers, or service providers who have access to its data, systems, or networks, requiring its own assessment and ongoing management process distinct from internal risk management.

## Why it matters

A vendor's security failure can become your organization's incident even though you don't control their internal practices directly — some of the largest publicly disclosed breaches in history originated through a compromised third-party vendor rather than a direct attack on the primary organization, which is why vendor risk gets treated as its own formal discipline rather than an afterthought to procurement.

## Core concepts

- **Vendor tiering by access/impact**: not every vendor needs the same scrutiny — a vendor with access to production customer data warrants far more review than one providing office supplies, and tiering lets assessment effort scale to actual risk
- **Due diligence before onboarding**: assessing a vendor's security posture (via questionnaires, certifications like SOC 2, or direct audit rights) before granting access, rather than after an incident reveals a gap
- **Contractual security requirements**: specifying required security controls, breach-notification timelines, and audit rights directly in the vendor contract, so expectations are enforceable rather than assumed
- **Ongoing monitoring, not one-time review**: a vendor's security posture at onboarding can degrade over time, which is why higher-tier vendors warrant periodic re-assessment rather than a single initial check
- **Fourth-party risk**: a vendor's own vendors and subprocessors extend the risk chain further, and higher-tier vendor relationships should include visibility into significant subprocessors

## How it works

1. Tier vendors by the level of access or potential impact they represent (data sensitivity, system access, business criticality)
2. Perform due diligence proportional to that tier before onboarding — security questionnaires, requesting existing certifications (SOC 2, ISO 27001), or a direct audit for the highest-risk vendors
3. Include specific security and breach-notification requirements in the vendor contract
4. Monitor higher-tier vendor relationships on an ongoing basis, not just at initial onboarding, including awareness of significant subprocessors
5. Maintain an offboarding process that revokes vendor access promptly when a relationship ends

## Worked example

A company tiers a payroll-processing vendor (holding sensitive employee financial data) as highest-risk, requiring a current SOC 2 report, specific breach-notification terms in the contract, and an annual re-review — while a vendor providing an internal office-booking tool with no sensitive data access gets a lightweight one-time questionnaire and no further review.

## Attack scenarios

An organization that performs thorough due diligence at vendor onboarding but never revisits it exposes itself to a vendor's security posture degrading silently over time — a vendor that passed its SOC 2 audit two years ago may have since suffered staff turnover, control drift, or a breach they haven't yet disclosed, none of which a one-time initial review would ever catch.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Tier vendors by actual risk and scale assessment effort accordingly, bake specific security and notification requirements into contracts rather than relying on informal assumptions, and maintain ongoing (not just onboarding) monitoring for higher-tier relationships, including visibility into significant subprocessors.

## Revision questions

- Why does vendor risk need its own formal process distinct from general risk management?
- Why is vendor tiering important for making a vendor-risk program practical at scale?
- Why is a one-time due-diligence review at onboarding insufficient for higher-risk vendor relationships?
