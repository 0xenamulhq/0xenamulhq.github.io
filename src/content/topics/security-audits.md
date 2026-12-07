---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Security audits",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 473,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-controls"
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

A security audit is an independent, systematic check of whether an organization's security controls and policies are actually implemented and working as documented — the verification step that closes the loop on the whole risk-management cycle.

## Definition

A security audit is a formal, independent examination of an organization's security controls, policies, and practices against a defined standard or framework, producing documented findings about compliance gaps and control effectiveness that feed back into the risk-treatment and control-implementation cycle.

## Why it matters

Every earlier stage of this domain (risk identification, assessment, treatment, control implementation, policy) can look complete on paper while quietly diverging from actual practice over time — audits are the mechanism specifically designed to catch that divergence, by independently verifying what's actually happening rather than trusting self-reported compliance.

## Core concepts

- **Independence**: an audit's value depends heavily on the auditor being independent of the team being audited, whether that's an internal audit function reporting separately or an external third-party auditor
- **Internal vs. external audits**: internal audits are more frequent and flexible; external audits (often required for certifications like ISO 27001 or SOC 2) carry more weight with customers and regulators but are less frequent and more costly
- **Audit against a defined standard**: audits are typically scoped against a specific framework or control set (ISO 27001 Annex A, SOC 2 Trust Service Criteria, PCI DSS requirements) rather than an open-ended review
- **Findings and remediation tracking**: an audit's output is a list of findings (gaps, non-conformities) each requiring a tracked remediation plan and follow-up verification, not just a report that gets filed away
- **Continuous auditing vs. point-in-time**: a single annual audit provides only a snapshot; more mature programs supplement it with continuous or more frequent control monitoring

## How it works

1. Define the audit's scope: which systems, controls, and standard/framework it will be assessed against
2. Gather evidence of control implementation and operation — configuration exports, logs, interviews, documented procedures — rather than relying on self-attestation alone
3. Test a sample of controls directly (attempt to reproduce an access-review, verify a backup restore, check a firewall rule) rather than only reviewing documentation
4. Document findings, including the gap between what's documented and what's actually observed, with severity and recommended remediation for each
5. Track remediation to completion and verify it in a follow-up review, feeding lessons back into policy and control updates

## Worked example

An internal audit team reviews whether the company's documented quarterly access-review process actually ran for the last four quarters, finds that it only ran twice, and flags this as a finding requiring both a remediation plan (resuming the quarterly cadence) and a root-cause fix (assigning explicit ownership and a calendar reminder, since the process had no accountable owner before).

## Attack scenarios

An organization that treats audits as a one-time compliance checkbox rather than an ongoing verification mechanism tends to discover control failures only during the audit itself (often annually) rather than when they first occurred, leaving a long window where a documented-but-not-actually-functioning control provided no real protection while still appearing compliant on paper.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Ensure audit independence, scope audits against a clear and relevant standard, test controls directly rather than relying on self-attestation, and track every finding to verified remediation rather than treating the audit report as the end of the process.

## Revision questions

- Why does audit independence matter to the credibility of its findings?
- Why is testing a control directly more reliable than reviewing documentation that says the control exists?
- Why can a documented-but-not-functioning control be more dangerous than an openly acknowledged gap?
