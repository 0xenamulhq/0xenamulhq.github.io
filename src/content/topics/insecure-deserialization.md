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
    "broken-access-control",
    "serialization",
    "server-side-template-injection",
    "input-validation"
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
      "title": "PortSwigger Web Security Academy: Insecure deserialization",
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
    },
    {
      "title": "HackTricks: deserialization",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Programs often save an object (a user, a shopping cart) into a string to store or send it — that is **serialization**. Reading it back into a live object is **deserialization**. Insecure deserialization is feeding the program a *malicious* serialized string. Because rebuilding an object can trigger the object's own code, a crafted blob can make the program run things it never intended, often ending in remote code execution.

Analogy: flat-pack furniture comes with assembly instructions. Deserialization is following the instructions in the box. If an attacker swaps in their own instructions, the "assembly" step can do far more than build a chair.

## Definition

Insecure deserialization (CWE-502) is the deserialization of attacker-controlled data by an application, allowing manipulation of the resulting objects and, in many languages, execution of code through "magic methods" invoked during or after deserialization, or through chains of existing classes ("gadget chains").

## Why it matters

- It frequently yields **remote code execution**, the highest-impact outcome, sometimes from a single cookie or parameter.
- It is subtle: the dangerous step is "turning data back into an object", which developers rarely think of as a sink.
- It appears across Java, PHP, Python, .NET and Ruby, so the concept transfers widely.

## Mental model

> **Deserialization runs code as a side effect of rebuilding objects. If an attacker controls the serialized blob, they control which objects get built and which of their methods fire — so untrusted data reaching a deserializer is a code-execution sink, not a parsing step.**

Questions:

1. **Is the app deserializing data I control?** A serialized cookie, a hidden field, an API body, a cache/queue message.
2. **Can I recognise the format?** PHP (`O:`...), Java (base64 starting `rO0`), .NET, Python pickle, etc. Format tells you the engine and the technique.
3. **What runs on rebuild?** "Magic methods" that fire automatically, or a gadget chain assembled from classes already on the server's classpath.

The payloads are tool-generated; the *insight* is that deserializing untrusted data is inherently dangerous.

## Core concepts

- **Serialization formats**: native binary/text formats (Java serialization, PHP serialize, Python pickle, .NET) are dangerous; **pure data formats** (JSON, with safe parsers) are not, unless the app adds type information that lets attackers choose classes.
- **Magic methods**: language hooks that run during lifecycle events (e.g. PHP `__wakeup`/`__destruct`, Java `readObject`). These are where attacker-triggered code starts.
- **Gadget chain**: a sequence of existing classes whose combined behaviour, triggered via magic methods, reaches a dangerous operation. Tools can generate these for known libraries.
- **Signed/encrypted state**: if serialized objects are integrity-protected with a secret the attacker lacks, tampering fails — a key defence.
- **Look-alike risk in JSON**: insecure "polymorphic" JSON settings that embed type names re-create the danger in a "safe" format.

## How it works

The app stores an object in a client-visible place (say a serialized session cookie). Normally the client just returns it unchanged. If the app deserializes it without integrity protection, an attacker can modify fields (privilege flags, user IDs) for simple attacks, or supply a crafted object/gadget chain for code execution. The exact blob is format- and library-specific and is produced by well-known tools in a lab; what matters conceptually is that the server *rebuilt an object from bytes you controlled*, and the rebuild did the damage.

## Deep dive

### Why "just validating fields" misses the point
Teams sometimes validate the *values* after deserialization. Too late: with gadget chains, the harmful effect happens *during* the rebuild, before any of your validation runs. The only robust answer is to not deserialize untrusted data with a dangerous deserializer at all, or to integrity-protect it so tampering is detected before deserialization.

### Gadget chains: using the app's own bricks
You rarely inject new code. Instead you assemble a chain from classes already present (in the app and its libraries) whose side effects, when triggered in sequence by deserialization, reach something dangerous. This is why simply "not calling eval" does not save you: the gadgets are ordinary library classes. It is also why keeping dependencies minimal and patched reduces available gadgets.

### Format recognition is half the battle
An expert glances at a blob and knows the engine: PHP serialized strings have a distinctive `O:4:"User":...` shape; Java serialized objects base64-encode to something starting `rO0AB`; Python pickle and .NET have their own tells. Recognising the format tells you which tool and technique apply, turning a scary blob into a known process.

### The JSON caveat
JSON itself is data, so a normal JSON parser is safe. The danger returns when frameworks enable **polymorphic deserialization** that reads a type name from the JSON and instantiates it — now the attacker chooses classes again. So "we use JSON" is not automatically safe; the setting matters.

## Worked example

On PortSwigger's deserialization labs:

1. Start with the **PHP** labs: modify a serialized cookie's fields to change your privileges — this teaches the "attacker controls the object" idea without gadget chains.
2. Move to the labs that use **magic methods** and then **gadget chains**, using the tools the lab points to, in the sandbox.
3. For each, note the *format* and *where* the app deserialized your input. The location (cookie, parameter) is the finding; the payload is a consequence.

## Attack scenarios

- Remote code execution via a gadget chain from a serialized cookie, parameter or API body.
- Privilege escalation by editing fields of a serialized object (role, user id) when there is no integrity check.
- Denial of service via objects that consume huge resources on rebuild.
- Reaching internal functionality by instantiating unexpected classes.

## Whitebox: source to sink

Vulnerable (PHP example):

```php
// SOURCE: a cookie the client controls   SINK: unserialize()
$user = unserialize(base64_decode($_COOKIE['user']));   // rebuilds arbitrary objects
```

Safer: do not deserialize untrusted native formats. Use plain JSON with a safe parser and build the object yourself, and integrity-protect any state you must round-trip through the client:

```php
$data = json_decode($_COOKIE['user'], true);   // data only, no object instantiation
// validate fields, then construct your own object explicitly
```

In review, find deserialization sinks (`unserialize`, Java `readObject`/`ObjectInputStream`, Python `pickle.loads`, .NET `BinaryFormatter`, unsafe polymorphic JSON) and check whether their input can be attacker-controlled.

## Common mistakes

- **Testers**: not recognising serialized formats; assuming JSON means safe.
- **Developers**: deserializing untrusted native formats; relying on post-deserialization validation; enabling polymorphic JSON type handling; keeping unused, gadget-rich libraries on the classpath.

## Defences

1. **Do not deserialize untrusted data** with dangerous deserializers; prefer plain data formats (JSON) with safe parsers.
2. **Integrity-protect** any serialized state sent to clients (sign/encrypt with a server secret) so tampering is detected.
3. **Avoid polymorphic/type-embedding** deserialization settings.
4. **Minimise and patch dependencies** to reduce available gadget chains; use allowlists of permitted classes where the platform supports it.
5. **Least privilege** so successful RCE is contained.

## Practise this (labs, in order)

1. **PortSwigger — all insecure deserialization labs**, PHP field-tampering first, then magic methods, then gadget chains: https://portswigger.net/web-security/deserialization
2. **OWASP Deserialization Cheat Sheet** for the per-language defences: https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html
3. **HackTricks — deserialization** for per-language recognition and tooling: https://book.hacktricks.wiki/

## Chains

- **Insecure deserialization → RCE → credential theft → lateral movement** (same downstream as command injection and SSTI).
- **Field tampering → privilege escalation** when state is not integrity-protected.
Work "foothold → escalate" in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **Insecure Deserialization / RCE**: https://hackerone.com/hacktivity
- Java/PHP deserialization CVEs in frameworks are a rich study; note the serialized entry point and the gadget source.

## Interview questions

1. Why is deserializing untrusted data dangerous even if you validate the result afterwards?
2. What is a gadget chain, and why does "we don't call eval" not protect you?
3. How can you recognise PHP vs Java serialized data?
4. Why can JSON still be unsafe in some frameworks?
5. What is the single best defence, and the fallback when you must round-trip state through the client?

## Revision questions

1. What runs as a side effect of deserialization?
2. Name two dangerous native deserializers across languages.
3. What is a magic method in this context?
4. How does integrity-protecting serialized state help?
5. When is JSON not safe?
