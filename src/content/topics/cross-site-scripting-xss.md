---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Cross-Site Scripting (XSS)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 154,
  "prerequisites": [
    "javascript",
    "dom",
    "html-encoding"
  ],
  "subtopics": [
    {
      "id": "reflected-xss",
      "title": "Reflected XSS"
    },
    {
      "id": "stored-xss",
      "title": "Stored XSS"
    },
    {
      "id": "dom-based-xss",
      "title": "DOM-based XSS"
    },
    {
      "id": "blind-xss",
      "title": "Blind XSS"
    },
    {
      "id": "output-encoding-by-context",
      "title": "Output encoding by context"
    }
  ],
  "alsoIn": [],
  "related": [
    "dom-based-vulnerabilities",
    "csp",
    "cookies",
    "same-origin-policy",
    "html-encoding",
    "client-side-security"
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
      "title": "PortSwigger Web Security Academy: Cross-site scripting (labs)",
      "url": "https://portswigger.net/web-security/cross-site-scripting",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Cross Site Scripting Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "OWASP DOM based XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-79: Improper Neutralization of Input During Web Page Generation",
      "url": "https://cwe.mitre.org/data/definitions/79.html",
      "kind": "standard"
    },
    {
      "title": "MDN: Content Security Policy (CSP)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP",
      "kind": "official"
    },
    {
      "title": "Hack The Box Academy: Cross-Site Scripting (XSS)",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep",
  "labs": [
    "portswigger-xss-reflected-and-stored"
  ]
}
---
## In plain words

A web page is built from HTML, and the browser trusts that HTML because it came from the site. Cross-site scripting (XSS) is when your input ends up in that HTML as **code the browser runs**, instead of as text it merely shows. Once your script runs inside the victim's page, it runs with all the trust the page has: it can read what the page can read and act as the user.

Analogy: a noticeboard shows messages visitors write. Normally a message is just words on a card. XSS is pinning a card that the building's staff read as an *instruction*, and because it is on the official board, they carry it out.

## Definition

Cross-site scripting (CWE-79) is a flaw where an application includes untrusted data in a web page without correctly neutralising it, so a browser executes attacker-supplied script in the context of that page's origin. It is a failure of **output handling**: the data was fine until the moment it was written into the page.

## Why it matters

- It is the most common client-side vulnerability and a staple of every web pentest exam.
- A working XSS runs in the victim's session, so it can steal session tokens, perform actions as the user, capture keystrokes on that page, or pivot into account takeover when chained with other flaws.
- Understanding XSS forces you to understand how browsers parse HTML, CSS and JavaScript, which underpins almost all client-side security.

## Mental model

> **XSS is an output problem. Ask only one thing: when my input is written into the page, which language is the browser parsing at that exact spot, and can my input change the parser's mind about what is code?**

Everything follows from the *sink context*:

1. **HTML body** — input between tags. Can it introduce a new tag?
2. **HTML attribute** — input inside `value="..."`. Can it break out of the attribute?
3. **JavaScript** — input inside a `<script>` block or an event handler. Can it break out of the string?
4. **URL** — input used as a link or source. Can it become a script-running URL scheme?
5. **CSS** — input inside a style. A narrower but real context.

The right defence (and the reason a payload would or would not work) depends entirely on which of these the data lands in. Learn the five contexts and you understand XSS; memorising payloads without them is why beginners get stuck.

## Core concepts

- **Three delivery types**: **reflected** (input echoed straight back in the response), **stored** (input saved and shown to others later), **DOM-based** (client-side JavaScript writes input into the page without a server round-trip).
- **Source and sink (DOM XSS)**: a *source* is where client JS reads input (`location`, `document.referrer`); a *sink* is where it writes it (`innerHTML`, `document.write`). DOM XSS is a source reaching a dangerous sink.
- **Context**: the five parsing contexts above; the single most important concept.
- **Encoding / escaping**: converting characters so the browser treats them as text (`<` becomes `&lt;`). Must match the context.
- **Same-origin policy**: why XSS is powerful — the script runs *as* the origin, inside its trust boundary.
- **Content Security Policy (CSP)**: a browser-enforced allowlist of what may run; defence in depth, not a cure.

## How it works

Reflected example: a search page echoes the term.

```http
GET /search?q=shoes HTTP/1.1
```

