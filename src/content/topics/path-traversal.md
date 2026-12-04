---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Path traversal",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 178,
  "prerequisites": [
    "linux-filesystem-hierarchy"
  ],
  "subtopics": [
    {
      "id": "encoding-tricks",
      "title": "Encoding tricks"
    },
    {
      "id": "canonicalisation",
      "title": "Canonicalisation"
    },
    {
      "id": "allow-lists",
      "title": "Allow-lists"
    }
  ],
  "alsoIn": [],
  "related": [
    "command-injection",
    "file-upload-vulnerabilities",
    "linux-filesystem-hierarchy",
    "url-encoding",
    "input-validation",
    "server-side-request-forgery",
    "sensitive-information-disclosure"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "PortSwigger Web Security Academy: Path traversal",
      "url": "https://portswigger.net/web-security/file-path-traversal",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Path Traversal",
      "url": "https://owasp.org/www-community/attacks/Path_Traversal",
      "kind": "official"
    },
    {
      "title": "CWE-22: Improper Limitation of a Pathname to a Restricted Directory",
      "url": "https://cwe.mitre.org/data/definitions/22.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: path traversal / LFI",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Some features read a file whose name you provide: "download report `X`", "load template `Y`", "show image `Z`". Path traversal is giving a filename that escapes the intended folder — using `../` to climb up directories — so the app reads a file it never meant to expose, like the server's password file or its own configuration and secrets.

Analogy: a librarian who fetches any book by the shelf code you write. You write a code that means "go up to the manager's office and bring the safe's contents," and because they just follow the path, they do.

## Definition

Path traversal (directory traversal, CWE-22) is a flaw where user input used to build a filesystem path is not properly constrained, letting an attacker use sequences like `../` to access files outside the intended directory. When it leads to reading files it is often grouped with Local File Inclusion (LFI).

## Why it matters

- It reads sensitive server files — config, credentials, source code, keys — which frequently chains into deeper compromise.
- It is a classic, still-common bug and a frequent exam/bounty finding.
- It teaches careful reasoning about filesystem paths and canonicalisation, which also underpins file-upload and LFI/RFI issues.

## Mental model

> **Any user input that becomes part of a file path is a chance to escape the intended folder. The attack is navigation (`../`, absolute paths, encodings); the defence is to never let input choose the path — resolve and confirm the final path stays inside an allowed base directory.**

Questions:

1. **Does input build a path?** A filename/parameter used to open, read or include a file.
2. **Can I navigate out?** `../` sequences, absolute paths, or encodings of them.
3. **What is worth reading?** Config/secrets, credentials, source, keys, logs; or writing/including for higher impact.

## Core concepts

- **Relative traversal**: `../../../etc/hostname`-style climbing out of the base directory.
- **Absolute path injection**: supplying a full path when the app expected a bare name.
- **Canonicalisation**: resolving a path to its real, absolute form; defences must canonicalise *then* check, because `a/../b` and encodings resolve to the same place.
- **Encoding bypasses**: URL-encoding, double-encoding and Unicode forms of `../` that defeat naive string filters.
- **LFI/RFI**: local/remote file inclusion, where the read file is also *interpreted* (e.g. included as code), raising impact toward execution.

## How it works

The app concatenates user input into a path and opens the result. If it does not constrain the path, input containing navigation sequences resolves to a file outside the intended directory, and the app returns its contents. In a lab you confirm by requesting a known file outside the base directory and seeing it returned; the exact sequence (how many `../`, whether encoding is needed) depends on the app's weak filtering. The defence principle is the same everywhere: resolve the final path and verify it is still within the allowed base.

## Deep dive

### Canonicalise, then check — in that order
The robust defence is: build the full path, resolve it to its canonical absolute form (collapsing `..` and symlinks, decoding), then verify it starts with the allowed base directory. Checking *before* resolving is the classic mistake, because `base/../../etc/x` passes a naive "starts with base" check on the raw string but resolves elsewhere. Order matters, and this one idea defeats the whole family.

### Blocklists lose to encoding
Filtering the literal string `../` fails: attackers use URL-encoding (`%2e%2e%2f`), double-encoding, backslashes on some platforms, and Unicode variants. As with other injection defences, allowlisting the *result* (the resolved path must be inside the base) beats blocklisting the *input*.

### From read to execute (LFI)
When the traversed file is not just read but *included/interpreted* (LFI in PHP-style stacks), impact can escalate from disclosure to code execution — for example by getting attacker-influenced content into a file that then gets included. Recognising "is this file read, or read-and-run?" tells you the ceiling of impact.

### The best loot is boring files
Experienced testers go for high-value, predictable files: application config and `.env` (database creds, API keys), source code, private keys, and framework-specific secrets. Reading those usually chains into far more than the traversal itself — which is why a "file read" bug is often rated high.

## Worked example

On PortSwigger's path-traversal labs:

1. Find a feature that loads a file by a parameter (often an image or download).
2. Request a known file outside the intended directory; work through the labs that add filters (encoding, base-directory checks, extension requirements) and see which bypass each needs.
3. For each, note the file you read and what it would expose (and thus the real-world impact).

## Attack scenarios

- Reading config/`.env`, source code, private keys, credentials, logs.
- Chaining disclosed secrets into database/cloud/API access.
- LFI escalating to code execution where included files are interpreted.
- Combined with file upload: write/overwrite files via traversal in the filename.

## Whitebox: source to sink

Vulnerable (input concatenated into a path):

```python
# SOURCE: ?file=   SINK: open() on a built path
path = os.path.join("/srv/reports", request.args["file"])
return open(path).read()      # ../ escapes /srv/reports
```

Safer (resolve, then confirm it stays in the base; prefer an ID→path map):

```python
base = "/srv/reports"
path = os.path.realpath(os.path.join(base, request.args["file"]))
if not path.startswith(base + os.sep):   # canonicalise THEN check
    abort(400)
return open(path).read()
# best: map an opaque id to a known file, so input never touches the path
```

In review, find file-opening/including sinks fed by user input and confirm the final resolved path is constrained to a base directory (or, better, input only selects from a fixed set).

## Common mistakes

- **Testers**: giving up after `../` is filtered instead of trying encodings; not targeting high-value files.
- **Developers**: blocklisting `../`; checking the raw string before resolving; using user input directly in paths; allowing absolute paths.

## Defences

1. **Avoid user input in paths**: map an opaque identifier to a known file.
2. **If a name is needed, canonicalise then verify** the resolved path is within the allowed base directory.
3. **Decode fully before validating**; reject absolute paths and traversal sequences after decoding.
4. **Least privilege** for the app's filesystem access; store sensitive files outside served directories.

## Practise this (labs, in order)

1. **PortSwigger — all path traversal labs** (basic, then the filter-bypass variants): https://portswigger.net/web-security/file-path-traversal
2. **OWASP Path Traversal** for the attack overview: https://owasp.org/www-community/attacks/Path_Traversal
3. **HackTricks — path traversal / LFI** for encodings and target files: https://book.hacktricks.wiki/

## Chains

- **Path traversal → read .env/config → DB/cloud/API credentials → deeper access**.
- **LFI → code execution** where included files are interpreted.
- **File upload + traversal in filename → write/overwrite files** (combine with file-upload page).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"path traversal"**, **"directory traversal"**, **"LFI"** — note the file read and what it unlocked: https://hackerone.com/hacktivity

## Interview questions

1. What is path traversal, and how does it relate to LFI?
2. Why must you canonicalise before checking the base directory?
3. Why do `../` blocklists fail?
4. What files would you target, and why does that make it high severity?
5. What is the most robust design to avoid it entirely?

## Revision questions

1. What sequence is the signature of path traversal?
2. In what order must you canonicalise and check?
3. Why are string blocklists weak?
4. What turns a file read into code execution?
5. What is the safest way to let users pick a file?
