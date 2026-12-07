---
{
  "domain": "b17-ai-and-machine-learning-security",
  "subject": "AI security",
  "title": "Insecure output handling",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 452,
  "prerequisites": [],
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
      "title": "OWASP: Cross Site Scripting (XSS)",
      "url": "https://owasp.org/www-community/attacks/xss/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Insecure output handling is treating an LLM's generated text as safe-by-default and passing it directly into a sensitive sink — a browser, a shell, a database query — the same mistake that causes XSS and injection bugs in traditional web apps, just with the model as the new untrusted-input source.

## Definition

Insecure output handling is a vulnerability class in which an application fails to validate or sanitize LLM-generated output before passing it to a downstream component (a browser DOM, a shell command, a SQL query, a code interpreter) that interprets specific syntax as executable rather than as plain text.

## Why it matters

It reframes a very old class of bug (XSS, command injection, SQL injection) around a new untrusted source: the model itself. Because an LLM's output can itself be influenced by an attacker — via a jailbreak, prompt injection, or just unlucky generation — any application that trusts model output implicitly inherits every downstream vulnerability class that trusting user input implicitly would.

## Core concepts

- **The model's output is attacker-influenceable, even if the model itself isn't attacker-controlled**: prompt injection or jailbreaks can cause the model to emit attacker-chosen content
- **Common unsafe sinks**: rendering model output as raw HTML (XSS), passing it to a shell (command injection), interpolating it into a SQL query (SQL injection), or executing it as code
- **The fix is identical to the fix for any other untrusted-input-to-sink problem**: output encoding, parameterization, and sandboxing — not something specific to AI
- **Markdown/rich-text rendering risk**: chat UIs that render model output as Markdown or HTML are a particularly common vector, since Markdown renderers can be tricked into emitting raw HTML/JS
- **Code-execution tools compound the risk**: an agent that both generates code and executes it creates a tight loop where unsafely-handled output becomes unsafely-executed code

## How it works

1. The application sends a prompt to an LLM and receives generated text in response
2. The application passes that text, with insufficient validation, into a downstream sink expecting plain data but capable of interpreting certain syntax specially
3. If the model's output happens to contain (or was manipulated into containing) that special syntax, the sink executes or renders it as something other than inert text
4. The resulting behavior — a script running in a browser, a command running in a shell — executes with the application's own privileges, not the model's
5. The impact mirrors the classic vulnerability the sink was already susceptible to (XSS, command injection, SQLi), with the LLM as the new delivery mechanism

## Worked example

A chat UI renders the model's responses directly as HTML for rich formatting. An attacker crafts a prompt-injection payload inside a document the model is asked to summarize, which causes the model's summary output to include a `<script>` tag; the chat UI renders it unsanitized, and the script executes in the victim's browser in the chat application's origin — a straightforward stored-XSS chain with the LLM as an unwitting intermediary.

## Attack scenarios

This vulnerability class is dangerous specifically because developers often implicitly trust AI-generated output more than user-submitted input, treating "the model said it" as inherently safer than "the user typed it" — but since the model's output can be influenced by attacker-controlled upstream content (via prompt injection), that trust is misplaced, and every downstream sink needs exactly the same validation it would need for raw user input.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply the same output-encoding and sanitization to LLM-generated content that you would to any other untrusted input before it reaches a sensitive sink: HTML-encode before rendering, parameterize before querying a database, and never pass model output directly to a shell or code-execution context without strict validation or sandboxing.

## Revision questions

- Why is this vulnerability class essentially XSS/injection with a new untrusted source, rather than a genuinely new category of bug?
- Why do developers tend to under-sanitize AI-generated output compared to user-submitted input, and why is that assumption wrong?
- What's the correct fix, and why is it identical to fixing the equivalent classical vulnerability?
