---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Risk assessment",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 469,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "risk-identification"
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

Risk assessment takes the risks an organization has identified and scores them — how likely is this, how bad would it be — so that limited security resources get spent on the risks that actually matter most, rather than spread evenly or by gut feel.

## Definition

Risk assessment is the process of analyzing identified risks to estimate their likelihood and potential impact, typically producing a prioritized ranking (often via a qualitative or quantitative risk matrix) that informs which risks warrant treatment and in what order.

## Why it matters

No organization has unlimited budget or attention to address every identified risk equally — risk assessment is what turns a long, undifferentiated list of possible problems into an actionable, prioritized plan, which is the entire point of doing risk management as a discipline rather than just reacting to whatever incident happens first.

## Core concepts

- **Likelihood and impact**: the two axes nearly every risk-assessment method scores a risk on, usually combined (multiplied, in quantitative methods) into an overall risk rating
- **Qualitative vs. quantitative assessment**: qualitative methods use relative scales (low/medium/high); quantitative methods attempt to assign actual monetary or probabilistic values, which is more precise but requires more data and effort to do credibly
- **Risk matrix**: a common visualization plotting likelihood against impact to categorize risks into priority tiers at a glance
- **Inherent vs. residual risk**: inherent risk is the risk level before any controls are applied; residual risk is what remains after existing controls are factored in — risk-treatment decisions should be based on residual risk, not inherent risk
- **Risk appetite**: an organization's own threshold for how much residual risk it's willing to accept, which varies by organization and directly determines which assessed risks get treated versus accepted

## How it works

1. Take each risk from the risk register produced during risk-identification
2. Estimate its likelihood of occurring, using historical data, threat intelligence, or structured expert judgment where hard data isn't available
3. Estimate its potential impact if it did occur, considering financial, operational, reputational, and regulatory dimensions
4. Combine likelihood and impact (via a risk matrix or a quantitative formula) to produce an overall risk rating, accounting for existing controls to arrive at residual risk
5. Rank risks by their resulting rating to prioritize which ones proceed to risk-treatment first

## Worked example

A company's risk register includes both "a disgruntled insider exfiltrates customer data" and "a minor UI bug displays an incorrect timestamp." Risk assessment scores the first as low-likelihood but very-high-impact, and the second as high-likelihood but very-low-impact — producing different but both legitimate priority rankings, rather than treating every listed risk as equally urgent.

## Attack scenarios

Skipping formal risk assessment and instead addressing risks in whatever order they're reported or happen to be top of mind leads to misallocated security spend — a high-visibility but low-impact issue (a cosmetic bug) can consume disproportionate attention and budget while a low-visibility, high-impact risk (an unreviewed vendor with broad data access) sits untreated simply because nobody scored it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a consistent, documented risk-assessment methodology (qualitative or quantitative, matched to the organization's maturity and available data) applied uniformly across the risk register, base treatment decisions on residual rather than inherent risk, and periodically re-assess as controls and the threat landscape change.

## Revision questions

- Why does risk assessment matter even after risks have already been identified?
- What's the difference between inherent and residual risk, and why should treatment decisions be based on the latter?
- Why might two risks with very different likelihood and impact profiles still both warrant inclusion in a prioritized risk register?
