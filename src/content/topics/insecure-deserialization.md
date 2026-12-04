---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Insecure deserialization",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 179,
  "prerequisites": [
    "serialization"
  ],
  "subtopics": [
    {
      "id": "gadget-chains-concept",
      "title": "Gadget chains concept"
    },
    {
      "id": "safe-formats",
      "title": "Safe formats"
    },
    {
      "id": "integrity-checks",
      "title": "Integrity checks"
    }
  ],
  "alsoIn": [],
  "related": [
    "command-injection",
    "json",
    "file-upload-vulnerabilities",
    "broken-access-control"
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
      "title": "PortSwigger: Insecure deserialization",
      "url": "https://portswigger.net/web-security/deserialization",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Deserialization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-502: Deserialization of Untrusted Data",
      "url": "https://cwe.mitre.org/data/definitions/502.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

**Serialization** turns an object in memory into a string of bytes so it can be stored or sent, like flat-packing furniture. **Deserialization** builds the furniture again from the box. If a stranger can hand you a box, and your program builds whatever the box says, the stranger decides what gets built, including objects that run code while being built.

## Definition

Insecure deserialization is a flaw where an application reconstructs objects from untrusted serialized data without verification, allowing attackers to tamper with data, bypass logic or, with the right "gadget" classes, execute code.

## Why it matters

It often leads to remote code execution or privilege escalation, and it hides in cookies, hidden form fields, API bodies, message queues and caches that developers think of as "internal".

## Core concepts

- **Formats**: PHP `serialize()`, Java serialization (starts `rO0AB` in Base64), Python `pickle`, .NET `BinaryFormatter`, Ruby `Marshal`. JSON is safer by itself but not if it names classes.
- **Magic methods**: code that runs automatically during loading (`__wakeup`, `readObject`, `__reduce__`).
- **Gadget chain**: a sequence of existing classes whose automatic methods, linked together, perform something dangerous.
- **Tampering**: changing a plain field such as `isAdmin`.
- **Signing**: a signature or MAC that lets the server reject modified data.

## How it works

A PHP cookie that stores the user object:

```http
GET /account HTTP/1.1
Cookie: user=Tzo0OiJVc2VyIjoyOntzOjQ6Im5hbWUiO3M6NToiYWxpY2UiO3M6NzoiaXNBZG1pbiI7YjowO30%3D
```

Decoded Base64: `O:4:"User":2:{s:4:"name";s:5:"alice";s:7:"isAdmin";b:0;}`.

The server runs `unserialize(base64_decode($_COOKIE['user']))` and trusts the result.

## Worked example: tampering

1. Decode the cookie (Burp Decoder or CyberChef).
2. Change `b:0;` to `b:1;` for `isAdmin`. Re-encode and send.
3. If the admin panel appears, the application trusted unsigned serialized data.
4. For code execution, testers need a known gadget chain for the exact library version, which is a lab-only step and out of scope for a first report. Reporting the tampering and the use of `unserialize` on user data is enough.

Fix: do not deserialize cookies; keep state on the server and put only a random session ID in the cookie. If you must send data, use plain JSON with strict validation and sign it:

```php
$data = json_decode($payload, true);
if (!is_array($data) || !hash_equals(hash_hmac('sha256', $payload, KEY), $sig)) { http_response_code(400); exit; }
```

## Attack scenarios

- Changing privilege or price fields in serialized objects.
- Gadget chains for remote code execution in Java or PHP libraries.
- Reading files through classes that open paths when loaded.
- Denial of service with deeply nested objects.

## Common mistakes

- Treating a Base64 cookie as "encrypted".
- Using `pickle` or `unserialize` on network data.
- Relying on class-name allow-lists that are incomplete.

## Defences

- Never deserialize untrusted data with native object serializers.
- Use simple data formats (JSON) and validate against a schema.
- Sign or encrypt data with a server-side key and verify before parsing.
- Keep session state on the server.
- Run with least privilege and monitor deserialization errors.

## Practical exercises

1. Do the PortSwigger lab "Modifying serialized objects".
2. Decode a Base64 cookie from a lab app and describe each field.
3. Search a codebase for `unserialize(`, `pickle.loads` and `ObjectInputStream`.

## Revision questions

1. What do serialization and deserialization mean?
2. Why is Base64 not protection?
3. What is a gadget chain?
4. Why is JSON usually safer?
5. What is the safest design for session state?
