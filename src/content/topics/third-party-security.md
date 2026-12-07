---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Third-party security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 478,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "vendor-risk"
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

Third-party security is the broader practice of securing every external relationship an organization depends on — not just paid vendors, but partners, open-source dependencies, and any other outside party with access to systems or data — of which vendor risk management is the most formalized subset.

## Definition

Third-party security encompasses the policies and practices an organization uses to manage security risk arising from any external relationship it depends on operationally or technically, including vendors, business partners, open-source software dependencies, contractors, and integration partners.

## Why it matters

Vendor-risk programs typically focus on formal, contracted vendor relationships, but an organization's actual third-party exposure extends further — to the open-source libraries its software depends on, informal data-sharing partnerships, and contractors with system access — all of which carry similar risk but often fall outside a narrowly-scoped vendor-management process.

## Core concepts

- **Broader than formal vendor contracts**: open-source dependencies, data-sharing partnerships, and contractor access often fall outside a vendor-management program's formal scope but carry comparable risk
- **Software supply chain as a third-party risk**: every open-source library, build tool, or CI/CD plugin an organization's codebase depends on is a third party whose own security posture (or compromise) can directly affect the organization — see model-supply-chain-security for the AI-specific analog
- **Shared responsibility model**: cloud and SaaS providers typically operate under a shared-responsibility model, where the provider secures the underlying platform and the customer is responsible for configuring and using it securely — misunderstanding this boundary is a common source of cloud misconfiguration incidents
- **Access governance for non-employee parties**: contractors and partners with system access need the same onboarding/offboarding discipline as employees, but are often overlooked because they sit outside standard HR-driven account-lifecycle processes
- **Incident response coordination across organizational boundaries**: when a third party is involved in an incident, response requires coordination (and often contractually pre-defined cooperation) across two or more separate organizations' incident-response processes

## How it works

1. Map the full scope of third-party relationships beyond formal vendor contracts: open-source dependencies, data partners, contractors, integration partners
2. Apply risk-based assessment and ongoing monitoring across this broader scope, not only the formally contracted vendor list
3. Clarify the shared-responsibility boundary for every cloud/SaaS service in use, and ensure the organization's own side of that boundary is actively managed
4. Extend access-governance (onboarding, periodic review, prompt offboarding) to contractors and partners, not just employees
5. Define pre-agreed incident-response coordination procedures for relationships significant enough to warrant them

## Worked example

A company's formal vendor-risk program covers its payroll processor and cloud hosting provider, but its software supply chain includes hundreds of open-source dependencies it has never formally assessed; after a widely disclosed vulnerability in a popular logging library, the security team realizes its third-party security scope needs to explicitly include dependency scanning and patch tracking, not just contracted vendors.

## Attack scenarios

An organization that defines third-party security narrowly as "vendors we have a contract with" misses the software supply chain almost entirely — a vulnerable or compromised open-source dependency, pulled in transitively through dozens of layers of other dependencies, represents exactly the same kind of external-trust risk as a formally contracted vendor, but routinely escapes vendor-risk processes scoped only to contracts.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Define third-party security scope broadly enough to include the software supply chain, informal data partnerships, and contractor access, clarify and actively manage the organization's side of the shared-responsibility boundary for every cloud/SaaS service, and extend access-governance discipline to non-employee parties.

## Revision questions

- Why does a vendor-risk program scoped only to formal contracts miss significant third-party risk?
- What is the shared-responsibility model, and why does misunderstanding it cause cloud security incidents?
- Why do open-source dependencies count as a third-party security concern even though no contract or payment is involved?
