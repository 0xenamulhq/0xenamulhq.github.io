---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Secure development",
  "title": "Secure software development",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 111,
  "prerequisites": [
    "software-development-lifecycle"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-development-lifecycle"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "OWASP Software Assurance Maturity Model (SAMM)",
      "url": "https://owasp.org/www-project-samm/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Bolting security on at the end of development is reliably more expensive and less effective than building it in from the first design decision.

## Definition

A set of practices (threat modeling, secure coding standards, code review, security testing) integrated into every phase of the software development lifecycle, rather than treated as a final gate before release.

## Why it matters

The cost and difficulty of fixing a security flaw grows the later it's found — a design flaw found at the architecture stage is a discussion; the same flaw found in production is an incident.

## Core concepts

- **Shift-left**: moving security activities earlier in the lifecycle (design, coding) rather than only at release.
- **Secure coding standards**: language/framework-specific rules (e.g. OWASP's cheat sheets) that prevent whole bug classes by convention.
- **Security code review**: manual or tool-assisted review specifically for security issues, distinct from a normal functional review.
- **Security testing in CI**: SAST/DAST/dependency scanning integrated into the same pipeline as functional tests.
- **Security champions**: developers embedded in teams with extra security training, scaling security review beyond a central team.

## How it works

1. Security requirements are defined alongside functional ones.
2. Architecture is threat-modeled before implementation begins.
3. Code is written against secure coding standards and reviewed for security issues.
4. Automated security testing runs in CI alongside functional tests.
5. Findings are triaged and fixed before release, not after.

## Worked example

Pick a small feature you're building and write its security requirements (what must NOT be possible) alongside its functional requirements, before writing any code.

## Attack scenarios

A team that only runs a security scan right before release discovers architecture-level flaws (like a missing authorization check baked into the data model) at the point where fixing them is most expensive and most likely to be skipped under deadline pressure.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Shift security left into design and coding stages, embed secure coding standards, automate security testing in CI, and review security findings with the same rigor as functional bugs.

## Revision questions

- Why does the cost of fixing a security flaw increase the later it's found?
- What's the difference between SAST and DAST, briefly?
- What does a 'security champion' do differently from a dedicated security team member?
