---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "MAC",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 422,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dac"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Mandatory Access Control takes the access decision entirely out of the resource owner's hands: a central policy, not individual discretion, decides who can touch what — the model high-security and military/government systems actually use instead of DAC.

## Definition

An authorization model where a central authority defines and enforces access policy based on security labels (classification levels like Confidential/Secret/Top Secret, and clearance levels), and individual resource owners cannot override or grant access beyond what that policy allows.

## Why it matters

In environments where a single mistaken permission grant could leak classified or highly sensitive information, relying on individual users' discretion (as DAC does) is considered an unacceptable risk — MAC removes that discretion entirely in favor of centrally enforced, label-based policy.

## Core concepts

- **Security labels, not ownership**: resources carry a classification label; users carry a clearance level; access is computed purely from comparing the two.
- **Bell-LaPadula and Biba models**: classic formal MAC models — Bell-LaPadula focuses on confidentiality ('no read up, no write down'), Biba focuses on integrity ('no write up, no read down').
- **No user discretion, by design**: even the resource's creator cannot grant access beyond what the central policy allows — this is the defining difference from DAC.
- **Real-world implementations**: SELinux and AppArmor bring MAC-style enforcement to general-purpose operating systems, layered on top of traditional Unix DAC permissions.
- **High administrative overhead**: MAC's rigidity (a feature for security) makes it considerably more operationally complex than DAC, which is why it's reserved for genuinely high-sensitivity environments rather than used everywhere.

## How it works

1. A central authority assigns a security label (classification) to each resource and a clearance level to each user.
2. A user requests access to a resource.
3. The system compares the user's clearance against the resource's classification according to the enforced formal model (e.g. Bell-LaPadula).
4. Access is granted or denied purely by that comparison — no owner override is possible.

## Worked example

Read a plain-language explanation of the Bell-LaPadula model's 'no read up, no write down' rule and explain, in your own words, what specific kind of information leak it's designed to prevent.

## Attack scenarios

A military classified system enforcing Bell-LaPadula prevents a user cleared only to 'Confidential' from ever reading a 'Secret'-labeled document, regardless of whether a well-meaning but mistaken administrator tried to grant them access — the policy, not any individual's discretion, is what holds.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Reserve MAC for environments where centrally enforced, non-overridable policy is genuinely required, understand which formal model (confidentiality- or integrity-focused) fits the actual risk, and budget for its higher administrative overhead compared to DAC or RBAC.

## Revision questions

- What's the fundamental difference between MAC and DAC in terms of who controls access decisions?
- What does Bell-LaPadula's 'no read up, no write down' rule actually prevent?
- Why do real systems like SELinux layer MAC-style enforcement on top of traditional DAC rather than replacing it entirely?
