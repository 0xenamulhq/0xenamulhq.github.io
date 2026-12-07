---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Agent permission boundaries",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 462,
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

Agent permission boundaries are the explicit limits placed on what an AI agent's credentials and tool access allow it to do — the practical implementation of excessive-agency's least-privilege principle.

## Definition

Agent permission boundaries are the concrete authorization scope — which tools, which data, which actions, under which conditions — granted to an AI agent, designed to bound the impact of any single failure (model mistake, jailbreak, injected instruction) to what that specific boundary allows.

## Why it matters

Excessive-agency names the problem (too much permission granted); agent permission boundaries are the actual mechanism — specific scopes, approval gates, and credential limits — used to fix it in a real deployment, which makes this the practical, implementable half of that broader design principle.

## Core concepts

- **Scoped credentials per agent/task**: issuing an agent a narrow, task-specific credential rather than reusing a broad existing service account
- **Action allowlisting**: explicitly enumerating which tool calls an agent may make, rather than granting access to an entire API surface by default
- **Human-approval gates**: requiring explicit human sign-off before an agent executes an action above a defined risk threshold (an irreversible action, a large financial transaction, a bulk delete)
- **Time-boxed and session-scoped permissions**: granting an agent elevated access only for the duration of a specific task, then automatically revoking it
- **Boundary enforcement at the tool/API layer, not just in the prompt**: a permission boundary described only in the system prompt is a suggestion to the model, not a real control — it must be enforced in code the model cannot talk its way around

## How it works

1. Identify the specific task an agent needs to perform and the minimum tool/data access that task actually requires
2. Issue scoped, task-specific credentials rather than reusing an existing broad-access service account
3. Implement an allowlist of permitted actions at the tool-integration layer, independent of what the model's own instructions say it should or shouldn't do
4. Define risk thresholds (irreversibility, financial impact, data sensitivity) that trigger a mandatory human-approval step before execution
5. Periodically review and re-scope granted permissions as the agent's deployed task changes

## Worked example

A DevOps agent tasked with restarting a specific failed service is given a scoped credential that can only call restart_service(name) for a pre-approved allowlist of service names, cannot call any other infrastructure API, and automatically logs every call — rather than being handed the team's general-purpose cloud admin credentials because it was faster to set up that way.

## Attack scenarios

A permission boundary described only in a system prompt ("you may only restart services in the staging environment") is not a real control — a jailbreak or a sufficiently creative prompt-injection payload can talk the model into ignoring that instruction, because the model's own output is the only thing enforcing it; the boundary only holds if it's enforced in code the model's output can't override, at the tool-integration or API layer.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce permission boundaries at the code/API layer, never relying on the system prompt alone to hold the line; scope credentials narrowly and per-task; gate high-impact or irreversible actions behind mandatory human approval regardless of how the request was phrased to the model; and log every action for post-hoc audit.

## Revision questions

- Why is a permission boundary stated only in a system prompt not a real security control?
- How does scoping a credential per-task limit the blast radius of a single compromised or manipulated agent?
- What kinds of actions justify a mandatory human-approval gate, and why?
