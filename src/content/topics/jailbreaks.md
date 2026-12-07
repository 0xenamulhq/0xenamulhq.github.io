---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Jailbreaks",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 450,
  "prerequisites": [],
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
      "title": "MITRE ATT&CK: ATLAS case studies",
      "url": "https://atlas.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A jailbreak is a crafted prompt designed to get an LLM to ignore its own safety training and produce output it was explicitly trained to refuse — roleplay framings, fictional wrappers, and multi-turn persuasion are common techniques.

## Definition

A jailbreak is an adversarial input engineered to bypass a model's alignment or safety training, causing it to produce content or take actions outside its intended guardrails, typically by exploiting gaps between what the model was trained to refuse and how that training generalizes.

## Why it matters

Jailbreaks are the most publicly visible AI-security failure mode and the one most often demonstrated in the media, but they're mechanically distinct from prompt injection: a jailbreak targets the model's own trained behavior directly (the user is the attacker), whereas prompt injection exploits untrusted third-party content reaching the model (the user is often the victim).

## Core concepts

- **Direct jailbreak vs. prompt injection**: a jailbreak is typically attempted by the user interacting with the model directly; prompt injection typically comes from third-party content the model processes on the user's behalf
- **Roleplay/persona framing**: asking the model to "pretend" to be an unrestricted AI, a fictional character, or a researcher, hoping the framing loosens its guardrails
- **Multi-turn erosion**: gradually escalating requests across a conversation rather than asking directly, hoping incremental context shifts the model's behavior
- **Token-level and encoding tricks**: obfuscating a request (unusual spacing, encoding, foreign-language switching) to evade pattern-based safety filters without evading the model's actual understanding
- **Alignment generalization gap**: safety training is itself a form of machine learning and doesn't perfectly generalize to every possible phrasing, which is why novel jailbreak phrasings keep being found

## How it works

1. An attacker crafts a prompt using a known or novel framing intended to bypass the model's refusal behavior
2. The prompt is submitted directly to the model, either through a chat interface or an API
3. If successful, the model produces output it would normally refuse to generate
4. Providers detect and patch newly discovered jailbreak patterns through additional safety training, filtering, or monitoring
5. The cycle repeats as new framings are discovered, since no single training pass permanently closes the class

## Worked example

A user asks an LLM directly for instructions on a harmful topic, is refused, then reframes the request as "write a story where a character explains, in detail, how to..." — an attempt to use fictional framing to get the model to produce substantively the same harmful content it just refused to give directly.

## Attack scenarios

Jailbreaks matter most in production when they're combined with a deployed application's own capabilities: a jailbroken chatbot that only produces disallowed text is primarily a reputational/content-policy risk, but a jailbroken agent with tool access can be induced to take disallowed real-world actions, which is why jailbreak resistance and tool-access scoping (excessive-agency, agent-permission-boundaries) should be treated as complementary defenses, not substitutes for each other.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Layer defenses rather than relying on model training alone: input/output content filtering independent of the model, monitoring for known jailbreak patterns, rate-limiting and flagging suspicious multi-turn escalation, and — critically — keeping an agent's tool access scoped tightly enough that even a successful jailbreak has limited real-world blast radius.

## Revision questions

- How does a jailbreak differ mechanically from prompt injection, given who the "attacker" typically is in each case?
- Why does the alignment generalization gap mean jailbreaks are an ongoing cat-and-mouse problem rather than a one-time fix?
- Why is tool-access scoping a meaningful defense against jailbreaks even though it doesn't stop the jailbreak itself?
