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
    "file-upload-vulnerabilities"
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
      "title": "PortSwigger: Server-side template injection",
      "url": "https://portswigger.net/web-security/server-side-template-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Testing for SSTI",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Input_Validation_Testing/18-Testing_for_Server-side_Template_Injection",
      "kind": "official"
    },
    {
      "title": "CWE-1336: Improper Neutralization in a Template Engine",
      "url": "https://cwe.mitre.org/data/definitions/1336.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

A template is a page with blanks: "Hello, {{name}}". The engine fills the blanks. That is safe when **your** text is the template and the user's text is a value. It becomes dangerous if the **user's text is used as the template**. Then the user can write blanks of their own, and blanks are small programs.

## Definition

Server-side template injection (SSTI) happens when user input is embedded into a template that the server then evaluates, so the attacker can run template expressions, often leading to reading data or executing code on the server.

## Why it matters

Template engines can reach into the application runtime. In many engines an expression can go from "print a value" to "run a command". Impact is often remote code execution.

## Core concepts

- **Template engine**: Jinja2 (Python), Twig (PHP), Freemarker and Velocity (Java), ERB (Ruby), Handlebars, Pug.
- **Value vs template**: passing input as data is safe; concatenating it into the template string is not.
- **Detection payloads**: harmless maths such as `{{7*7}}` that print `49` if evaluated.
- **Engine identification**: different engines answer differently to the same probe, which tells you what you face.
- **Sandbox**: some engines restrict dangerous features, but escapes are known.
- **Client-side template injection** is a related but separate issue in front-end frameworks.

## How it works

Vulnerable Flask code:

```python
from flask import Flask, request, render_template_string
app = Flask(__name__)

@app.route("/greet")
def greet():
    name = request.args.get("name", "guest")
    return render_template_string("<h1>Hello " + name + "</h1>")   # input becomes template
```

`/greet?name=Sam` shows `Hello Sam`. But `/greet?name={{7*7}}` shows `Hello 49`, because the engine evaluated the input.

## Worked example: confirm, identify, stop

1. **Detect.** Send a polyglot of common syntaxes and watch for errors or evaluation: `${{<%[%'"}}%\`. An error message from an engine is a strong clue.
2. **Confirm.** Send `{{7*7}}`. If `49` appears, an expression was evaluated. Try `${7*7}` and `<%= 7*7 %>` if not.
3. **Identify.** `{{7*'7'}}` gives `49` in Twig but `7777777` in Jinja2. The different answers name the engine.
4. **Stop.** In an authorised lab you would next read the engine's documentation for its exploitation route. For a report, the evaluated `49` and the engine name are sufficient proof of the flaw.

Fix:

```python
return render_template_string("<h1>Hello {{ name }}</h1>", name=name)   # input is data only
```

## Attack scenarios

- Reading configuration and secrets exposed to the template context.
- Remote code execution through engine features.
- Sites that let users edit email or page templates (marketing tools, CMS).
- Error pages and notification messages built from user text.

## Common mistakes

- Building templates by string concatenation.
- Allowing "customisable" templates without a sandbox.
- Confusing it with XSS. `{{7*7}}` evaluated on the **server** is SSTI. If only the browser shows 49, it may be client-side.

## Defences

- Never put user input into the template string. Pass it as a variable.
- If users must edit templates, use a logic-less engine (for example Mustache) or a strict sandbox, and run it in a locked-down process.
- Keep dangerous objects out of the template context.
- Use least privilege for the application account.

## Practical exercises

1. Do the first two PortSwigger SSTI labs.
2. Fix the Flask example and test with `{{7*7}}`.
3. Make a table of probes and expected outputs for three engines.

## Revision questions

1. What is the difference between template data and template code?
2. What does `{{7*7}}` prove?
3. How can `7*'7'` help identify the engine?
4. How is SSTI different from XSS?
5. What is the main fix?
