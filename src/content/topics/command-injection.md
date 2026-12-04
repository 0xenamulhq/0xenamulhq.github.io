---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Command injection",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 158,
  "prerequisites": [
    "shell-scripting"
  ],
  "subtopics": [
    {
      "id": "in-band",
      "title": "In-band"
    },
    {
      "id": "blind",
      "title": "Blind"
    },
    {
      "id": "safe-process-apis",
      "title": "Safe process APIs"
    }
  ],
  "alsoIn": [],
  "related": [
    "path-traversal",
    "file-upload-vulnerabilities",
    "server-side-template-injection",
    "sql-injection",
    "input-validation",
    "insecure-deserialization"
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
      "title": "PortSwigger Web Security Academy: OS command injection",
      "url": "https://portswigger.net/web-security/os-command-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP OS Command Injection Defense Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-78: Improper Neutralization of Special Elements used in an OS Command",
      "url": "https://cwe.mitre.org/data/definitions/78.html",
      "kind": "standard"
    },
    {
      "title": "OWASP Web Security Testing Guide: Testing for Command Injection",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "official"
    },
    {
      "title": "Hack The Box Academy (Command Injection module)",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Sometimes a web app runs an operating-system command to do its job: convert a file, ping a host, resize an image. If it builds that command by pasting your input into it, and your input is read as part of the command line rather than a plain argument, you can make the server run **your** commands. That is often the most direct route from a web bug to full control of the server.

Analogy: you fill in "hostname to ping" on a form. The server literally types `ping <what you wrote>` into a shell. If you write a hostname followed by a second instruction, the shell runs both, because you wrote on the command line, not in a safe box.

## Definition

OS command injection (CWE-78) is a flaw where an application incorporates untrusted data into a command that is passed to a system shell or command interpreter, allowing an attacker to execute arbitrary commands with the privileges of the application. It is the operating-system cousin of SQL injection: the same "data crossing into code" problem, but the "code" is shell grammar.

## Why it matters

- It usually means **remote code execution** on the server, the highest-impact web outcome.
- The privileges you gain are the app's; from there attackers escalate, pivot and persist.
- It trains the same core skill as all injection: understand where data meets an interpreter, and keep them apart.

## Mental model

> **A shell is an interpreter with its own grammar: spaces separate arguments, and metacharacters chain or combine commands. Command injection is any time your input can act as shell grammar instead of a single argument.**

So:

1. **Is a shell involved at all?** The danger is highest when the app passes a *string* to a shell. Passing an argument *array* to a program directly (no shell) removes most of the risk.
2. **Can my input become grammar?** Shell metacharacters (command separators, pipes, substitution, quoting) are the levers; a value that stays a single quoted argument cannot.
3. **How do I see the result?** In-band (output returned), or blind (infer from timing or an out-of-band callback), exactly like SQLi.

As with SQL injection, you are learning a concept — data vs interpreter — not a list of metacharacters.

## Core concepts

- **Shell vs direct execution**: `system("convert " + name)` invokes a shell (dangerous); `execve("/usr/bin/convert", [name], ...)` runs the program with `name` as one argument (safe from shell grammar).
- **Metacharacters**: the characters a shell treats specially to separate, chain, pipe or substitute commands. Their existence is why string-building is unsafe.
- **In-band vs blind**: whether command output returns in the response.
- **Argument injection**: even without a shell, attacker-controlled *arguments* (like a leading `-`) can change a program's behaviour; validate values, not just avoid shells.
- **Privileges**: commands run as the app's user, so least privilege limits the damage.

## How it works

A "ping a host" diagnostic feature:

```http
POST /diagnostics HTTP/1.1
Content-Type: application/x-www-form-urlencoded

host=example.com
```

If the server builds a shell command by concatenating `host` into `ping -c1 <host>` and runs it through a shell, then a value that contains shell grammar is interpreted as grammar, and a second command can run alongside the ping. The app did not intend a second command; the shell simply obeys its own rules on the string it was handed. In a lab you confirm this with a benign, observable effect — a deliberate delay, or output that could only come from a command running — rather than anything destructive.

## Deep dive

### The fix is architectural, not a filter
Unlike some bugs where encoding is the answer, command injection is best killed by **not using a shell**: call the target program directly with an argument array so the OS never parses your input as a command line. When a shell truly cannot be avoided, every argument must be strictly validated against an allowlist. Trying to "escape dangerous characters" is fragile because shell quoting rules are intricate and differ between shells and platforms.

### Blind command injection is common and still severe
Many vulnerable features do not return command output. That does not reduce the severity: a delay you can trigger on demand, or a network callback to a host you control, proves execution just as well. Treating "no output" as "safe" is the same mistake as with blind SQLi.

### Argument injection: the subtle cousin
Even code that avoids a shell can be vulnerable if attacker input becomes a *flag*. Many command-line tools change behaviour based on arguments that start with `-`, so an input that becomes an unexpected option can read files, write files or alter behaviour. The lesson: validate the *content* of arguments, and where possible separate options from values (`--` end-of-options) — not just avoid the shell.

### Impact chains outward fast
Because you are running as the app, the next steps are privilege escalation (see the Linux/Windows privesc topics), credential theft from the environment and files, and lateral movement. Command injection is rarely the end of a real engagement; it is the foothold.

## Worked example

On PortSwigger's OS command injection labs, practise the reasoning safely:

1. Identify a feature that likely shells out (diagnostics, file conversion, lookups).
2. Submit a value that, if your input were being parsed as shell grammar, would produce a *harmless, observable* effect the lab expects (the labs are designed around this).
3. State in one sentence the command string you believe the server builds, then check against the lab solution.
4. Do the blind lab next and notice you now rely on timing or an out-of-band signal. The contrast between in-band and blind is the lesson, mirroring SQLi.

## Attack scenarios

- Remote code execution on the server, as the application user.
- Reading configuration and secrets from files and environment variables.
- Using the foothold to escalate privileges and move through the network.
- Blind execution proven via delays or out-of-band callbacks when no output returns.

## Whitebox: source to sink

Vulnerable (string passed to a shell):

```python
import os
host = request.form["host"]
os.system("ping -c1 " + host)          # shell parses the whole string
```

Safer (no shell; argument list; validated value):

```python
import subprocess, re
host = request.form["host"]
if not re.fullmatch(r"[A-Za-z0-9.-]{1,253}", host):   # allowlist the value
    abort(400)
subprocess.run(["ping", "-c1", "--", host], timeout=5)  # direct exec, '--' stops option injection
```

In review, find any execution sink (`system`, `exec`, `popen`, backticks, shell-enabled APIs) and check whether input reaches it as part of a shell string. Prefer sinks that take an argument array and no shell.

## Detection and evidence

- Process-creation logging on the server shows unexpected child processes spawned by the web app (a web server launching a shell is a strong signal).
- Outbound callbacks from the app server can reveal blind exploitation.
- For evidence, a benign proof (a controlled delay, `id`-style output in a lab) is standard; do not run destructive commands.

## Common mistakes

- **Testers**: only checking for returned output and missing blind cases; destructive testing.
- **Developers**: building shell strings; relying on character blocklists; avoiding the shell but passing unvalidated input that becomes an argument/flag; running the app with excessive privileges.

## Defences

1. **Do not call a shell**; invoke the program directly with an argument array.
2. **Allowlist and validate** each argument's content (type, length, character set).
3. **Use safe library functions** instead of shelling out where one exists (e.g. a DNS library instead of `nslookup`).
4. **Least privilege** for the app's OS user and container.
5. **Defence in depth**: process-spawn monitoring and egress filtering.

## How an expert learns and practises this

1. **Understand** the data-vs-interpreter model and the shell/no-shell distinction well enough to teach them.
2. **Reproduce by hand** the PortSwigger in-band and blind labs.
3. **Build and break your own**: a "ping" endpoint using `os.system`, exploited benignly, then rewritten with `subprocess.run([...])` and confirmed safe.
4. **Study argument injection** with a small example so you see that avoiding the shell is necessary but not always sufficient.
5. **Read code** for execution sinks across a project and classify each.
6. **Connect to privesc**: once you have code execution in a lab VM, practise the first enumeration steps (see the Linux privilege-escalation topic).
7. **Explain** it as a five-part note.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: OS command injection** — in-band and blind labs. Start here.
- **OWASP OS Command Injection Defense Cheat Sheet** — the defender's reference, including the no-shell principle.
- **CWE-78** — precise definition.
- **OWASP WSTG: Testing for Command Injection** — the methodology.
- **Hack The Box Academy: Command Injection** — a guided, sandboxed module.

## Real-world cases

Command injection and related "input reaches a shell" flaws have driven many critical CVEs in web applications, routers and appliances, often because a management feature shelled out to a system tool. The recurring pattern in advisories is a diagnostic or upload feature that built a command string. Read vendor security advisories to see how these are described and patched (usually by moving to argument arrays and validation).

## Practical exercises

1. Build the vulnerable "ping" endpoint in your lab, trigger a harmless observable effect, then fix it and confirm the effect disappears.
2. Solve the PortSwigger in-band and blind command-injection labs, writing the command string you predict each time.
3. Find every execution sink in one open-source project and label each safe or unsafe.

## Interview questions

1. Why is "don't call a shell" a stronger defence than escaping characters?
2. What is the difference between passing a command string and an argument array?
3. What is argument injection, and why can avoiding the shell still leave a bug?
4. How do you prove blind command injection without returned output?
5. Why does least privilege matter even though it does not prevent the injection?

## Practise this (labs, in order)

1. **PortSwigger — all OS command injection labs** (in-band and blind). https://portswigger.net/web-security/os-command-injection
2. **HTB Academy — Command Injection module** (guided, sandboxed): https://academy.hackthebox.com/
3. **HackTricks — command injection** for bypasses and blind techniques: https://book.hacktricks.wiki/

## Chains

- **Command injection → RCE → credential/secret theft → lateral movement** (then see the privilege-escalation topics).
- **File upload / SSTI → code execution** are sibling routes to the same RCE goal; learn to recognise which one a target exposes.
Drill the "foothold → escalate" flow in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **Command Injection / RCE**: https://hackerone.com/hacktivity
- Appliance and router CVEs are a rich source; read vendor advisories for how the shell call was reached and fixed.

## Revision questions

1. Command injection lets an attacker run commands with whose privileges?
2. What single design choice removes most command-injection risk?
3. In-band vs blind: what is the difference?
4. Why are character blocklists a weak defence here?
5. What is the role of `--` in a safe command invocation?
