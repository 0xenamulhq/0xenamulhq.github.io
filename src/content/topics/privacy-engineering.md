---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Privacy engineering",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 480,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "data-classification"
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

Privacy engineering is building privacy protections directly into systems during design and development — data minimization, purpose limitation, anonymization — rather than treating privacy as a legal or policy afterthought bolted on after the system is already built.

## Definition

Privacy engineering is the discipline of applying technical design principles and controls (data minimization, purpose limitation, pseudonymization, privacy-by-design) throughout a system's development lifecycle to proactively limit privacy risk, rather than relying solely on policy documents and after-the-fact compliance review.

## Why it matters

A legal privacy policy can promise anything, but if the underlying system was never actually designed to limit data collection, enforce purpose restrictions, or support deletion requests, the organization's actual privacy posture diverges from what's promised on paper — privacy engineering is what closes that gap by building the promised behavior into the system itself.

## Core concepts

- **Privacy by design**: a principle that privacy protections should be built into a system's architecture from the start, not added as a layer after the fact
- **Data minimization**: collecting and retaining only the data actually necessary for a stated purpose, reducing both privacy risk and the impact of any future breach
- **Purpose limitation**: technically and procedurally restricting collected data to only the purpose it was originally collected for, rather than allowing informal repurposing over time
- **Pseudonymization and anonymization**: reducing data's identifiability through techniques like tokenization or removing direct identifiers, while recognizing that true anonymization is harder to achieve than it first appears (re-identification risk, especially when combined with other datasets)
- **Privacy Impact Assessments (PIAs)**: a structured process, often required under regulations like GDPR, for evaluating privacy risk before launching a new system or feature that processes personal data

## How it works

1. Conduct a Privacy Impact Assessment early in a new system or feature's design, before significant engineering investment
2. Apply data minimization at the design stage: only collect fields and retain data genuinely needed for the stated purpose
3. Design technical enforcement of purpose limitation (access controls, data tagging) rather than relying on policy alone to prevent repurposing
4. Apply pseudonymization or anonymization techniques where feasible, with an honest assessment of residual re-identification risk
5. Build in technical support for data-subject rights (access, deletion, correction) from the start, rather than retrofitting it under regulatory deadline pressure later

## Worked example

A product team designing a new analytics feature conducts a Privacy Impact Assessment before building it, decides the feature only needs aggregate usage counts rather than per-user event logs, and designs the data pipeline to never persist individually-identifiable records in the first place — eliminating an entire category of future privacy risk rather than collecting the data and relying on access controls and policy to protect it afterward.

## Attack scenarios

A system that collects broad personal data by default, with privacy protections implemented only as access-control policy on top ("we promise only authorized staff will look at it"), remains fully exposed to any access-control failure, insider misuse, or breach that bypasses that policy layer — whereas a system engineered from the start to never collect or retain that data has eliminated the risk at its source rather than only guarding it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply data minimization and purpose limitation as default engineering practices, conduct Privacy Impact Assessments before building systems that process personal data (not after), and build technical support for data-subject rights into the system architecture rather than treating it as a manual, after-the-fact compliance process.

## Revision questions

- Why is privacy engineering described as closing a gap between a written policy and actual system behavior?
- Why is data minimization a stronger protection than relying solely on access-control policy over broadly-collected data?
- What is a Privacy Impact Assessment, and why does its timing (before vs. after building a system) matter?
