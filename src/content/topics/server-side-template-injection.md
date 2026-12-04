---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Server-Side Template Injection",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 159,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cross-site-scripting-xss",
    "command-injection",
    "nosql-injection",
    "file-upload-vulnerabilities",
    "input-validation",
    "insecure-deserialization",
    "sql-injection"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Server-side template injection",
      "url": "https://portswigger.net/web-security/server-side-template-injection",
      "kind": "tutorial"
    },
    {
      "title": "CWE-1336: Improper Neutralization of Special Elements Used in a Template Engine",
      "url": "https://cwe.mitre.org/data/definitions/1336.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Testing for Server-side Template Injection",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "OWASP Injection Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "Hack The Box Academy (web modules)",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Web apps often build pages from **templates**: a skeleton with placeholders that get filled in, like a mail-merge letter. Server-side template injection (SSTI) is when your input ends up inside the template *as template code*, not as a value the template displays. Because templates can run expressions and reach the language underneath, this often leads to running code on the server.

Analogy: a form letter says "Dear [name]". Normally the office types your name into the blank. SSTI is when the office pastes your text into the *instructions* for producing the letter, and your text says "and also attach the contents of the safe".

## Definition

SSTI (CWE-1336) is a flaw where user input is embedded into a server-side template in a way that lets the input be interpreted by the template engine. Impact ranges from information disclosure to, in many engines, full remote code execution, because template engines expose access to objects and functions of the host language.

## Why it matters

- In many engines SSTI leads straight to **remote code execution**, so it is high impact.
- It is a favourite of certification labs and bug bounties, and it rewards understanding how a specific engine evaluates expressions.
- It sharpens the general injection instinct while adding a new interpreter (the template engine) to your mental library.

## Mental model

> **A template engine is an interpreter. SSTI is injection where the interpreter is the template engine, so your input can become an *expression the engine evaluates* instead of text it prints.**

Two questions decide everything:

1. **Does my input reach the template as code?** This happens when the app builds a template *from* user input (dynamic templates), rather than passing user input *as data into* a fixed template. The second is safe; the first is the bug.
2. **Which engine is it?** Jinja2, Twig, Freemarker, Velocity, ERB and others have different syntax and different reachable capabilities, so confirmation and impact differ per engine.

Distinguishing "template built from input" (dangerous) from "input rendered by a template" (safe) is the whole concept.

## Core concepts

- **Templating engine**: software that turns a template plus data into output (Jinja2 in Python/Flask, Twig in PHP, Freemarker/Velocity in Java, ERB in Ruby, etc.).
- **Data context vs code context**: passing `name` *to* a template is data; concatenating `name` *into* the template string is code. SSTI lives only in the second.
- **Expression evaluation**: templates can evaluate expressions and often reach the host language's objects, which is why RCE is common.
- **Engine fingerprinting**: small, safe probes reveal which engine is running, because each evaluates basic expressions differently.
- **Sandboxing**: some engines offer sandboxed modes; they reduce but do not always eliminate risk, and have been escaped.

## How it works

The unsafe pattern is building the template from input. In a Flask/Jinja2 app:

```python
# DANGEROUS: user input becomes part of the template source
template = "<p>Hello " + request.args["name"] + "</p>"
return render_template_string(template)
```

Here `name` is not data passed to a template; it *is* part of the template, so anything in it that looks like Jinja2 syntax is evaluated by the engine. The safe version passes the value as data:

```python
# SAFE: fixed template, user input is data
return render_template_string("<p>Hello {{ name }}</p>", name=request.args["name"])
```

To confirm SSTI in a lab you submit a tiny arithmetic expression in the engine's syntax and see whether the *result* appears instead of the literal text. If `{{ 7*7 }}`-style input renders as `49`, the engine evaluated it — that is the proof. What comes after confirmation (reaching the host language) is engine-specific and is exactly what the PortSwigger labs teach step by step.

## Deep dive

### "Built from input" vs "input into a fixed template"
This single distinction separates a catastrophic bug from normal, safe templating. Normal apps render fixed templates and pass user data into them; the engine auto-escapes that data for output (which is also why it usually is not XSS). SSTI appears when a developer makes the *template itself* dynamic — often for a feature like customisable emails, themes, or user-editable report formats. When you review code, the red flag is a template string concatenated from, or chosen by, user input.

### Why SSTI so often becomes RCE
Template engines are designed to be expressive: they evaluate expressions and, to support real features, expose objects from the host language. That expressiveness is the danger. Once your input is evaluated as an expression, you can often walk the object graph of the language to reach functions that read files or run commands. The specifics differ by engine, but the reason is the same everywhere: an interpreter with access to the runtime is now taking your input as code.

### Fingerprint before anything else
Because capabilities and syntax are engine-specific, experts first identify the engine with small, safe probes that behave differently per engine, then look up that engine's documented behaviour. Guessing payloads blindly wastes time and risks noisy, destructive actions; identifying the engine turns exploitation into reading the manual.

### SSTI vs XSS
Both can involve `{{ }}`-looking input, but they are different: XSS runs in the *browser* and is about HTML/JS output; SSTI runs on the *server* inside the template engine. A quick way to tell them apart in a lab is whether a server-side expression is *evaluated* (SSTI) or merely reflected and executed in the browser (XSS).

## Worked example

On PortSwigger's "Basic server-side template injection" lab:

1. Find a feature that reflects input (often a preview or a customisable field).
2. Submit a minimal arithmetic expression in a template syntax and check whether the *computed result* appears. That confirms evaluation.
3. Use a safe probe to fingerprint the engine, then read that engine's docs/lab guidance for how expressions reach the runtime.
4. Write, in one sentence, why this feature built the template from input. The design mistake is the real finding; the payload is a consequence.

## Attack scenarios

- Remote code execution on the server (common across many engines).
- Reading server-side files, configuration and secrets via template expressions.
- Information disclosure even where RCE is blocked by a sandbox.
- Using the foothold for privilege escalation and lateral movement.

## Whitebox: source to sink

Vulnerable (template built from input):

```python
# SOURCE: request param   SINK: render_template_string on a built template
return render_template_string("Hi " + request.args["name"])
```

Safe (fixed template, input as data):

```python
return render_template_string("Hi {{ name }}", name=request.args["name"])
```

In review, search for template-rendering calls whose template argument is concatenated from, or selected by, user input. A fixed template string with variables passed separately is safe; a template string that includes user input is the bug.

## Detection and evidence

- Grep for dynamic template construction (`render_template_string`, engine `.from_string`/`Template(...)` with user input).
- At runtime, template-engine errors in logs and unexpected child processes (if RCE was reached) are signals.
- For evidence, a benign evaluated expression (arithmetic rendering to its result) proves SSTI without running destructive code.

## Common mistakes

- **Testers**: confusing SSTI with XSS; firing engine-specific RCE payloads before fingerprinting.
- **Developers**: making templates dynamic from user input for convenience; trusting a sandbox as a complete defence; allowing user-editable templates without strong isolation.

## Defences

1. **Never build templates from user input**; pass user data as variables into fixed templates.
2. **If user-editable templates are a real requirement**, use a logic-less or strongly sandboxed engine and isolate rendering (separate, locked-down process/container).
3. **Validate and constrain** any input that influences template selection.
4. **Least privilege** so that even successful RCE is contained.
5. **Keep engines updated**, since sandbox escapes are patched over time.

## How an expert learns and practises this

1. **Understand** the "template built from input vs input into a template" distinction well enough to teach it; this is the crux.
2. **Reproduce by hand** the PortSwigger SSTI labs, confirming evaluation before anything else.
3. **Fingerprint first**: practise identifying the engine with safe probes.
4. **Build and break your own**: a Flask app using `render_template_string` on concatenated input, confirm evaluation, then refactor to pass data and confirm it is inert.
5. **Compare engines**: read how two engines differ, so you internalise that impact is engine-specific.
6. **Read code** for dynamic template construction in real projects.
7. **Explain** it as a five-part note, including the SSTI-vs-XSS distinction.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: Server-side template injection** — labs that teach confirmation, fingerprinting and engine-specific steps. Start here.
- **OWASP WSTG: Testing for Server-side Template Injection** — the methodology.
- **CWE-1336** — precise definition.
- **OWASP Injection Prevention Cheat Sheet** — general injection defence principles.
- **Hack The Box Academy / TryHackMe** web modules for guided practice.

## Real-world cases

SSTI has produced critical RCE findings in bug bounties against well-known platforms, typically via a feature that let users influence a template (email templates, custom themes, report formats). The recurring lesson in these disclosures is that the vulnerable feature intentionally made templates dynamic; the fix was to treat user content as data, never as template source. Read responsible disclosure write-ups to see the pattern.

## Practical exercises

1. Build the vulnerable Flask endpoint, confirm an expression is evaluated, then refactor to pass data and confirm it is now printed literally.
2. Solve the PortSwigger basic SSTI lab and a fingerprinting-focused one, writing the engine you identified.
3. Explain in writing the difference between SSTI and XSS using one example each.

## Interview questions

1. What is the single code pattern that causes SSTI?
2. Why does SSTI so often lead to remote code execution?
3. How do you confirm SSTI safely, and why fingerprint the engine first?
4. How is SSTI different from XSS?
5. If user-editable templates are a hard requirement, how would you make them safe(r)?

## Practise this (labs, in order)

1. **PortSwigger — all SSTI labs**: basic, fingerprinting, then the engine-specific exploitation labs. https://portswigger.net/web-security/server-side-template-injection
2. Build a tiny vulnerable Flask/Jinja2 endpoint, confirm evaluation, then fix it (see the whitebox section).
3. **HackTricks — SSTI** for per-engine payloads and fingerprinting: https://book.hacktricks.wiki/

## Chains

- **SSTI → RCE → credential theft → lateral movement** (same downstream as command injection).
- **SSTI in a template-editing feature → server compromise** — identify the feature that made templates dynamic.
Drill "foothold → escalate" in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **Server-Side Template Injection / RCE**: https://hackerone.com/hacktivity
- Note the feature that let users influence a template (emails, themes, report formats).

## Revision questions

1. SSTI puts your input into the template as data or as code?
2. Which is safe: a template built from input, or input passed into a fixed template?
3. Why are template engines prone to RCE when injected?
4. What is the first thing to do after confirming evaluation?
5. Name the primary defence in one sentence.
