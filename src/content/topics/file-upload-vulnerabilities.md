---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "File upload vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 177,
  "prerequisites": [
    "mime-types"
  ],
  "subtopics": [
    {
      "id": "extension-validation",
      "title": "Extension validation"
    },
    {
      "id": "content-type-checks",
      "title": "Content-type checks"
    },
    {
      "id": "storage-location",
      "title": "Storage location"
    }
  ],
  "alsoIn": [],
  "related": [
    "path-traversal",
    "command-injection",
    "mime-types",
    "cross-site-scripting-xss",
    "server-side-request-forgery",
    "input-validation",
    "xml-external-entity"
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
      "title": "PortSwigger Web Security Academy: File upload vulnerabilities",
      "url": "https://portswigger.net/web-security/file-upload",
      "kind": "tutorial"
    },
    {
      "title": "OWASP File Upload Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-434: Unrestricted Upload of File with Dangerous Type",
      "url": "https://cwe.mitre.org/data/definitions/434.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: file upload",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Lots of sites let you upload a file: a profile picture, a CV, a document. File upload vulnerabilities are when the server mishandles what you upload, most dangerously when it lets you upload a file the server will later **execute as code** (a web shell), or stores it where it becomes a stored XSS, or lets you overwrite other files. "Upload your avatar" becomes "run my code on your server."

Analogy: a gallery that lets visitors hang their own paintings. If one visitor hangs a working light switch wired to the building's mains, and staff flip it thinking it is art, the visitor now controls the building's power.

## Definition

File upload vulnerabilities (CWE-434) occur when an application accepts user-uploaded files without adequately validating type, content, name and storage location, allowing execution of uploaded code, stored client-side attacks, file overwrite, or denial of service.

## Why it matters

- The high end is **remote code execution** via an executable upload — one of the most impactful web outcomes.
- Even without RCE, uploads cause stored XSS (SVG/HTML), SSRF/XXE (SVG, documents), and overwrite bugs.
- Upload features are everywhere and frequently misconfigured, making them a reliable bounty and exam target.

## Mental model

> **An upload is attacker-controlled bytes placed on the server. The question is always: can I influence *what* the file is (type/content), *where* it lands (path/name), and *whether it runs* when accessed? The worst case is a file the server executes; the next worst is a file another user's browser executes.**

Three levers:

1. **Type/content**: can I make the server accept executable or active content (a script, an SVG/HTML, an XML-backed format)?
2. **Location/name**: can I control where it is stored (path traversal in the filename) or overwrite something?
3. **Execution/serving**: will the server run it (in a web-executable directory) or serve it so a browser runs it?

## Core concepts

- **Web shell**: an uploaded server-side script that, when requested, executes commands — the RCE path.
- **Content-type vs real content**: the client-sent `Content-Type` and the extension are attacker-controlled; the server must check the actual content and enforce its own type.
- **Dangerous "image" formats**: SVG is XML and can carry scripts/XXE; some image metadata can carry payloads.
- **Executable directories**: files uploaded into a directory the web server will execute (by extension/handler) are the RCE risk.
- **Filename handling**: path traversal in the filename (`../../`), null bytes, and double extensions are classic bypasses of naive checks.

## How it works

The app accepts a file and stores it. If it trusts the client's extension/`Content-Type`, an attacker uploads active content disguised as an allowed type. If that file lands somewhere the server executes scripts and is then requested, the code runs on the server. If instead the file is served to other users (an avatar that is actually SVG/HTML), the attacker gets stored XSS. If the filename is used unsafely, traversal can place or overwrite files elsewhere. In a lab you test by uploading benign proofs (a harmless script that proves execution, an SVG that proves rendering) and observing the server's handling; the exact bypass depends on how the (weak) validation was written.

## Deep dive

### The RCE condition is "executable + reachable"
An uploaded script is only dangerous if the server will *execute* it and you can *reach* it. Many bypass techniques exist to get a disallowed extension accepted, but the impact hinges on the storage directory's handler configuration. This is why a core defence is storing uploads **outside the web root** (or in storage that never executes), so even a smuggled script is inert. Understanding the two-part condition stops you over- or under-rating a finding.

### "It's an image" is not a safe type
SVG is XML and can contain script (stored XSS) or external entities (XXE/SSRF). Office documents and PDFs are structured formats with their own risks. So "we only allow images/documents" is not automatically safe; the *format's* capabilities matter, and content must be validated and ideally re-encoded (e.g. re-rasterising images) to strip active content.

### Naive validation and its bypasses
Checking only the extension or the client `Content-Type` fails because both are attacker-set. Classic bypasses target weak logic: double extensions, case tricks, trailing characters, null bytes on old stacks, and traversal in the filename. The robust approach is a strict **allowlist of types validated by content**, server-generated random filenames, and a non-executable storage location — which defeats the whole family at once rather than playing bypass whack-a-mole.

### Filenames are a path-traversal vector
If the app uses the uploaded filename to build the storage path, `../../` in the name can place the file outside the intended folder or overwrite files. Never trust the uploaded name; generate your own. This ties the topic to path traversal.

## Worked example

On PortSwigger's file-upload labs:

1. Observe what the app accepts and how it validates (extension? content-type? content?).
2. For the RCE labs, upload a benign proof the lab expects, into a path that gets executed, and confirm execution.
3. For the content labs, upload an SVG/HTML and see whether it is served such that a browser executes it (stored XSS).
4. Try the bypass labs (content-type, extension tricks, traversal in filename), noting which validation each defeats.

## Attack scenarios

- Remote code execution via a web shell in an executable directory.
- Stored XSS via SVG/HTML uploads served to other users.
- XXE/SSRF via XML-backed uploads (SVG, documents).
- File overwrite or placement via path traversal in the filename.
- Denial of service via huge files or decompression bombs.

## Whitebox: source to sink

Vulnerable (trusts extension; stores in web root with user filename):

```php
$name = $_FILES['avatar']['name'];                 // attacker-controlled
move_uploaded_file($_FILES['avatar']['tmp_name'], "/var/www/html/uploads/$name"); // executable, user-named
```

Safer (validate content; random name; store outside web root; serve safely):

```php
$type = mime_from_content($_FILES['avatar']['tmp_name']);   // check real content
if (!in_array($type, ['image/png','image/jpeg'])) abort(400);
$name = random_token() . '.png';                            // server-generated name/extension
move_uploaded_file($tmp, "/srv/uploads/$name");             // outside web root, non-executable
// re-encode images; serve downloads with a safe Content-Type and Content-Disposition
```

In review, find upload handlers and check: content-based type validation, server-generated filenames, non-executable storage outside the web root, size limits, and safe serving.

## Common mistakes

- **Testers**: only trying to upload `.php`; not testing SVG/HTML for stored XSS or filename traversal.
- **Developers**: validating extension/`Content-Type` only; storing in an executable web directory; using the uploaded filename; not re-encoding images; no size limits.

## Defences

1. **Allowlist types validated by actual content**, not extension or client `Content-Type`.
2. **Store outside the web root** (or in object storage that never executes); serve via a handler, not direct execution.
3. **Generate random filenames/extensions**; never use the uploaded name in a path.
4. **Re-encode images**; strip active content; set size limits.
5. Serve downloads with safe `Content-Type` and `Content-Disposition`.

## Practise this (labs, in order)

1. **PortSwigger — all file upload labs** (web shell, bypasses, SVG/content): https://portswigger.net/web-security/file-upload
2. **OWASP File Upload Cheat Sheet** for the full defence list: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
3. **HackTricks — file upload** for bypass techniques and format tricks: https://book.hacktricks.wiki/

## Chains

- **File upload → web shell → RCE → escalation** (see command injection / privesc downstream).
- **SVG/HTML upload → stored XSS → account takeover**.
- **XML-backed upload → XXE → SSRF/file read** (combine with XXE page).
- **Filename traversal → overwrite a sensitive file**.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"file upload"**, **"unrestricted file upload"**, **"SVG XSS"**: https://hackerone.com/hacktivity
- Note whether impact was RCE, stored XSS, or XXE, and which validation failed.

## Interview questions

1. What two conditions must hold for an upload to give RCE?
2. Why is SVG a dangerous "image" type?
3. Why are extension and `Content-Type` checks insufficient?
4. How does storing uploads outside the web root help?
5. How can a filename lead to path traversal?

## Revision questions

1. What is a web shell?
2. Name two risks of allowing SVG uploads.
3. What should the server use instead of the uploaded filename?
4. Where should uploads be stored?
5. What is the robust approach to type validation?
