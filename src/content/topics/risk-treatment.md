---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Risk treatment",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 470,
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

Risk treatment is deciding what to actually do about each assessed risk: fix it, reduce it, offload it to someone else, or knowingly accept it — the action stage that follows identifying and scoring risks.

## Definition

Risk treatment is the process of selecting and implementing a response to an assessed risk, generally falling into one of four strategies: mitigate (reduce likelihood or impact via controls), transfer (shift the risk to a third party, e.g. via insurance or a contract), avoid (eliminate the activity causing the risk), or accept (knowingly take on the residual risk, usually because treating it further costs more than the risk itself).

## Why it matters

Risk assessment alone doesn't make an organization more secure — treatment is where the prioritized risk list actually turns into implemented controls, contracts, or conscious decisions, and choosing the wrong strategy (over-mitigating a low-impact risk, or accepting one that should have been transferred) wastes resources or leaves real exposure unaddressed.

## Core concepts

- **The four treatment strategies**: mitigate, transfer, avoid, accept — every risk-treatment decision should map to one of these, explicitly and deliberately rather than by default inaction
- **Mitigation via controls**: implementing technical, procedural, or physical controls (see security-controls) to reduce a risk's likelihood or impact
- **Transfer via insurance or contract**: shifting financial or operational responsibility for a risk to a third party, such as cyber insurance or a vendor contract with liability clauses
- **Avoidance by eliminating the activity**: sometimes the most cost-effective treatment is simply not doing the risky thing at all (discontinuing a legacy feature, declining a high-risk vendor relationship)
- **Documented, risk-appetite-aligned acceptance**: accepting a risk should be an explicit, documented management decision tied to the organization's risk appetite — not a default that happens because nobody got around to it

## How it works

1. Take each prioritized risk from the risk-assessment stage
2. Evaluate the available treatment options (mitigate, transfer, avoid, accept) and their relative cost versus the risk's assessed severity
3. Select and document the chosen strategy, with explicit sign-off for any risk that's being accepted rather than actively treated
4. Implement the chosen treatment (deploy a control, sign an insurance policy, discontinue a feature) and update the risk register to reflect the resulting residual risk
5. Track treated risks over time to confirm the chosen treatment is actually working as intended, feeding into the organization's broader monitoring and audit cycle

## Worked example

A company assesses the risk of a specific legacy payment-processing integration as high-impact but addressable at a reasonable cost: it chooses to mitigate by migrating to a PCI-DSS-compliant processor, transfer remaining breach-notification costs via a cyber-insurance policy, and formally accepts the small residual risk that some historical transaction logs predate the new system — all three decisions documented and signed off by management.

## Attack scenarios

A risk that's silently neither mitigated, transferred, avoided, nor formally accepted — just left unaddressed because no one made an explicit decision — is functionally the same as an unmanaged risk, except it now looks managed on paper because it appeared in a risk register once; the gap only becomes visible when the risk materializes and no one can point to a documented treatment decision.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Require every risk in the register to map to one explicit, documented treatment strategy (not silent inaction disguised as implicit acceptance), align accept-vs-treat decisions to a clearly defined risk appetite, and periodically review whether implemented treatments are still effective as the underlying risk evolves.

## Revision questions

- What are the four risk-treatment strategies, and how do they differ in what they actually do to the risk?
- Why is undocumented inaction different from a deliberate, documented decision to accept a risk?
- Why should an organization's risk appetite drive the choice between accepting and actively treating a given risk?