```html
<p>Results for shoes</p>
```

The term lands in the **HTML body context**. If the app writes it without encoding, input that contains HTML syntax is parsed as HTML rather than shown as text, and a new element can be introduced. The browser does not know the difference between HTML the developer wrote and HTML that arrived in a parameter; both came from the same response. That is the whole mechanism: the trust boundary is the *origin*, and your input entered the page inside it.

Where exactly a payload needs to break out depends on the context. In an attribute you must first close the attribute; inside a script string you must first close the string; in a URL the scheme matters. The PortSwigger labs isolate each of these so you can feel the difference, which is where to practise the exact syntax.

## Deep dive

### Why "filter the bad characters" keeps failing
Teams try to block `<script>`. Browsers run script from dozens of constructs (event handlers, `javascript:` URLs, SVG, and more), and parsers are lenient, recovering from malformed markup in ways that re-enable blocked input. The durable fix is not "remove dangerous things" but "encode for the output context so nothing is dangerous there". Blocklists lose because the attack surface is the browser's entire parsing behaviour, which no list fully captures.

### DOM XSS is a different machine with the same shape
Server-side XSS is about the response the server builds. DOM XSS happens entirely in the browser: JavaScript already on the page reads a source and writes it to a sink. The server may never see the payload (everything after `#` in a URL never leaves the browser). So you cannot find DOM XSS by looking at responses alone; you read the client-side JavaScript and trace source-to-sink. This is why experts treat DOM XSS as a code-reading task, not a request-fuzzing task.

### Context determines everything, including the fix
The same input is safe in one context and dangerous in another. HTML-encoding protects the HTML body and attribute contexts but does nothing inside a JavaScript string, which needs JavaScript escaping, and nothing for a URL context, which needs scheme validation. Applying the wrong encoding feels like a fix and is not. The expert habit is to name the context first, then choose the encoding.

### Impact is bounded by the origin, which is why origin design matters
Because an XSS runs as the page's origin, keeping sensitive functions on a *different* origin limits blast radius. This is also why `HttpOnly` cookies matter: they remove one common goal (reading the session cookie from script), though an attacker can often still act through the page even without reading the cookie.

## Worked example

On the PortSwigger "Reflected XSS into HTML context" lab, practise the reasoning rather than copying a payload:

1. Find where your input appears in the response and identify the context (view source, not just the rendered page).
2. State, in words, what the browser is parsing at that spot.
3. Decide what a payload would need to do to change the parser's state there, then try the minimal thing that proves script can run (an alert is the lab's proof).
4. Then do the attribute-context and JavaScript-context labs and notice how the *same goal* needs a different break-out each time. That contrast is the lesson.

## Attack scenarios

- Running actions as the victim on the vulnerable site (change email, make a request, post content).
- Stealing session tokens when cookies are not `HttpOnly`, leading to session hijacking.
- Capturing input typed on the affected page.
- Chaining stored XSS in an admin-visible field into admin account compromise.

## Whitebox: source to sink

Server-side (template that does not encode):

```php
// SINK: raw echo of user input into HTML
echo "<p>Results for " . $_GET['q'] . "</p>";   // vulnerable
```

Fixed by encoding for the HTML context:

```php
echo "<p>Results for " . htmlspecialchars($_GET['q'], ENT_QUOTES, 'UTF-8') . "</p>";
```

DOM-based (client JavaScript):

```javascript
// SOURCE: location.hash   SINK: innerHTML
document.getElementById('out').innerHTML = location.hash.slice(1);   // vulnerable
```

Fixed by using a safe sink that cannot introduce markup:

```javascript
document.getElementById('out').textContent = location.hash.slice(1);
```

In review you trace sources (request data, and in the DOM case `location`, `document.referrer`, `postMessage`) to sinks (template output; `innerHTML`, `document.write`, `eval`). A source reaching a sink without context-correct handling is the finding.

## Detection and evidence

