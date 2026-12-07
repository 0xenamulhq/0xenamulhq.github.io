---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Risk and policy",
  "title": "Security controls",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 472,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "risk-treatment"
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
    },
    {
      "title": "CIS Controls",
      "url": "https://www.cisecurity.org/controls",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Security controls are the actual safeguards — technical, administrative, or physical — put in place to reduce a specific risk, and they're the concrete thing risk-treatment decisions turn into once mitigation is chosen as the strategy.

## Definition

Security controls are the specific safeguards implemented to prevent, detect, or respond to a security risk, generally classified as technical (firewalls, encryption, access control systems), administrative (policies, training, background checks), or physical (locks, badges, cameras), and further categorized by function as preventive, detective, or corrective.

## Why it matters

Controls are the layer where risk-management decisions become something concrete and testable — a risk-treatment decision to "mitigate" isn't real until a specific control is selected, implemented, and verified to be working, which is why most compliance frameworks (ISO 27001 Annex A, NIST SP 800-53, CIS Controls) are ultimately structured as control catalogs.

## Core concepts

- **Technical, administrative, physical**: the three broad control categories, each addressing a different class of risk and often needed in combination for a single risk
- **Preventive, detective, corrective**: controls by function — preventing an incident from occurring, detecting one that's already happening, or correcting/recovering from one that's occurred — a mature program layers all three rather than relying on prevention alone
- **Defense in depth**: deliberately layering multiple controls so that a single control's failure doesn't result in total exposure
- **Control catalogs**: standardized lists of controls (CIS Controls, NIST SP 800-53, ISO 27001 Annex A) that organizations select from and map to their own identified risks, rather than inventing controls from scratch
- **Control effectiveness testing**: a control that's implemented but never tested for whether it actually works as intended (a backup that's never restored, a firewall rule that's never verified) provides false assurance

## How it works

1. Start from a risk-treatment decision to mitigate a specific risk
2. Select an appropriate control (or combination of controls) from a recognized catalog or custom-designed to address that specific risk, considering technical, administrative, and physical options
3. Classify the control by function (preventive, detective, corrective) to ensure the overall program isn't relying purely on prevention
4. Implement the control and document its intended effect and scope
5. Periodically test the control's actual effectiveness (not just its presence) and feed findings into the organization's audit and continuous-improvement cycle

## Worked example

To treat the risk of a successful phishing-driven account compromise, an organization layers three controls: security-awareness training (administrative, preventive), mandatory multi-factor authentication (technical, preventive), and anomalous-login alerting (technical, detective) — so that even if the training fails to stop one employee from clicking a phishing link, MFA and detection provide additional layers of defense rather than the whole program depending on one control.

## Attack scenarios

An organization that implements a control once and never tests its actual effectiveness often discovers the gap only during an incident: backups that were configured but never successfully restored, a firewall rule that was supposed to block a port but was misconfigured from day one, or an access-review process that exists on paper but hasn't actually run in over a year.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Layer controls across technical, administrative, and physical categories and across preventive, detective, and corrective functions (defense in depth), select from recognized control catalogs where possible rather than reinventing controls ad hoc, and test control effectiveness on a regular schedule rather than assuming implementation equals ongoing function.

## Revision questions

- Why does defense in depth matter even when a single control seems sufficient on its own?
- What's the difference between a preventive, detective, and corrective control, and why does a mature program need all three?
- Why is testing a control's effectiveness different from and more important than just confirming it was implemented?
