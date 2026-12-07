---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "AI agents",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 445,
  "prerequisites": [
    "tool-calling"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tool-calling"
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
      "title": "Google: Introduction to Large Language Models",
      "url": "https://developers.google.com/machine-learning/resources/intro-llms",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

An AI agent is an LLM wired up to take actions — calling tools, browsing the web, running code — in a loop, rather than just producing a single text response, so it can pursue a multi-step goal somewhat autonomously.

## Definition

An AI agent is a system built around an LLM that can plan, call external tools or APIs, observe the results, and iterate, typically in a loop (plan → act → observe → repeat) until a goal is satisfied or a stopping condition is reached.

## Why it matters

Agents are where AI security stops being purely an information-disclosure problem and becomes an actions-taken-on-your-behalf problem: a jailbroken or injected chatbot that only talks is a privacy incident, but a jailbroken or injected agent with tool access (email, file system, payment APIs) can take real-world action, which is why excessive-agency and insecure-tool-integration exist as distinct, higher-severity risk categories.

## Core concepts

- **The agent loop**: plan a next step, act (often via a tool call), observe the result, and decide whether to continue or stop
- **Tool access as the agent's capability boundary**: an agent can only do what the tools it's wired to allow — see tool-calling and agent-permission-boundaries
- **Autonomy level**: agents range from fully human-supervised (approve every action) to fully autonomous (run unattended for many steps)
- **Memory/state across steps**: agents often carry context or scratchpad state between loop iterations, which can itself become a target for injected instructions to persist
- **Emergent multi-step risk**: a sequence of individually low-risk actions can combine into a high-impact outcome the designer never explicitly authorized

## How it works

1. Give the agent a goal, a set of available tools, and a system prompt describing how to use them
2. The agent's LLM reasons about what action to take next and emits a tool call
3. The orchestrating framework executes the tool call and returns the result to the agent's context
4. The agent incorporates the result and decides on the next action, repeating the loop
5. The loop ends when the agent determines the goal is met, hits a step limit, or a human intervenes

## Worked example

A coding agent is given access to a code-execution tool, a file-read/write tool, and a git-commit tool. Given the goal "fix the failing test," it reads the test file, reasons about the bug, edits the source file, re-runs the test tool to check, and commits the fix — all without a human approving each individual step.

## Attack scenarios

An agent's tool access turns every upstream LLM vulnerability into a potential real-world action: prompt injection delivered through a document the agent reads, or a jailbreak against its system instructions, can cause the agent to call a tool the user never intended — sending an email, deleting a file, making a purchase — because the agent has no independent judgment beyond what its training and guardrails provide, and acts on whatever instructions reach its context, regardless of their source.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scope each agent's tool access to the minimum needed for its task (least privilege, see agent-permission-boundaries), require human approval for irreversible or high-impact actions, log every tool call for audit, and never let an agent's own output directly trigger a sensitive action without a policy or approval layer in between.

## Revision questions

- Why does tool access turn an information-disclosure risk into an actions-taken risk?
- What is the agent loop, and at which step does an injected instruction typically take effect?
- Why should irreversible actions require human approval even in an otherwise autonomous agent?
