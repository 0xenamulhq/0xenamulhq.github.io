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
      "title": "PortSwigger: OS command injection",
      "url": "https://portswigger.net/web-security/os-command-injection",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Command Injection",
      "url": "https://owasp.org/www-community/attacks/Command_Injection",
      "kind": "official"
    },
    {
      "title": "CWE-78: OS Command Injection",
      "url": "https://cwe.mitre.org/data/definitions/78.html",
      "kind": "standard"
    },
    {
      "title": "OWASP OS Command Injection Defense Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

Some applications run a command on the server and put your input inside it, like filling a blank in a sentence. If you can write **more than a value** into that blank, such as a second command, the server will run your command too. It is like a form that says "Please deliver to: ____" and you write "the shop, and also open the safe".

## Definition

OS command injection happens when an application builds an operating system command from untrusted input and the input can change the meaning of the command, so the server executes commands the developer never intended. It runs with the privileges of the application.

## Why it matters

The impact is usually the highest of any web bug: full control of the server process, reading files and secrets, pivoting into the internal network. It is also one of the easiest to prevent, by not passing user input to a shell.

## Core concepts

- **Shell**: a program (`sh`, `bash`, `cmd.exe`) that reads a text line and decides which program to run and with which arguments.
- **Metacharacters** have special meaning to the shell. The command separators `;`, `&&`, `||`, `|`, a newline, and substitutions such as `` `cmd` `` and `$(cmd)` let one line run several commands.
- **Direct injection**: the output comes back in the response.
- **Blind injection**: nothing comes back. Testers detect it with a delay (such as a `sleep`), by writing to a file they can fetch, or by making the server contact a host they control.
- **Arguments injection**: even without a shell, input starting with `-` can be read as an option by the program.
- The same idea exists on Windows with different separators, which is why the safe fix is not a character list.

## How it works

A "ping this host" feature in Python:

```python
import os
host = request.args["host"]
os.system("ping -c 1 " + host)      # vulnerable: the whole string goes to a shell
```

Normal input `example.com` runs `ping -c 1 example.com`. A tester sends:

```text
host=127.0.0.1; id
```

The shell now sees **two commands**, `ping -c 1 127.0.0.1` and `id`, and the output of `id` appears in the response. That single `;` is the entire vulnerability.

## Worked example: finding it and proving it safely

In an authorised lab:

1. Find a feature that looks like it runs a tool: ping, DNS lookup, image resize, PDF export, backup, "check a URL".
2. Send a harmless marker after a separator and watch for a change. Try each separator in turn:

```text
127.0.0.1; id
127.0.0.1 && id
127.0.0.1 | id
127.0.0.1 $(id)
```

3. If nothing is returned, try a time-based check. A response that takes about five seconds longer after you add `; sleep 5` confirms the command ran, even though no output is shown.
4. Stop at proof. Showing `id` or a delay is enough for a report. Do not read secrets or change anything on a system you do not own.

## Attack scenarios

- Reading configuration files and environment variables with database passwords or API keys.
- Starting a reverse connection to a machine the attacker controls.
- Writing a file into the web directory.
- Abusing a file name, an HTTP header such as `User-Agent`, or an upload name that the server passes into a command.
- Argument injection into tools such as `tar` or `git` that accept dangerous options.

## Common mistakes

- Blocking a few characters (like `;`) and thinking the problem is solved. There are many ways to chain commands.
- Escaping manually.
- Believing "it is only for admins".
- Using `shell=True` out of convenience.

## Defences

- **Avoid the shell.** Prefer a library function that does the job (for example a DNS library instead of calling `nslookup`).
- If you must run a program, pass arguments as a **list** with no shell:

```python
import subprocess, ipaddress
host = request.args["host"]
ipaddress.ip_address(host)                       # validate against a strict allow-list first
subprocess.run(["ping", "-c", "1", host], check=True, timeout=5)   # no shell, so ';' has no meaning
```

- Validate input against a strict allow-list (an IP address, a number, a known name), not a block list.
- Add `--` before user-supplied arguments where the program supports it, to stop them being read as options.
- Run the application with the least privilege, in a container, with no outbound network where possible.

## Practical exercises

1. Complete one beginner PortSwigger OS command injection lab and write down which separator worked.
2. Rewrite the vulnerable ping example in your favourite language without a shell.
3. In an app you own, search the code for `system(`, `exec(`, `popen`, `shell=True` and `Runtime.exec`. Check each one for user input.

## Revision questions

1. Why does adding `; id` change the meaning of a command?
2. What is blind command injection and how can you detect it?
3. Why is a character block list not a good defence?
4. How does passing arguments as a list prevent injection?
5. What is argument injection and how does `--` help?
