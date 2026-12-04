---
{
  "domain": "b6-api-security",
  "subject": "API foundations",
  "title": "SOAP",
  "difficulty": "intermediate",
  "importance": "optional",
  "tier": "full",
  "order": 191,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rest-architecture",
    "json-and-xml",
    "xml-external-entity",
    "api-discovery",
    "input-validation"
  ],
  "written": true,
  "commands": [
    "curl",
    "xmllint"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP Web Service Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Web_Service_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "OWASP XML External Entity Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: XXE injection",
      "url": "https://portswigger.net/web-security/xxe",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

SOAP is an older, more formal way for programs to talk. Every message is an **XML envelope** with a fixed structure, like an official letter with a mandatory header and body. It is less fashionable than REST, but banks, insurers, governments and big enterprise systems still use it heavily, so you will meet it in real assessments.

## Definition

SOAP (Simple Object Access Protocol) is an XML-based messaging protocol for calling operations on a remote service. Messages contain an `Envelope`, an optional `Header` and a `Body`. The available operations and data types are usually described in a **WSDL** (Web Services Description Language) file.

## Why it matters

- Legacy and internal services often run SOAP with less testing than the shiny public REST API.
- Because everything is XML, SOAP endpoints are a classic home for **XXE** and XML injection.
- The WSDL is a ready-made map of every operation, which makes discovery easy if it is exposed.

## Core concepts

- **Envelope, Header, Body**: the required structure. Security tokens (WS-Security) live in the Header.
- **WSDL**: lists operations, input and output messages, and the endpoint URL. Often found at `?wsdl`.
- **SOAPAction header**: names the operation being called (SOAP 1.1).
- **Faults**: structured error messages, sometimes very verbose.
- **WS-Security**: a standard for signing and encrypting parts of the message and carrying tokens.

## How it works

Fetching the WSDL and calling an operation:

```bash
curl -s "https://legacy.example.test/AccountService?wsdl" | xmllint --format - | less
```

```http
POST /AccountService HTTP/1.1
Host: legacy.example.test
Content-Type: text/xml; charset=utf-8
SOAPAction: "getBalance"

<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Header/>
  <soap:Body>
    <getBalance><accountId>55021</accountId></getBalance>
  </soap:Body>
</soap:Envelope>
```

Response:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body><getBalanceResponse><balance>1520.00</balance></getBalanceResponse></soap:Body>
</soap:Envelope>
```

## Attack scenarios

- **XXE**: if the XML parser processes a `DOCTYPE`, an attacker can read local files or make server-side requests:

```xml
<!DOCTYPE x [<!ENTITY f SYSTEM "file:///etc/hostname">]>
<soap:Envelope ...><soap:Body><getBalance><accountId>&f;</accountId></getBalance></soap:Body></soap:Envelope>
```

- **Broken access control**: changing `accountId` to someone else's (the same BOLA idea as REST).
- **Hidden operations**: the WSDL lists admin operations the client never calls.
- **SQL injection** through element values.
- **Verbose faults** revealing stack traces and internal hostnames.
- **XML bombs**: nested entities that expand to gigabytes (denial of service).

## Common mistakes

- Exposing the WSDL publicly without need.
- Leaving DTD processing enabled in the XML parser.
- Relying on the client to only call "normal" operations.

## Defences

- Disable DTDs and external entities in every XML parser.
- Validate messages against the schema and limit message size.
- Authorize every operation and every object ID on the server.
- Return generic faults to clients and log details internally.
- Restrict WSDL access and use TLS, plus WS-Security where message-level protection is required.

## Practical exercises

1. Format a sample WSDL with `xmllint --format` and list every operation it defines.
2. In a lab, send one SOAP request with Burp Repeater and change an ID value.
3. Complete a PortSwigger XXE lab and explain how the same payload would fit inside a SOAP body.

## Revision questions

1. What are the three parts of a SOAP message?
2. What is a WSDL and why is it useful to an attacker?
3. Why are SOAP services a common place to find XXE?
4. How is BOLA in SOAP similar to BOLA in REST?
5. What parser setting prevents XXE?
