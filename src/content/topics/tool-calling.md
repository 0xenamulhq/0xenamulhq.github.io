---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI fundamentals",
  "title": "Tool calling",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 446,
  "prerequisites": [
    "ai-apis"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ai-apis"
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

Tool calling (also called function calling) is the mechanism that lets an LLM request that an external function be run on its behalf — like looking up a database record or sending an email — instead of just producing text.

## Definition

Tool calling is a protocol in which an LLM is given a schema describing available functions (name, parameters, description), and the model's output can include a structured request to invoke one of them, which the surrounding application executes and returns the result of.

## Why it matters

Tool calling is the specific mechanism that gives AI agents their capability — without it, an LLM can only produce text. Understanding how it works mechanically is necessary to reason about excessive-agency and insecure-tool-integration, since both risks live in the gap between "what the model requests" and "what the application actually lets it do."

## Core concepts

- **Function/tool schema**: a structured description (name, parameters, description) of each tool the model is allowed to request
- **The model doesn't execute the tool itself**: it emits a structured request, and the surrounding application code is what actually runs it — the model's "decision" and the system's "execution" are separate steps, and the latter is where security enforcement belongs
- **Parallel and sequential tool calls**: more capable agent frameworks can chain multiple tool calls across a multi-step task
- **Tool descriptions as an injectable surface**: if a tool's description or a document is attacker-controlled, it can itself contain injected instructions that influence which tool the model decides to call
- **Validating tool-call arguments**: because the model generates the arguments, they must be validated by the application just like any other user-influenced input before execution

## How it works

1. Define a tool schema the model can see, specifying the function name, its parameters, and a natural-language description of what it does
2. Send the user's request plus the tool schema to the LLM
3. The model, if it determines a tool is needed, returns a structured call (function name and arguments) instead of plain text
4. The application validates the requested call and arguments, executes the actual function, and returns the result to the model
5. The model incorporates the tool's result into its next response or next tool call

## Worked example

A travel-booking assistant is given a search_flights(origin, destination, date) tool. A user asks "find me a flight from Boston to Chicago next Friday," the model emits a tool call with those parameters extracted from the natural-language request, the application executes the actual flight search against a real API, and the model turns the structured results back into a readable answer.

## Attack scenarios

Because the model generates the tool-call arguments from its context — which can include attacker-influenced text from a document, email, or earlier conversation turn — an application that executes tool calls without validating their arguments can be manipulated into calling a legitimate tool with attacker-chosen parameters (e.g., a send_email tool called with an attacker-supplied recipient and exfiltrated content), which is the mechanical core of how prompt injection becomes a real-world action via an agent.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Validate every tool-call argument the same way you'd validate any other untrusted input reaching a sensitive function — allowlist expected values, bound parameter ranges, and never let tool-call arguments directly construct a command or query string without sanitization. Keep tool descriptions and schemas out of reach of user-influenced content where possible, since an attacker who can edit a tool's description can also influence the model's tool-selection behavior.

## Revision questions

- Why is the distinction between "the model requests a tool call" and "the application executes it" security-critical?
- How can a document the model reads influence which tool gets called and with what arguments?
- What validation should an application perform on model-generated tool-call arguments before executing them?
