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
    "json",
    "soap",
    "input-validation",
    "json-and-xml"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl",
    "xmllint"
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
      "title": "PortSwigger Web Security Academy: XML external entity (XXE) injection",
      "url": "https://portswigger.net/web-security/xxe",
      "kind": "tutorial"
    },
    {
      "title": "OWASP XML External Entity Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-611: Improper Restriction of XML External Entity Reference",
      "url": "https://cwe.mitre.org/data/definitions/611.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: XXE",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

XML can define "entities" — shortcuts that expand into something else, like a mail-merge field. XML can also define entities that pull their value from an **external source**, such as a file on the server or a URL. XXE is sending XML that defines such an entity so the server's XML parser fetches a file (or makes a request) you should not be able to reach, and often hands you the contents.

Analogy: a form letter where you are allowed to define your own shortcuts. You define `[secret]` to mean "the contents of the safe", and when the office prints the letter, it helpfully pastes the safe's contents in for you.

## Definition

XXE (CWE-611) is a vulnerability in which an XML parser processes external entity references in attacker-supplied XML, allowing file disclosure, server-side request forgery, and in some cases denial of service or further impact. The root cause is a parser configured to resolve external entities and DTDs.

## Why it matters

- It can read sensitive server files and reach internal systems (an SSRF primitive), so impact is often high.
- Anywhere XML is accepted — SOAP APIs, file uploads (many document/image formats are XML under the hood), SAML, config imports — is a candidate.
- It teaches you that *parsers* are attack surface, a theme that recurs (deserialization, template engines).

## Mental model

> **XXE is a parser feature turned against you. If an XML parser resolves external entities, then attacker XML can tell the server to go fetch a file or URL. The whole bug is a parser setting; the whole fix is turning that setting off.**

Questions:

1. **Does the app parse XML I can influence?** Direct XML bodies, SOAP, uploaded XML-based files (e.g. some document/image formats), SAML.
2. **Does the parser resolve external entities / DTDs?** If yes, XXE is likely.
3. **Can I see the result?** In-band (entity value reflected) or blind/out-of-band (make the parser call a server I control).

## Core concepts

- **Entity**: an XML shortcut. An **external entity** pulls its value from a URI (`file://`, `http://`).
- **DTD (Document Type Definition)**: where entities are declared; external/inline DTDs are the mechanism.
- **In-band XXE**: the entity's value appears in the response.
- **Blind / OOB XXE**: no reflection, so you make the parser contact an out-of-band server you control to confirm and exfiltrate.
- **XInclude**: a way to trigger XXE-like behaviour even when you cannot control the whole document.
- **Hidden XML**: many formats (office documents, SVG, some image metadata) are XML, so an "image upload" can be an XXE vector.

## How it works

The app parses XML you send. If the parser allows DTDs and external entities, your XML can declare an entity whose value is a local file or a URL, then reference it in the document. When the parser expands the entity, it reads that file or makes that request, and if the value is reflected back, you receive the file's contents. Where nothing is reflected, you declare an entity pointing at a server you control and confirm/exfiltrate out of band. The exact payloads are standard and shown in the PortSwigger labs; the insight is that the *parser configuration* decided whether any of this is possible.

## Deep dive

### It is a configuration bug, almost always
Unlike injection bugs that need careful payload crafting per context, XXE is overwhelmingly about one thing: a parser left with DTD/external-entity processing enabled. That is why the fix is uniform across languages — disable DTDs and external entities — and why finding XXE often comes down to recognising an XML entry point and testing the parser's behaviour.

### XXE is a powerful SSRF primitive
Because the parser can fetch URLs, XXE can reach internal services and cloud metadata just like SSRF, in addition to reading local files. So an XXE on an internal-facing service can escalate the same way SSRF does. Treat the two topics as neighbours.

### Blind XXE and the out-of-band trick
Modern apps often do not reflect parsed values, so naive in-band XXE "fails" even when the parser is vulnerable. The professional approach is to prove it out of band: make the parser contact a server you control (Burp Collaborator in labs) and, with more advanced DTD techniques, exfiltrate data through those callbacks. "No reflection" is not "not vulnerable".

### Hidden XML entry points
The best XXE findings are often where developers did not realise XML was involved: an avatar upload that accepts SVG, a document import, a SAML assertion, a "convert this file" feature. Recognising that a format is XML-backed is what separates testers who find XXE from those who miss it.

## Worked example

On PortSwigger's XXE labs:

1. Start with the in-band file-disclosure lab: define an entity pointing at a server file and see it returned.
2. Do the **SSRF-via-XXE** lab (reach an internal address).
3. Do the **blind / out-of-band** labs using Collaborator, and the **XInclude** and **file-upload (image/SVG)** labs.
For each, note the XML entry point and that the parser resolved an external entity.

## Attack scenarios

- Reading sensitive files (config, credentials, source) from the server.
- SSRF to internal services and cloud metadata via the parser's fetch.
- Blind exfiltration out of band when nothing is reflected.
- Denial of service via entity-expansion ("billion laughs"), on parsers that allow it.

## Whitebox: source to sink

Vulnerable (parser resolves entities — Java example of the dangerous default):

```java
// SINK: a parser with DTD/external entities enabled on untrusted XML
DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
DocumentBuilder db = dbf.newDocumentBuilder();     // defaults may allow DTDs/entities
Document doc = db.parse(userSuppliedXmlStream);
```

Safer (disable DTDs and external entities):

```java
DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
dbf.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true); // no DTDs = no XXE
dbf.setExpandEntityReferences(false);
```

In review, find XML parsing of untrusted input and confirm DTD/external-entity processing is disabled (the exact flags vary per language/library; the OWASP cheat sheet lists them).

## Common mistakes

- **Testers**: giving up when nothing is reflected (missing blind XXE); not testing file uploads (SVG/office docs) as XML.
- **Developers**: using default parser settings; disabling entities in one parser but not another in the same app; allowing XML where JSON would do.

## Defences

1. **Disable DTDs and external entity resolution** in every XML parser (the primary, near-complete fix).
2. **Prefer less complex formats** (JSON) where XML is not required.
3. **Patch and configure** XML libraries per the OWASP XXE Prevention Cheat Sheet.
4. Validate and constrain uploaded file types; parse document/image formats with hardened libraries.

## Practise this (labs, in order)

1. **PortSwigger — all XXE labs**: in-band file read, SSRF-via-XXE, blind/OOB, XInclude, file-upload: https://portswigger.net/web-security/xxe
2. **OWASP XXE Prevention Cheat Sheet** for the exact per-language flags: https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html
3. **HackTricks — XXE** for payloads and hidden vectors: https://book.hacktricks.wiki/

## Chains

- **XXE → SSRF → cloud metadata → credentials** (same escalation as SSRF).
- **XXE → file read → source/secrets → further compromise**.
- **File upload (SVG/doc) → XXE → internal access** (combine with file-upload).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"XXE"**, **"XML external entity"**: https://hackerone.com/hacktivity
- Note the entry point — many are file uploads or SAML, not obvious XML bodies.

## Interview questions

1. What parser behaviour makes XXE possible, and what is the fix?
2. Why is XXE also an SSRF primitive?
3. How do you confirm blind XXE?
4. Why are file uploads a common XXE vector?
5. Name two impacts of XXE besides file disclosure.

## Revision questions

1. What is an external entity?
2. XXE is primarily a configuration bug in what component?
3. What single setting change prevents most XXE?
4. What does "blind XXE" require to confirm?
5. Name two XML-backed file formats that can carry XXE.
