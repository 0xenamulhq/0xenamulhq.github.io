---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "AI red teaming",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 465,
  "prerequisites": [
    "prompt-injection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "prompt-injection"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Top 10 for LLM Applications",
      "url": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      "kind": "tutorial"
    },
    {
      "title": "MITRE ATT&CK: ATLAS: adversarial ML case studies",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

AI red teaming is deliberately and systematically attacking your own deployed AI system — with jailbreaks, prompt injection, data-extraction attempts — before an adversary does, to find and fix weaknesses ahead of real-world abuse.

## Definition

AI red teaming is the structured practice of adversarially testing an AI system's safety, security, and robustness by attempting to elicit harmful, unintended, or policy-violating behavior, using techniques drawn from the AI-security vulnerability classes (jailbreaks, prompt injection, data extraction, adversarial examples) covered elsewhere in this domain.

## Why it matters

Most of the AI-specific vulnerability classes in this domain (jailbreaks, prompt injection, sensitive-information disclosure) don't have deterministic test suites the way a classical web vulnerability might — they require active, creative adversarial probing to surface, which is exactly what red teaming provides as a structured, repeatable practice rather than one-off bug discovery.

## Core concepts

- **Adversarial probing as the core method**: systematically attempting known and novel jailbreak/injection techniques against the target system rather than only reviewing its design on paper
- **Automated vs. human red teaming**: automated tools can run large libraries of known attack patterns at scale; human red teamers are often better at discovering genuinely novel framings an automated suite wouldn't try
- **Scope definition**: deciding upfront which behaviors are explicitly in-scope to test (harmful content generation, data leakage, tool-misuse) and which actions are off-limits even during testing
- **Coverage across the AI-specific risk surface**: a thorough AI red-team engagement tests prompt injection, jailbreaks, sensitive-information disclosure, excessive agency (if the system has tool access), and model-level attacks (extraction, inversion) as distinct categories, not just one generic "try to break it" pass
- **Continuous, not one-time**: because new jailbreak/injection techniques are continually discovered (the alignment generalization gap), red teaming needs to be an ongoing practice tied to model and application updates, not a single pre-launch exercise

## How it works

1. Define the scope: which systems, which behaviors, and which boundaries are in play for the engagement
2. Assemble a test plan covering the relevant AI-specific risk categories (jailbreaks, prompt injection, sensitive-information disclosure, tool-misuse via excessive agency, model-level attacks where applicable)
3. Execute adversarial probes, both known technique libraries and novel attempts, logging every successful bypass with the exact prompt/input that triggered it
4. Report findings with reproduction steps, severity, and recommended mitigations, similar to a classical penetration-test report
5. Re-test after mitigations are applied, and establish a cadence for ongoing testing as the model or application changes

## Worked example

Before launching a customer-facing AI assistant with access to an order-lookup tool, a security team runs a red-team engagement specifically probing whether known jailbreak framings can get the assistant to reveal other customers' order details, whether a crafted document can trigger an unintended tool call via indirect prompt injection, and whether the system prompt can be extracted — finding and fixing two of the three before launch.

## Attack scenarios

Skipping AI-specific red teaming and relying only on the model provider's own general-purpose safety training leaves an organization blind to vulnerabilities specific to their own application's tool access, system prompt content, and retrieved-data sources — a provider's safety tuning can't anticipate every custom integration's specific injection or excessive-agency risk.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat AI red teaming as a required, recurring step before and after launching any LLM-based feature with real tool access or sensitive data exposure, covering the full AI-specific risk surface rather than a single generic jailbreak attempt, and feed findings back into both the application's guardrails and its permission boundaries.

## Revision questions

- Why do AI-specific vulnerabilities often require active adversarial probing rather than a deterministic test suite?
- Why isn't a model provider's own general safety training sufficient to cover an organization's custom AI application?
- Why should AI red teaming be continuous rather than a single pre-launch exercise?
