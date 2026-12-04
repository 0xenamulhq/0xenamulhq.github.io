---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "Prototype pollution",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 186,
  "prerequisites": [
    "javascript"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "javascript",
    "json",
    "cross-site-scripting-xss",
    "dom-based-vulnerabilities"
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
      "title": "PortSwigger: Prototype pollution",
      "url": "https://portswigger.net/web-security/prototype-pollution",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Inheritance and the prototype chain",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain",
      "kind": "official"
    },
    {
      "title": "CWE-1321: Improperly Controlled Modification of Object Prototype Attributes",
      "url": "https://cwe.mitre.org/data/definitions/1321.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

In JavaScript every object quietly inherits from a shared "parent" object, the prototype. If you could write a value onto that shared parent, **every object in the program** would suddenly have it, like writing "admin: true" on a form template that every new form is copied from. Prototype pollution is exactly that: an attacker adds properties to `Object.prototype`.

## Definition

Prototype pollution is a vulnerability where an attacker injects properties into a base JavaScript prototype (usually `Object.prototype`) through unsafe merging or property assignment, affecting the behaviour of the whole application.

## Why it matters

Polluted properties can flip security flags, change configuration, or feed dangerous "gadgets" in code or libraries, leading to XSS on the client or remote code execution on Node.js servers.

## Core concepts

- **Prototype chain**: if a property is not on an object, JavaScript looks on its prototype, then up the chain.
- **`__proto__` and `constructor.prototype`**: ways to reach the prototype from a normal object.
- **Source**: where attacker input enters (URL query like `?__proto__[x]=1`, JSON body).
- **Sink / gadget**: code that later reads an unset property and uses it dangerously, for example `options.isAdmin` or a script `src`.
- **Unsafe merge**: a function that copies keys recursively without blocking `__proto__`.

## How it works

Vulnerable recursive merge:

```javascript
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === "object") {
      target[key] = merge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
merge({}, JSON.parse(req.body.settings));
```

Request:

```http
POST /settings HTTP/1.1
Content-Type: application/json

{"__proto__": {"isAdmin": true}}
```

After the merge, a brand-new empty object like `{}` answers `({}).isAdmin === true`. Any later check `if (user.isAdmin)` on an object that never set the property becomes true.

## Worked example: confirming in a lab

1. Find a place where JSON or query parameters are merged into an object (settings, profile update).
2. Send `{"__proto__":{"polluted":"yes"}}`.
3. Observe an unrelated response that now includes `"polluted":"yes"`, or an app behaviour change. In client-side testing, DevTools shows `Object.prototype.polluted` after loading `?__proto__[polluted]=yes`.
4. Stop at proof. Finding a gadget that leads to XSS or code execution is the next phase and needs separate authorisation.

Fix:

```javascript
const BLOCK = new Set(["__proto__", "constructor", "prototype"]);
function merge(t, s) {
  for (const k of Object.keys(s)) {
    if (BLOCK.has(k)) continue;
    // ... same logic
  }
}
// or create objects without a prototype: Object.create(null)
```

## Attack scenarios

- Privilege flags set to true.
- Client-side XSS through a gadget that builds a script URL from a polluted option.
- Server-side pollution leading to command execution through a library option.
- Denial of service through broken object behaviour.

## Common mistakes

- Using recursive merge or `lodash.merge` style helpers on raw user JSON.
- Assuming JSON parsing makes input safe.
- Forgetting `constructor.prototype`.

## Defences

- Block `__proto__`, `constructor` and `prototype` keys when merging.
- Use `Object.create(null)` or `Map` for user-keyed data.
- Freeze the prototype (`Object.freeze(Object.prototype)`) where compatible.
- Keep libraries updated and validate input with a schema.

## Practical exercises

1. In the browser console, run `({}).x` then `Object.prototype.x = 1; ({}).x` and explain the result.
2. Do the first PortSwigger client-side prototype pollution lab.
3. Search a project for custom deep-merge functions.

## Revision questions

1. What is the prototype chain?
2. What are a source and a gadget?
3. Why does `{"__proto__": ...}` in JSON matter?
4. Name two defences.
5. How can pollution lead to XSS?
