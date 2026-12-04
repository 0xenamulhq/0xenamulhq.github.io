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
    "server-side-request-forgery"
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
      "title": "PortSwigger: File upload vulnerabilities",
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
    }
  ]
}
---
## In plain words

A file upload feature lets strangers put a file **on your server**. That is a strong power. If the server stores a file called `photo.jpg` that is really a script, and later runs it, the stranger is running code on your machine. A safe uploader treats every uploaded file as hostile: it checks what it really is, renames it, stores it somewhere nothing is executed, and serves it carefully.

## Definition

File upload vulnerabilities arise when an application accepts user files without enough validation of their name, type, content, size or storage location. Results range from stored XSS to full remote code execution.

## Why it matters

Profile pictures, CV uploads, attachments and import tools are everywhere. A single weak check can let an attacker place a script in a folder that the web server executes, which gives them control of the server.

## Core concepts

- **Upload request**: a `multipart/form-data` body with a file name, a `Content-Type` and the bytes.
- **Three things the client controls**: the **file name** (and extension), the declared **Content-Type**, and the **content**. All three can be forged.
- **Executable on the server**: scripts such as `.php`, `.jsp`, `.aspx` run if they land in a folder the web server executes.
- **Client-side activity**: an uploaded `.html` or `.svg` can run JavaScript when another user opens it, causing stored XSS.
- **Magic bytes**: the first bytes of a file identify its real type (for example a PNG starts with `\x89PNG`).
- **Path in the name**: a name containing `../` may place the file elsewhere (path traversal).
- **Processing**: libraries that resize images or read documents can be exploited with crafted files (such as XML in Office files, leading to XXE).

## How it works

```http
POST /avatar HTTP/1.1
Host: app.example.test
Content-Type: multipart/form-data; boundary=----X

------X
Content-Disposition: form-data; name="image"; filename="me.png"
Content-Type: image/png

(bytes of the file)
------X--
```

The server reads the `filename`, the `Content-Type` and the bytes. A weak server trusts the first two.

## Worked example: a type check that checks the wrong thing

1. The application only accepts files whose `Content-Type` header is `image/png` or `image/jpeg`.
2. A tester intercepts the upload in Burp Repeater. The file is a harmless text file named `test.txt`, but the tester edits the part header to `Content-Type: image/png`. The server accepts it. The check was reading something the client controls.
3. In an authorised lab where the target runs PHP, the same bypass with a proof-of-concept file, for example a script that only prints a fixed marker string, shows whether the server would execute an upload that lands in a web folder. The report is the marker in the response, nothing more.

Fixes that work: allow only specific extensions, verify the **content**, rename the file to a random name, store it outside the web root (or in object storage with no execution), and serve it with a safe `Content-Type`.

## Attack scenarios

- **Remote code execution** by uploading a script into an executable folder.
- **Stored XSS** through an uploaded `.html` or `.svg` file that runs on your domain.
- **Overwriting** an existing file, for example a configuration file, using a crafted name.
- **Path traversal** in the file name to reach a sensitive location.
- **Denial of service** with huge files or decompression bombs.
- **Exploiting the parser**: an image or document that targets the library which reads it.
- **Server-side request forgery** through a feature that fetches a file from a URL.

## Common mistakes

- Block lists of extensions (`.php` blocked, `.phtml` or `.PhP` forgotten).
- Trusting the `Content-Type` header.
- Keeping the original name and storing under the web root.
- Serving user files from the main domain.

## Defences

- Use an **allow-list** of extensions and of content types, and check the real content (magic bytes), not only the name.
- Generate a new random file name and drop the user's name and path.
- Store uploads outside the web root or in object storage, in a location where execution is disabled.
- Serve downloads with a fixed `Content-Type`, `X-Content-Type-Options: nosniff` and `Content-Disposition: attachment` where possible.
- Put user content on a separate domain with no cookies for your main site.
- Limit size and count, scan with antivirus where appropriate, and re-encode images instead of storing the original.

## Practical exercises

1. Complete the PortSwigger lab where the `Content-Type` is checked and write down what you changed.
2. Write the upload handler for a profile photo with an allow-list, a random name and a size limit.
3. List the places where your own app lets users upload anything, including import features.

## Revision questions

1. Which three parts of an upload can an attacker control?
2. Why is a block list of dangerous extensions weak?
3. Why is the `Content-Type` header not a reliable check?
4. How can an uploaded SVG or HTML file cause stored XSS?
5. Name four defences that together make uploads safe.
