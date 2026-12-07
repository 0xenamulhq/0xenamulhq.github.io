---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Information security management",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 467,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST Cybersecurity Framework",
      "url": "https://csrc.nist.gov/projects/cybersecurity-framework",
      "kind": "tutorial"
    },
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

Information security management is the organizational discipline of systematically identifying, governing, and reducing an organization's security risk — policies, roles, processes, and oversight — rather than leaving security to individual engineers' ad hoc judgment.

## Definition

Information security management is the set of coordinated organizational activities (policy-setting, risk management, control implementation, monitoring, and continuous improvement) used to direct and control an organization's approach to protecting its information assets, typically structured as an Information Security Management System (ISMS).

## Why it matters

Technical security controls (firewalls, encryption, access control) only work consistently when there's an organizational structure deciding what to protect, to what standard, who's accountable, and how gaps get found and closed — without management discipline, individual technical controls drift, go unmonitored, and fail silently.

## Core concepts

- **ISMS (Information Security Management System)**: the overall structured system of policies, processes, and controls an organization runs, often certified against a standard like ISO 27001
- **Plan-Do-Check-Act (PDCA)**: the continuous-improvement cycle underlying most security management frameworks — plan controls, implement them, check their effectiveness, and act on what's found
- **Roles and accountability**: clearly assigning who owns security decisions (a CISO or equivalent), who implements controls, and who audits them, so responsibility doesn't diffuse to nobody
- **Risk-based prioritization**: information security management doesn't try to eliminate all risk — it identifies, assesses, and treats risk according to the organization's actual risk appetite (see risk-assessment and risk-treatment)
- **Governance frameworks**: standards like ISO 27001, the NIST Cybersecurity Framework, and NIST SP 800-53 provide structured templates for what a mature information security management program should cover

## How it works

1. Establish security governance: define policy, assign ownership (CISO or equivalent), and set the organization's risk appetite
2. Identify and classify information assets and the risks to them (see risk-identification, data-classification)
3. Assess identified risks and select appropriate controls to treat them (see risk-assessment, risk-treatment, security-controls)
4. Implement, document, and communicate security policies across the organization (see security-policies)
5. Continuously monitor control effectiveness through audits and reviews, and feed findings back into policy and control updates (see security-audits)

## Worked example

A mid-sized company appoints a security lead, documents an acceptable-use and data-handling policy, runs an annual risk assessment across its systems, and uses the findings to prioritize which controls (MFA rollout, endpoint encryption, vendor review) get implemented first — turning security from scattered individual decisions into a managed, auditable program.

## Attack scenarios

An organization with strong individual technical controls but no management structure around them tends to accumulate silent gaps over time: a firewall rule added for a one-off project and never removed, an employee's access never revoked after a role change, a vendor integration approved without any security review — none of which a purely technical control catches, because nothing in the organization is responsible for noticing the gap exists.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Build and maintain a documented ISMS with clear ownership, a risk-based prioritization process, and a continuous PDCA improvement cycle, rather than relying on ad hoc technical controls implemented without organizational oversight or periodic review.

## Revision questions

- Why can individual, well-implemented technical controls still fail an organization that has no management structure around them?
- What is the PDCA cycle, and why is it continuous rather than a one-time setup?
- Why does risk-based prioritization matter more than trying to implement every possible control?
