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
    "dom-based-vulnerabilities",
    "insecure-deserialization",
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
      "title": "PortSwigger Web Security Academy: Prototype pollution",
      "url": "https://portswigger.net/web-security/prototype-pollution",
      "kind": "tutorial"
    },
    {
      "title": "CWE-1321: Improperly Controlled Modification of Object Prototype Attributes",
      "url": "https://cwe.mitre.org/data/definitions/1321.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Research: prototype pollution",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: prototype pollution",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

In JavaScript, almost every object inherits default properties from a shared blueprint called the **prototype**. Prototype pollution is tricking the app into writing to that shared blueprint, so your injected property suddenly appears on *every* object in the app. If some later code reads that property to make a decision, you have influenced code you never touched.

Analogy: every employee inherits the company handbook. Prototype pollution is editing the master handbook so that a new rule ("everyone is an admin") silently applies to all staff at once.

## Definition

Prototype pollution (CWE-1321) is a JavaScript vulnerability where an attacker adds or modifies properties on `Object.prototype` (or another shared prototype) through unsafe recursive merges, property assignment from user input, or unsafe parsing, causing those properties to be inherited by all objects and affecting application behaviour.

## Why it matters

- It is specific to JavaScript (Node.js and browsers), which dominates modern web apps, so it is increasingly common.
- Alone it is subtle, but it frequently **chains** into XSS (client-side) or RCE (server-side), which is exactly the chaining skill you want.
- It rewards reading JavaScript and reasoning about data flow, a senior skill.

## Mental model

> **One shared blueprint, inherited by everything. Pollution is writing to that blueprint via a crafted property path (like `__proto__`). The pollution itself does little; the impact comes from a "gadget" — existing code that later reads the polluted property and does something dangerous with it.**

Two halves, both needed for impact:

1. **Source**: a place where attacker-controlled keys get written into an object unsafely — a recursive merge, `Object.assign` of user data, query-string/JSON parsing into an object, or setting a nested path from input.
2. **Gadget**: existing code that reads a property that could now be inherited from the polluted prototype and uses it for a security decision (building HTML, spawning a process, choosing a config value).

## Core concepts

- **Prototype chain**: objects inherit properties from their prototype; `Object.prototype` sits at the top, shared by nearly everything.
- **`__proto__` / `constructor.prototype`**: the property paths used to reach and modify the prototype.
- **Unsafe merge / deep assign**: recursive copy functions that follow attacker-controlled keys into the prototype.
- **Gadget**: existing, benign code whose behaviour changes when a specific property is present on the prototype.
- **Client-side vs server-side**: client-side pollution often chains to DOM XSS; server-side (Node.js) can chain to RCE via gadgets like command/option properties.

## How it works

The app takes structured input (JSON, a query string, a form) and merges it into an object using a function that recursively follows keys. If that function does not guard against special keys, an input whose key path targets the prototype writes your value onto the shared prototype. From then on, any object that does not have that property of its own will *inherit* your value. Whether that matters depends entirely on finding a gadget — later code that reads such a property. The PortSwigger labs give you both halves in a controlled setting so you learn to connect source to gadget, which is the real skill.

## Deep dive

### Pollution without a gadget is just noise
The property on the prototype does nothing by itself. Beginners prove pollution (they can set a property on all objects) and stop, puzzled that nothing happens. The expert move is the second half: hunting a **gadget** — code that reads a config flag, an HTML sink, a command option, a template default — that your inherited property now controls. Learning to find gadgets is the heart of this topic.

### Client-side → DOM XSS
In the browser, pollution frequently chains into DOM XSS: a library reads an option (say, an HTML string or a sink configuration) that, when inherited from a polluted prototype, lets you inject markup. PortSwigger built tooling (DOM Invader) that helps find these source-and-gadget pairs, which is the practical way to learn it.

### Server-side → RCE
In Node.js, gadgets can be more dangerous: properties that influence child-process spawning, template rendering, or configuration can turn pollution into remote code execution. This is why server-side prototype pollution is treated as high severity when a gadget exists.

### Why the fix is structural
Because pollution exploits language behaviour (inheritance) plus unsafe merges, the defences are structural: avoid unsafe recursive merges, reject dangerous keys, use data structures without the shared prototype for untrusted maps, and freeze the prototype. No amount of value validation helps if the *keys* can reach the prototype.

## Worked example

On PortSwigger's prototype pollution labs:

1. Client-side first: find the **source** (where input is merged/assigned) and confirm you can set a property on the prototype.
2. Then find the **gadget** the lab exposes and chain pollution → DOM XSS. Use DOM Invader to speed up source/gadget discovery.
3. Do the **server-side** labs to see pollution → RCE via a gadget.
Write both halves for each lab: the source and the gadget. Impact needs both.

## Attack scenarios

- Client-side pollution chained to DOM XSS, then to account actions/takeover.
- Server-side pollution chained to RCE via a dangerous gadget.
- Bypassing security checks that read an inherited property (e.g. a default that becomes attacker-controlled).
- Denial of service by polluting properties that break application logic.

## Whitebox: source to sink

Vulnerable (unsafe recursive merge follows attacker keys):

```javascript
// SOURCE: user-controlled object   SINK: recursive merge into a target, no key guard
function merge(target, src) {
  for (const key in src) {
    if (typeof src[key] === 'object') merge(target[key], src[key]); // follows __proto__
    else target[key] = src[key];
  }
}
merge({}, JSON.parse(userInput));   // can reach Object.prototype
```

Safer (reject dangerous keys; use null-prototype objects; freeze):

```javascript
const BAD = new Set(['__proto__', 'constructor', 'prototype']);
function safeMerge(target, src) {
  for (const key of Object.keys(src)) {
    if (BAD.has(key)) continue;                 // never follow prototype-reaching keys
    // ...recurse with the same guard...
  }
}
// and/or: Object.create(null) for untrusted maps; Object.freeze(Object.prototype)
```

In review, find recursive merges / deep assigns / nested-path setters fed by user input, and check for key guards.

## Common mistakes

- **Testers**: proving pollution but not finding a gadget (no impact shown).
- **Developers**: unsafe recursive merge utilities; trusting library merge functions; validating values but not keys; not using null-prototype objects for untrusted data.

## Defences

1. **Reject dangerous keys** (`__proto__`, `constructor`, `prototype`) in merges and nested setters.
2. **Use `Object.create(null)`** (null-prototype) for maps built from untrusted input.
3. **Avoid unsafe recursive merges**; use vetted, pollution-safe utilities.
4. **`Object.freeze(Object.prototype)`** where feasible as defence in depth.
5. Keep dependencies patched, since many pollution bugs live in libraries.

## Practise this (labs, in order)

1. **PortSwigger — all prototype pollution labs**, client-side (with DOM Invader) then server-side: https://portswigger.net/web-security/prototype-pollution
2. **PortSwigger Research — prototype pollution** for gadget-hunting methodology: https://portswigger.net/research
3. **HackTricks — prototype pollution** for source/gadget lists: https://book.hacktricks.wiki/

## Chains

- **Prototype pollution → DOM XSS → account takeover** (client-side).
- **Prototype pollution → RCE** (server-side, via a dangerous gadget).
- **Pollution → bypass a security flag** that code reads from the (now polluted) prototype.
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, search **"prototype pollution"** — note how reports always pair a source with a gadget to show impact: https://hackerone.com/hacktivity
- Library CVEs (merge utilities) are a rich source of real gadgets.

## Interview questions

1. What is the prototype chain, and why does polluting it affect everything?
2. Why is pollution without a gadget not a real finding?
3. Give one client-side and one server-side impact.
4. Why do key guards (not value validation) fix this?
5. How does `Object.create(null)` help?

## Revision questions

1. What shared thing does prototype pollution modify?
2. Which property paths reach the prototype?
3. What is a "gadget" and why is it required for impact?
4. Client-side pollution most often chains into what?
5. Name two structural defences.
