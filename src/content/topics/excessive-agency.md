---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Excessive agency",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 459,
  "prerequisites": [
    "ai-agents"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ai-agents"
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
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Excessive agency is giving an AI agent more autonomy, tool access, or permission scope than its actual task requires, so that when something goes wrong (a jailbreak, an injection, a model mistake) the blast radius is much larger than necessary.

## Definition

Excessive agency is an LLM application design flaw in which an agent is granted functionality, permissions, or autonomy beyond what its intended use case requires, increasing the potential impact of any downstream failure — whether from a bug, a hallucination, a jailbreak, or a prompt injection.

## Why it matters

It's the single design principle that determines how bad a successful attack on any other part of an agentic system actually gets: the same jailbreak or injection that's a minor annoyance against a read-only agent can be a serious incident against an agent that can send money, delete data, or send messages on a user's behalf.

## Core concepts

- **Functionality creep**: granting an agent broad tool access "in case it's useful" rather than scoping it tightly to the task at hand
- **Permission scope vs. task scope**: an agent's granted permissions should match what its specific task requires, not the maximum the underlying account or API key could do
- **Autonomy vs. human-in-the-loop**: how many steps an agent can take unsupervised before a human reviews or approves, which bounds how far a single bad decision can propagate
- **Irreversible actions as the key risk multiplier**: a mistaken read is usually low-impact; a mistaken delete, send, or payment is not, so irreversibility should drive how much human oversight a given tool call needs
- **Least privilege, applied to agents**: the same principle that governs human and service-account permissions applies directly to what tools and scopes an agent is given

## How it works

1. Define the agent's actual task and the minimum set of tools/permissions needed to accomplish it
2. Grant access scoped to that minimum, rather than reusing a broad existing API key or service account out of convenience
3. Classify the agent's available actions by reversibility and impact, and require human approval for the higher-impact ones
4. Monitor and log every tool call the agent makes, so unexpected or excessive actions are visible after the fact even if not blocked beforehand
5. Periodically review and re-scope the agent's permissions as its task or deployment context changes

## Worked example

A customer-support agent is built to answer billing questions and is wired up with a full admin-level database connection "to keep things simple," when its actual task only ever requires read access to a customer's own billing records — meaning a successful prompt injection against this agent could potentially read or modify any customer's data, not just the one the conversation is about.

## Attack scenarios

Excessive agency is rarely the vulnerability that gets exploited directly — it's the force multiplier that turns an otherwise-contained failure in another layer (jailbreak, prompt injection, hallucination) into a severe incident, because the agent's own permissions, not the attack technique, set the ceiling on how much damage a single successful manipulation can do.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scope every agent's tool access and credentials to the minimum its task requires (least privilege), require human approval for irreversible or high-impact actions regardless of how confident the agent seems, and log all tool calls for post-hoc review even when not blocking them in real time.

## Revision questions

- Why is excessive agency described as a "force multiplier" rather than a vulnerability in its own right?
- What role does reversibility play in deciding which agent actions need human approval?
- How does least privilege for AI agents differ from — or resemble — least privilege for human user accounts?
