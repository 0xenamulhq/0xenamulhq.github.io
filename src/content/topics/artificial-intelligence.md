---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Artificial Intelligence",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 431,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Stanford: AI Index Report",
      "url": "https://aiindex.stanford.edu/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Understanding AI as a field — not just 'the chatbot' — is what lets a security practitioner reason about a genuinely new attack surface, instead of pattern-matching every AI-related question onto web-app vulnerabilities that don't quite apply.

## Definition

The broad field of building systems that perform tasks normally requiring human intelligence (reasoning, learning, perception, language understanding); machine learning is the dominant modern approach to building such systems, though AI as a field predates and extends beyond ML.

## Why it matters

AI security as a discipline only makes sense once it's clear what's actually being secured: not a single technology, but a broad category of systems (rule-based expert systems, statistical ML, deep neural networks, large language models) each with different failure modes and attack surfaces.

## Core concepts

- **AI is the broad field; ML is one approach within it**: not every AI system is a machine-learning system, though most modern, widely-deployed ones are.
- **Narrow vs general AI**: today's deployed systems (including LLMs) are narrow AI — highly capable at specific tasks, without general human-like reasoning across arbitrary domains.
- **Rule-based vs learned systems**: older AI approaches (expert systems, decision trees written by hand) differ fundamentally from learned systems trained on data — with very different security considerations.
- **The rapid shift toward deep learning**: most of what's currently called 'AI' in security discussions refers specifically to deep-learning-based systems, a subset of the broader field.
- **Security implications scale with capability and autonomy**: a simple rule-based classifier has a much smaller attack surface than an autonomous AI agent with tool access — the specific type of AI system matters enormously for threat modeling.

## How it works

1. A problem is identified that historically required human judgment or perception.
2. An approach is chosen: hand-coded rules, statistical methods, or learned models (machine learning).
3. The system is built, trained (if applicable), and evaluated against the target task.
4. The deployed system performs the task, with its specific architecture determining its capabilities, limitations, and attack surface.

## Worked example

Pick three AI systems you interact with regularly (a spam filter, a recommendation engine, a chatbot) and classify each as rule-based or learned, narrow or general, to build the habit of asking 'what kind of AI system is this, actually' before reasoning about its security.

## Attack scenarios

A security review that treats 'the AI' as one monolithic thing to secure, rather than identifying whether it's a simple classifier, a deep neural network, or an autonomous tool-calling agent, will miss that each of these has a completely different realistic threat model.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- What's the difference between AI as a field and machine learning as an approach within it?
- Why does 'narrow vs general AI' matter for realistically threat-modeling a system?
- Why would a rule-based expert system and a deep neural network have meaningfully different attack surfaces?
