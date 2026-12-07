---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Insecure tool integration",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 460,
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
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Insecure tool integration is wiring an AI agent to a real tool (a database, an email sender, a shell) without the same validation, authentication, and least-privilege controls you'd put around any other automated caller of that tool.

## Definition

Insecure tool integration is a design flaw in which the glue code connecting an LLM agent to an external tool or API fails to independently validate inputs, enforce authentication/authorization, or bound what the tool can do, instead trusting the model's output as if it were already-vetted application logic.

## Why it matters

The tool-calling mechanism itself (see tool-calling) is just a protocol for the model to request an action — it's the integration code around it that decides whether that request actually gets validated before execution, and a weak integration is where a model mistake, jailbreak, or injected instruction turns into a real exploit against the underlying system.

## Core concepts

- **Trusting model output as pre-validated**: the core mistake — treating a model-generated tool call the way you'd treat code you wrote yourself, rather than untrusted input
- **Direct pass-through to a sensitive API**: forwarding model-generated parameters straight into a database query, shell command, or internal API with no intermediate validation layer
- **Missing authentication/authorization at the tool boundary**: a tool that executes with the integration's own broad credentials rather than the requesting user's actual permission level
- **Error messages as an information leak**: a tool integration that returns raw internal error output to the model (and from there, potentially to the user) can leak schema details, stack traces, or internal paths
- **The same input-validation discipline that applies to any API integration applies here**: nothing about an LLM being the caller changes what counts as a dangerous, unvalidated input reaching a sensitive sink

## How it works

1. Define the tool's schema and the actual function or API call it maps to
2. Receive a tool-call request from the model, including model-generated arguments
3. In a secure integration, validate those arguments against expected types, ranges, and allowlists before passing them to the underlying function
4. Execute the underlying function using credentials scoped to what the current user/context is actually authorized to do, not a shared high-privilege service account
5. Return a sanitized result to the model, withholding internal error detail or data the user isn't authorized to see

## Worked example

A support-ticket assistant is wired to a run_sql(query) tool that passes the model's generated SQL string directly to the production database using a service account with full read/write access, with no query validation or parameterization — the model-generated SQL goes straight to the database exactly as written.

## Attack scenarios

Because the model's tool-call arguments can themselves be influenced by attacker-controlled upstream content (a prompt-injection payload in a document the agent reads, or a jailbroken direct request), an integration that executes those arguments unvalidated and with excessive credentials turns the underlying vulnerability class into whatever the tool itself exposes — SQL injection if the tool runs raw queries, command injection if it shells out, data exfiltration if it reads broadly-scoped files — with the LLM acting as an unwitting intermediary rather than the actual vulnerability.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat every tool-call argument the model generates as untrusted input requiring the same validation, parameterization, and allowlisting you'd apply to any other external caller's input; scope each tool integration's credentials to least privilege rather than a shared high-privilege account; and strip internal error detail before it reaches the model's context.

## Revision questions

- Why is a model-generated tool-call argument not safe to treat as pre-validated application logic?
- How does an insecure tool integration turn a prompt-injection bug into a concrete exploit like SQL injection?
- Why does credential scoping matter at the tool-integration layer specifically, separate from validating the arguments themselves?
