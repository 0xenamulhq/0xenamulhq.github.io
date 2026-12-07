---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "AI threat modeling",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 466,
  "prerequisites": [
    "threat-modeling"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "threat-modeling"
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
      "title": "MITRE ATT&CK: ATLAS matrix",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

AI threat modeling is applying the same structured "what could go wrong and how" process used in classical threat-modeling to an AI system specifically — accounting for the model's training pipeline, its data sources, its tool access, and its inference interface as distinct attack surfaces.

## Definition

AI threat modeling is the practice of systematically identifying potential threats, attack surfaces, and failure modes specific to an AI system's full lifecycle — data collection, training, fine-tuning, deployment, and inference — using frameworks adapted for ML-specific risks alongside classical application-security threat modeling.

## Why it matters

A generic application threat model misses AI-specific attack surfaces entirely (training-data poisoning, prompt injection, model extraction) because those risks don't exist in non-ML systems — AI threat modeling extends the same discipline threat-modeling already applies to classical software to cover the additional surfaces an ML pipeline introduces.

## Core concepts

- **Lifecycle-stage thinking**: separately considering threats at the data-collection, training, fine-tuning, and inference stages, since each has distinct attack surfaces and actors
- **MITRE ATLAS**: a knowledge base of adversarial ML tactics and techniques, structured similarly to MITRE ATT&CK, purpose-built for mapping AI-specific threats
- **Asset identification for AI systems**: beyond the usual assets (data, infrastructure, credentials), an AI threat model needs to separately consider the trained model itself, the training/fine-tuning datasets, and any retrieval indexes as distinct assets with their own value and exposure
- **Combining classical and AI-specific threat categories**: a complete AI threat model layers prompt injection, data poisoning, and model extraction on top of — not instead of — the classical application threats (access control, injection, misconfiguration) that still apply to the surrounding application
- **Trust boundaries specific to AI pipelines**: where does untrusted data enter (training data source, retrieval index, user input), and where does the model's output cross into a sensitive sink (a tool call, a rendered page, a database query)

## How it works

1. Diagram the AI system's full lifecycle: data sources, training/fine-tuning pipeline, model storage, and inference-serving interface
2. For each stage, identify what an attacker could do (poison training data, extract the model via inference queries, inject instructions via retrieved content) and what asset or trust boundary that threat targets
3. Cross-reference identified threats against a structured catalog like MITRE ATLAS to ensure coverage of known AI-specific attack techniques, not just ones that come to mind unprompted
4. Layer in classical application-security threats for every non-ML component the AI system depends on (the API layer, the database, the authentication system)
5. Prioritize identified threats by likelihood and impact, and feed the output into both the system's design decisions and its red-teaming test plan

## Worked example

A team building a RAG-based internal assistant threat-models the full pipeline: the retrieval index (indirect-prompt-injection via a poisoned source document, and cross-tenant leakage via missing query-time permission checks), the inference API (model extraction via high-volume querying), and the underlying web application (classical access-control and injection risks) — producing a threat list that spans both the AI-specific and conventional application layers.

## Attack scenarios

Threat-modeling only the classical application layer around an AI feature (the login flow, the API gateway) while treating the model itself as a trusted black box misses the entire class of AI-specific risks covered elsewhere in this domain — training-data poisoning, prompt injection, and model extraction all require deliberately extending the threat model's scope to include the ML pipeline itself as a first-class asset.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a lifecycle-stage approach that explicitly covers data collection, training, fine-tuning, and inference as distinct attack surfaces; cross-reference against MITRE ATLAS to catch AI-specific threats a generic review might miss; and treat the threat model as a living document updated as the model, its data sources, or its tool access change.

## Revision questions

- Why does threat-modeling only the application layer around an AI feature miss an entire class of risk?
- What does MITRE ATLAS provide that a generic threat-modeling framework doesn't?
- Why should an AI threat model separately consider each lifecycle stage (data, training, fine-tuning, inference) rather than treating the system as one monolithic asset?
