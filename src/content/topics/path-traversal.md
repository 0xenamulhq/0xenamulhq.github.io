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
    "url-encoding"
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
      "title": "PortSwigger: Path traversal",
      "url": "https://portswigger.net/web-security/file-path-traversal",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Path Traversal",
      "url": "https://owasp.org/www-community/attacks/Path_Traversal",
      "kind": "official"
    },
    {
      "title": "CWE-22: Path Traversal",
      "url": "https://cwe.mitre.org/data/definitions/22.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Imagine a library worker who fetches any book you name from the "public" shelf. If you ask for "the public shelf, then go up one level, then the staff safe", and the worker follows the words literally, you reach places you should never see. Path traversal (also called directory traversal) is asking an application for a file using `..` ("go up one folder") to climb out of the folder it meant to serve.

## Definition

Path traversal is a vulnerability where user input is used to build a file path and the attacker can make the path point **outside the intended directory**, reading (or sometimes writing) arbitrary files on the server.

## Why it matters

It exposes source code, configuration files, private keys, database credentials and system files such as `/etc/passwd`. Those secrets often lead to a full compromise. The bug is common wherever an application serves files by name: downloads, images, templates, logs and language files.

## Core concepts

- `..` means "parent directory". `../../etc/passwd` climbs two levels, then enters `etc`.
- **Absolute paths**: some programs accept `/etc/passwd` directly if no base folder is forced.
- **Encoding**: `%2e%2e%2f` is the URL-encoded form of `../`. Double encoding (`%252e`) targets applications that decode twice.
- **Sanitising that fails**: removing `../` once turns `....//` back into `../`.
- **Extension and prefix checks**: some code requires a certain start or end of the file name, and tricks such as a null byte are used against old systems.
- **Windows** accepts both `\` and `/` and has special names.
- **Canonical path**: the real, fully resolved path after `..`, links and encoding are processed. Checking this is the reliable defence.

## How it works

A page that shows product images:

```http
GET /image?filename=shirt.png HTTP/1.1
Host: shop.example.test
```

The server code:

```python
BASE = "/var/www/images/"
def image():
    name = request.args["filename"]
    return open(BASE + name, "rb").read()    # vulnerable
```

Request:

```http
GET /image?filename=../../../etc/passwd HTTP/1.1
```

The server opens `/var/www/images/../../../etc/passwd`, which resolves to `/etc/passwd`, and returns it.

## Worked example: testing step by step

In an authorised lab, with one parameter that looks like a file name:

1. Request a normal file to see the behaviour.
2. Try a traversal that leads to a harmless, well-known file: `../../../etc/passwd` on Linux, or `..\..\..\windows\win.ini` on Windows.
3. If it is blocked, change one thing at a time and note the response:
   - Encoded: `..%2f..%2f..%2fetc%2fpasswd`
   - Double encoded: `..%252f..%252f..%252fetc%252fpasswd`
   - Nested: `....//....//....//etc/passwd` (works if the app removes `../` once)
   - Absolute: `/etc/passwd` (works if no base is added)
4. When a file is returned, you have proof. Record the request and the single file you read, then stop.

## Attack scenarios

- Reading configuration and credential files.
- Reading application source code to find more bugs.
- Writing a file outside the upload folder through traversal in an upload file name.
- Reaching internal log files that contain session tokens.
- Chaining with other bugs: a traversal read of a key file used to sign tokens.

## Common mistakes

- Blocking the text `../` instead of resolving the path.
- Decoding input after the check.
- Checking only the beginning of the string, which a relative path can still escape.
- Serving files directly from the application's working directory.

## Defences

- Avoid user-controlled file names. Map an ID or key to a file server-side (`/image?id=42` looks up the real name in a table).
- If you must accept a name, resolve it to a canonical path and verify that it still starts with the allowed base:

```python
import os
BASE = os.path.realpath("/var/www/images")
requested = os.path.realpath(os.path.join(BASE, request.args["filename"]))
if os.path.commonpath([BASE, requested]) != BASE:
    abort(404)
return open(requested, "rb").read()
```

- Allow only a small character set such as letters, digits, dot and dash, and a fixed list of extensions.
- Run the application as a user that cannot read sensitive files, and keep secrets outside the web tree.

## Practical exercises

1. Complete the basic PortSwigger file path traversal lab and then the one with a "filter removes ../" defence.
2. In your own app, search the code for file reads that use a request parameter. Rewrite one with the realpath check.
3. Explain why `....//` defeats a simple replace.

## Revision questions

1. What does `../` do in a path?
2. Why does removing `../` from input once not fix the bug?
3. What is a canonical path and why does checking it work?
4. Give two other encodings an attacker may try.
5. Why is mapping an ID to a file better than accepting a file name?
