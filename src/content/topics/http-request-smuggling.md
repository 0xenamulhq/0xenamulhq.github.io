---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "HTTP request smuggling",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 183,
  "prerequisites": [
    "http-headers",
    "reverse-proxies"
  ],
  "subtopics": [
    {
      "id": "cl-te-and-te-cl-desync",
      "title": "CL.TE and TE.CL desync"
    },
    {
      "id": "http-2-downgrade",
      "title": "HTTP/2 downgrade"
    },
    {
      "id": "detection-with-timing",
      "title": "Detection with timing"
    }
  ],
  "alsoIn": [],
  "related": [
    "http",
    "http-headers",
    "web-cache-poisoning",
    "request-and-response-structure",
    "reverse-proxies",
    "broken-access-control"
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
      "title": "PortSwigger Web Security Academy: HTTP request smuggling",
      "url": "https://portswigger.net/web-security/request-smuggling",
      "kind": "tutorial"
    },
    {
      "title": "CWE-444: Inconsistent Interpretation of HTTP Requests (HTTP Request Smuggling)",
      "url": "https://cwe.mitre.org/data/definitions/444.html",
      "kind": "standard"
    },
    {
      "title": "RFC 9112: HTTP/1.1 message syntax (Content-Length / Transfer-Encoding)",
      "url": "https://www.rfc-editor.org/rfc/rfc9112",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Research: HTTP request smuggling",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: HTTP request smuggling",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep"
}
---
## In plain words

Big sites have a front server (a proxy or CDN) that receives your request and forwards it to a back-end server. HTTP request smuggling happens when those two servers **disagree about where one request ends and the next begins**. You send one carefully shaped request; the front end sees one request, the back end sees one-and-a-bit, and the leftover bit gets glued onto the *next* person's request. Now you are influencing other users' traffic.

Analogy: two clerks share a conveyor belt of letters. If they count the pages of each letter differently, clerk B starts reading the last page of your letter as the first page of the next customer's letter. You just slipped words into a stranger's letter.

## Definition

HTTP request smuggling (CWE-444) is an attack that exploits inconsistencies between how two HTTP servers (typically a front-end proxy and a back-end server) parse the boundaries of HTTP/1.1 requests, usually via conflicting `Content-Length` and `Transfer-Encoding` headers, letting an attacker prepend data to another user's request.

## Why it matters

- Impact is high and unusual: it affects **other users**, can bypass front-end security controls, poison caches, and capture other people's requests (including their credentials/session).
- It is a flagship **advanced** topic — prominent in BSCP and respected in bug bounty because it is hard and well-paid.
- It teaches you to think about the *system* of servers, not a single app, which is how senior testers think.

## Mental model

> **Two parsers, one byte stream. Smuggling is any time you can make the front end and back end disagree about the length of the first request, so your extra bytes become the start of the next request on that connection.**

Three questions:

1. **How does each server decide length?** `Content-Length` (count bytes) or `Transfer-Encoding: chunked` (read until a zero-size chunk). Disagreement is the bug.
2. **Which server is fooled?** The classic variants are named by who honours which header (CL.TE, TE.CL, TE.TE).
3. **What do my leftover bytes do?** They prefix the next request: steal it, redirect it, or smuggle a privileged path.

You are exploiting a *parsing disagreement*, not the app's logic.

## Core concepts

- **Keep-alive / connection reuse**: back ends reuse one TCP connection for many users' requests, which is why your leftover bytes can land on someone else's request.
- **Content-Length (CL)**: "the body is exactly N bytes".
- **Transfer-Encoding: chunked (TE)**: "the body is a series of sized chunks, ending with a zero-size chunk".
- **CL.TE / TE.CL / TE.TE**: the three classic desync patterns, by which server trusts which header.
- **HTTP/2 downgrading**: front ends that translate HTTP/2 to HTTP/1.1 can reintroduce desync; a modern, large area (studied in PortSwigger research).
- **Confirmation by timing**: a desync often shows as a delay, used to detect it safely before doing anything else.

## How it works

The root is that HTTP/1.1 offers two ways to state body length, and if a request contains both in a conflicting way, two servers can resolve the conflict differently. One server treats part of your request as body; the other treats the same bytes as the next request. Because the back-end connection is shared, those bytes attach to whichever request comes next on that connection. The detail of exactly which headers to send for each variant is engine-specific and is precisely what the PortSwigger labs isolate — you confirm a desync first (usually by a timing difference) before anything else, because blind probing on real systems can disrupt other users.

## Deep dive

### Why this is a systems bug, not an app bug
Every other web vuln so far lives in one application. Smuggling lives in the *seam between two servers*. That is why it bypasses front-end controls: a rule enforced by the proxy never sees the smuggled request, which is assembled on the back end. Thinking at the "chain of servers" level is the mental shift that makes advanced testing possible, and it carries into cache poisoning and host-header attacks.

