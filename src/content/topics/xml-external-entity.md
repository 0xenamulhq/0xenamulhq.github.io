---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "XML External Entity",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 160,
  "prerequisites": [
    "json-and-xml"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "server-side-request-forgery",
    "path-traversal",
    "file-upload-vulnerabilities",
    "json"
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
      "title": "PortSwigger: XXE injection",
      "url": "https://portswigger.net/web-security/xxe",
      "kind": "tutorial"
    },
    {
      "title": "OWASP XXE Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-611: Improper Restriction of XML External Entity Reference",
      "url": "https://cwe.mitre.org/data/definitions/611.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

XML lets a document define **shortcuts** called entities, like "wherever I write &company; insert this text". It also allows a shortcut that says "insert the contents of **this file** or **this URL**". If a server parses XML from a stranger with that feature switched on, the stranger can make the server read its own files or visit internal addresses and paste the result into the response.

## Definition

XML External Entity (XXE) injection is a vulnerability where an XML parser processes external entity declarations in attacker-controlled XML, allowing file disclosure, server-side request forgery and sometimes denial of service.

## Why it matters

XML appears in more places than you may expect: SOAP APIs, SVG images, Office documents (.docx, .xlsx), RSS feeds, SAML logins and configuration imports. Many parsers had the dangerous feature on by default.

## Core concepts

- **DTD** (Document Type Definition): the part at the top of an XML file that can declare entities.
- **Internal entity**: a text shortcut.
- **External entity**: a shortcut that loads content from a `file:` path or a URL (`SYSTEM` keyword).
- **In-band XXE**: the entity's value appears in the response.
- **Blind XXE**: nothing is displayed, so testers use out-of-band requests or error messages.
- **Parameter entities**: a variant used in DTDs for more advanced blind techniques.
- **Hidden XML**: a JSON endpoint that also accepts `Content-Type: application/xml`, or a file upload of SVG or DOCX.

## How it works

A stock check API:

```http
POST /product/stock HTTP/1.1
Content-Type: application/xml

<?xml version="1.0"?>
<stockCheck><productId>381</productId></stockCheck>
```

The malicious version defines an entity that points to a local file and uses it:

```http
POST /product/stock HTTP/1.1
Content-Type: application/xml

<?xml version="1.0"?>
<!DOCTYPE foo [ <!ENTITY xxe SYSTEM "file:///etc/hostname"> ]>
<stockCheck><productId>&xxe;</productId></stockCheck>
```

The parser replaces `&xxe;` with the file's contents. If the application echoes the product ID in an error ("Invalid product ID: ..."), the file content comes back in the response.

## Worked example: from detection to report

1. Find a place that takes XML (look at request bodies, uploads of SVG, imports).
2. Test with a harmless internal entity to confirm entities are processed: define `<!ENTITY t "hello">` and reference `&t;`. If `hello` appears, the DTD is parsed.
3. In a lab, change the entity to read a harmless file such as `/etc/hostname`, then to a URL inside the lab network to show SSRF.
4. If no output comes back, use an out-of-band request to a server you control (your lab collaborator host) as proof that the parser made a request.

Fix by disabling DTDs and external entities in the parser:

```python
# Python with defusedxml (blocks entities by default)
from defusedxml import ElementTree as ET
doc = ET.fromstring(request.data)
```

## Attack scenarios

- Reading local files such as configuration and keys.
- SSRF to internal services and cloud metadata addresses.
- Denial of service by entity expansion (the "billion laughs" file).
- Uploading a crafted SVG or DOCX that is parsed by a background job.
- Forcing content type change from JSON to XML on an API.

## Common mistakes

- Using the parser's default settings.
- Filtering strings like `SYSTEM` instead of disabling the feature.
- Forgetting libraries that parse XML internally (document converters, SAML).

## Defences

- Disable DTD processing and external entities in every XML parser (the exact setting depends on the library; see the OWASP cheat sheet).
- Use a safe library such as `defusedxml` in Python.
- Prefer simpler formats like JSON where XML is not required.
- Block outbound network access from servers that must parse files.

## Practical exercises

1. Complete the first PortSwigger XXE lab (file retrieval).
2. Find the XML parser setting that disables entities in your language and write it down.
3. List five places an application might parse XML without calling it that.

## Revision questions

1. What is an XML entity?
2. How does an external entity read a file?
3. What is blind XXE and how can it be detected?
4. Why is blocking the word `SYSTEM` a poor defence?
5. Name three places XML may hide in an application.
