---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Reporting and follow-up",
  "title": "Reporting",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 225,
  "prerequisites": [
    "finding-risk-rating"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "finding-risk-rating",
    "testing-evidence-collection",
    "remediation-recommendations",
    "safe-validation",
    "retesting",
    "security-reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "PortSwigger: reporting and communicating findings",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "HackerOne: Hacktivity (learn how strong reports read)",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Web Security Testing Guide: reporting",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A finding nobody understands or can reproduce is a finding that does not exist. Reporting is where your testing becomes value: it must tell a busy executive why to care, and tell a developer exactly what to fix.

## Definition

The written output of a test: clear, reproducible, risk-rated findings with evidence, business impact and remediation, written for two audiences (decision-makers and engineers).

## Why it matters

Bounty payouts, client trust and hiring decisions all hinge on report quality. Two testers can find the same bug; the one who writes the better report gets the better outcome.

## Core concepts

- **Title**: names the bug and the place ("Stored XSS in profile bio allows account takeover of other users").
- **Summary**: 3-4 lines of impact in plain language.
- **Steps to reproduce**: numbered, copy-pasteable, with exact requests ([Testing evidence collection](../topics/testing-evidence-collection/)).
- **Impact**: what an attacker gains, who is affected, any chain.
- **Severity**: reasoned rating ([Finding risk rating](../topics/finding-risk-rating/)).
- **Remediation**: specific fix plus patched code ([Remediation recommendations](../topics/remediation-recommendations/)).

## How it works

Write while testing, not after. Per finding: summary → affected asset → steps → evidence → impact → fix. Then add an executive summary and scope/method notes at the top of the engagement report. Have someone (or yourself, a day later) follow your steps cold.

## Worked example

Four-line executive summary for a lab IDOR:
1. **What:** any signed-in user can read other users' orders by changing the order ID.
2. **Impact:** customer names, addresses and purchase history are exposed at scale.
3. **Likelihood:** trivial, no special tools; IDs are sequential.
4. **Fix:** enforce an ownership check server-side on every order lookup.

Then the engineer section: the two test accounts, the exact request pair, the response diff, and the patched query that filters by `user_id`.

## Where to learn (free resources)

Read many disclosed HackerOne reports and note structure; PortSwigger and OWASP guidance; write up every lab you do in your own write-up folder.

## Defences

Quality control: peer review, a template, reproducibility check, spell-check, and removing sensitive data from screenshots.

## Revision questions

- Who are the two audiences of a report?
- What belongs in an executive summary?