### The three classic variants, conceptually
- **CL.TE**: the front end uses `Content-Length`, the back end uses `Transfer-Encoding`. 
- **TE.CL**: the reverse.
- **TE.TE**: both support `Transfer-Encoding`, but one can be tricked into ignoring it via an obfuscated header, collapsing to one of the above.
You do not memorise payloads; you reason about *who honours which header* and craft the minimal request that makes them disagree. The labs give you a safe place to feel each one.

### HTTP/2 made it new again
Many front ends speak HTTP/2 to the browser and HTTP/1.1 to the back end. The translation ("downgrade") can smuggle length/boundary ambiguities that HTTP/2's binary framing was supposed to remove. This reopened smuggling as a research-rich area; PortSwigger's research is the canonical reading.

### Why detection must be careful and timing-based
Because smuggling affects other users, reckless testing can break a live site or capture real users' data. The professional approach is to confirm a desync with a **timing** signal (a request that would hang only if a desync occurred) on a connection you control, and to stop there unless you have explicit authorisation to go further. This is both an ethics and a safety point, and graders/clients expect you to know it.

## Worked example

On PortSwigger's request-smuggling labs, build the skill safely:

1. Start with the "detecting" labs: learn the **timing-based** confirmation so you never blindly disrupt a system.
2. Then the CL.TE and TE.CL "confirming" labs: see the parsing disagreement in Repeater, one controlled request at a time.
3. Finally the "exploiting" labs (bypass front-end controls, capture another request) — all in the sandbox.
4. Write, in one sentence per lab, which server honoured which header. That sentence is the whole bug.

## Attack scenarios

- Bypassing front-end access controls to reach restricted back-end paths.
- Capturing other users' requests (and their session tokens) by making their request append to your stored prefix.
- Poisoning a shared cache so other users receive attacker-controlled responses (see web cache poisoning).
- Delivering reflected XSS or redirects to other users without them clicking anything.

## Whitebox: source to sink

This bug is usually not in application code but in the **configuration and software** of the proxy/back-end pair. The "source to sink" view is architectural:

- **Source**: a request that contains ambiguous length metadata (both `Content-Length` and `Transfer-Encoding`, or an obfuscated `Transfer-Encoding`).
- **Sink**: two servers on a reused connection that resolve that ambiguity differently.

The fix lives in the infrastructure: make the front end **reject ambiguous requests** and normalise them, use **HTTP/2 end to end** where possible, and ensure both servers use the same, strict parser. In review you check proxy/server versions and config, not a line of app code.

## Common mistakes

- **Testers**: probing live systems destructively; skipping the timing-based confirmation; assuming HTTP/2 sites are immune.
- **Operators**: mismatched proxy/back-end software with different parsing; downgrading HTTP/2 to HTTP/1.1 without strict validation; not rejecting requests that carry both length headers.

## Defences

1. **Use HTTP/2 end to end** and avoid downgrading to HTTP/1.1 where possible.
2. **Reject ambiguous requests** at the front end (both `CL` and `TE`, or malformed `TE`).
3. **Normalise and re-emit** requests from the front end so the back end never sees ambiguity.
4. **Use the same, up-to-date HTTP parser** on both tiers; patch proxies and servers.
5. Disable connection reuse to the back end only as a last resort (performance cost).

## Practise this (labs, in order)

1. **PortSwigger — all HTTP request smuggling labs**, starting with the detecting/confirming ones (timing-based), then CL.TE/TE.CL, then exploiting, then the HTTP/2 labs: https://portswigger.net/web-security/request-smuggling
2. **PortSwigger Research — request smuggling / HTTP desync** to see how the class keeps evolving: https://portswigger.net/research
3. **HackTricks — request smuggling** for a concise technique index: https://book.hacktricks.wiki/

## Chains

- **Smuggling → bypass front-end auth → reach internal/admin endpoints**.
- **Smuggling → capture another user's request → steal their session → account takeover**.
- **Smuggling → cache poisoning → mass delivery of XSS/redirect** (combine with the web cache poisoning page).
Work these in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **HTTP Request Smuggling** — fewer but high-bounty reports; study the impact and the careful, timing-first methodology: https://hackerone.com/hacktivity
- **PortSwigger research write-ups** describe real-world desync findings responsibly.

## Interview questions

1. What two things must disagree for request smuggling, and about what?
2. Explain CL.TE vs TE.CL in one sentence each.
3. Why does smuggling bypass front-end security controls?
4. Why confirm with timing before anything else, and what is the ethical dimension?
5. How did HTTP/2 downgrading reintroduce this class?

## Revision questions

1. What do the two servers disagree about in request smuggling?
2. Name the three classic variants.
3. Why does connection reuse make it affect other users?
4. What is the safest way to confirm a desync?
5. Name the two strongest defences.