- Modern frameworks auto-encode, so findings often sit where developers used a raw/`unsafe` escape hatch; grep for those.
- DOM XSS needs source review and browser tooling (DevTools, Burp's DOM Invader), not response inspection.
- For evidence, a proof-of-concept that pops a harmless `alert` in the right context is standard; you do not need a real exfiltration payload to demonstrate impact.
- Defensively, CSP violation reports surface attempts and misconfigurations.

## Common mistakes

- **Testers**: testing only the rendered page instead of the HTML source; ignoring DOM XSS because the response looks clean.
- **Developers**: relying on input filtering/blocklists; using one encoding for all contexts; using `innerHTML` where `textContent` would do; treating CSP as a reason to skip encoding.

## Defences

1. **Context-aware output encoding** — the primary fix; let a well-tested templating engine do it and do not bypass it.
2. **Safe DOM APIs** — `textContent` over `innerHTML`; avoid `eval` and `document.write`; use a trusted sanitiser (e.g. DOMPurify) when HTML really must be rendered.
3. **Content Security Policy** — defence in depth that limits what runs even if encoding is missed.
4. **HttpOnly and Secure cookies** — remove the easy token-theft goal.
5. **Framework defaults** — React, Angular and Vue encode by default; the risk moves to their explicit "dangerous" APIs, so audit those.

## How an expert learns and practises this

1. **Understand** the five contexts and the output-problem framing well enough to explain them without notes.
2. **Predict** the context for each lab by reading the HTML source before trying anything.
3. **Reproduce by hand** the reflected, stored and DOM labs on PortSwigger, one context at a time.
4. **Build and break your own**: a tiny page that echoes input, exploited, then fixed with correct encoding, then confirmed dead.
5. **Read client JS**: open a real site's scripts and practise spotting source-to-sink paths (for study only).
6. **Learn CSP** by writing one and watching what it blocks.
7. **Explain** it as a five-part note and teach it to someone.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: Cross-site scripting** — the definitive free labs, split by context and type. Start here.
- **OWASP XSS Prevention Cheat Sheet** and **DOM-based XSS Prevention Cheat Sheet** — the canonical defence references.
- **MDN: Content Security Policy** — how CSP actually works in browsers.
- **CWE-79** — precise definition and related weaknesses.
- **Hack The Box Academy: Cross-Site Scripting** and **TryHackMe XSS rooms** — guided, sandboxed practice.

## Real-world cases

Stored XSS in user-generated content (comments, profiles, support tickets) has repeatedly caused "self-propagating" worms and admin-panel compromises on large platforms, a pattern documented in many responsible disclosure write-ups. The recurring lesson is that the highest-impact XSS is usually stored and lands in a view a privileged user opens. Read bug-bounty disclosure reports to see how researchers demonstrate impact without causing harm.

## Practical exercises

1. In a lab page, place the same input in the HTML body, an attribute and a script string, and observe why one encoding cannot cover all three.
2. Solve one reflected, one stored and one DOM lab on PortSwigger, naming the context each time.
3. Add a CSP to your own project and record what it blocks and what it breaks.

## Interview questions

1. Explain XSS as an output problem, and why input filtering is the wrong primary defence.
2. Name the delivery types and how DOM-based differs from the other two.
3. Why does the correct encoding depend on context? Give an example where HTML-encoding does not help.
4. What does `HttpOnly` protect against, and what does it not?
5. How does CSP reduce XSS impact, and why is it not a replacement for encoding?

## Practise this (labs, in order)

1. **PortSwigger — all XSS labs**: reflected, stored, DOM, then the "exploiting XSS" labs that steal cookies / perform actions. Do every one: https://portswigger.net/web-security/cross-site-scripting
2. Repeat the three context labs (HTML, attribute, JS) until the break-out is automatic.
3. **PortSwigger Mystery Lab** for discovery practice: https://portswigger.net/web-security/learning-paths
4. **HackTricks — XSS** for filter-bypass and context notes: https://book.hacktricks.wiki/

## Chains

- **Stored XSS in an admin-viewed field → admin account takeover** (the high-value one).
- **XSS → steal non-HttpOnly token → ATO**, or **XSS → act as the user** (change email, then password).
- **Self-XSS + another bug (CSRF/login-CSRF) → delivered XSS**.
Drill these in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **Cross-site Scripting (XSS)**: https://hackerone.com/hacktivity
- For each, note where the input was stored, who viewed it, and how they turned an alert into real impact.

## Revision questions

1. XSS is a problem of handling input or output?
2. Name the five sink contexts.
3. What is a source and a sink in DOM-based XSS?
4. Why do blocklists of dangerous characters keep failing?
5. Which cookie flag removes the easy session-token-theft goal?
