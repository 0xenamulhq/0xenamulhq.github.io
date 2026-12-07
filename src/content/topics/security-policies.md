---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Security policies",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 471,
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

Security policies are the written rules an organization sets for how people and systems are expected to handle security-relevant decisions — acceptable use, data handling, access control — turning management's risk decisions into something employees can actually follow.

## Definition

Security policies are formal, documented statements of an organization's security requirements and expectations, which translate risk-treatment decisions and governance intent into concrete, enforceable rules for employees, systems, and third parties to follow.

## Why it matters

A risk-treatment decision or a control only works consistently if the people and systems involved actually know what's expected of them — policies are the mechanism that communicates that expectation formally, consistently, and in a form that can be referenced, audited, and enforced, rather than relying on institutional tribal knowledge.

## Core concepts

- **Policy hierarchy**: high-level policies set overall intent (an acceptable-use policy); standards specify required configurations or tools; procedures give step-by-step instructions for executing a task in compliance with the policy
- **Common policy categories**: acceptable use, data classification and handling, access control, incident response, remote work/BYOD, vendor/third-party security — each addressing a distinct risk area
- **Policy without enforcement is just a document**: a policy needs a defined owner, a communication/training plan, and a way to detect and address non-compliance to actually change behavior
- **Regular review cycle**: policies need periodic review and updates as the organization, technology, and threat landscape change — a policy written once and never revisited tends to drift out of sync with actual practice
- **Acknowledgment and training**: requiring employees to read, acknowledge, and be trained on relevant policies, rather than assuming publication alone achieves compliance

## How it works

1. Identify the policy areas needed based on the organization's risk-treatment decisions and regulatory obligations
2. Draft each policy with clear scope, specific requirements, defined roles/responsibilities, and consequences for non-compliance
3. Review and approve policies through appropriate governance (security leadership, legal, relevant business stakeholders)
4. Communicate and train employees on applicable policies, and require formal acknowledgment
5. Review and update policies on a regular cadence and after significant organizational or regulatory changes, and monitor for actual compliance rather than assuming adherence

## Worked example

Following a risk-treatment decision to mitigate the risk of lost or stolen laptops, a company drafts a device-security policy requiring full-disk encryption and a minimum password complexity on all company devices, communicates it to all employees with a mandatory acknowledgment in the HR system, and audits a sample of devices quarterly to confirm actual compliance rather than just the signed acknowledgment.

## Attack scenarios

A beautifully written policy that nobody reads, that has no defined owner, and that's never checked for actual compliance provides no real risk reduction — it exists on paper as evidence of "having a policy" (useful for a compliance checkbox) while doing nothing to change the behavior that created the risk it was meant to address in the first place.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Pair every policy with a communication/training plan, a defined owner, and a periodic compliance check — treat policy publication as the start of implementation, not the end of it — and review policies on a regular cycle so they stay aligned with actual practice and the current threat/regulatory landscape.

## Revision questions

- Why does a policy need an owner and a compliance-checking mechanism to actually reduce risk?
- What's the difference between a policy, a standard, and a procedure in a typical policy hierarchy?
- Why can a policy that exists purely for compliance-checkbox purposes still leave the underlying risk unaddressed?
