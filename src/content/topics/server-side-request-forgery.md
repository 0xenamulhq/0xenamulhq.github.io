---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Server-Side Request Forgery",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 176,
  "prerequisites": [
    "http-methods"
  ],
  "subtopics": [
    {
      "id": "basic-ssrf",
      "title": "Basic SSRF"
    },
    {
      "id": "blind-ssrf",
      "title": "Blind SSRF"
    },
    {
      "id": "filter-bypass-concepts",
      "title": "Filter bypass concepts"
    },
    {
      "id": "cloud-metadata-exposure",
      "title": "Cloud metadata exposure"
    }
  ],
  "alsoIn": [],
  "related": [
    "http",
    "network-segmentation",
    "cors",
    "file-upload-vulnerabilities",
    "public-and-private-ip",
    "input-validation",
    "api-gateway-security",
    "cloud-logging",
    "dns",
    "reverse-proxies"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl",
    "nmap"
  ],
  "tools": [
    "burp-suite"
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
      "title": "PortSwigger Web Security Academy: Server-side request forgery (SSRF)",
      "url": "https://portswigger.net/web-security/ssrf",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Server Side Request Forgery Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "OWASP Top 10 A10:2021 Server-Side Request Forgery (SSRF)",
      "url": "https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/",
      "kind": "official"
    },
    {
      "title": "CWE-918: Server-Side Request Forgery (SSRF)",
      "url": "https://cwe.mitre.org/data/definitions/918.html",
      "kind": "standard"
    },
    {
      "title": "Hack The Box Academy (web modules)",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "depth": "deep",
  "labs": [
    "portswigger-ssrf-basics"
  ]
}
---
## In plain words

Some features ask the server to go and fetch something from a URL: load an image from a link, check a webhook, import a document, preview a page. Server-side request forgery (SSRF) is when you control that URL and point it somewhere the server was never meant to go, usually at machines only the server can reach. The server becomes your proxy into places you cannot touch directly.

Analogy: you cannot walk into the staff-only back office, but you can hand the receptionist an address and they will fetch whatever is there and read it back to you. If they do not check the address, you just reached the back office through them.

## Definition

SSRF (CWE-918; OWASP A10:2021) is a flaw where an attacker induces a server-side application to make HTTP (or other) requests to a destination of the attacker's choosing. The danger comes from the server's **network position**: it can usually reach internal services, cloud metadata endpoints and other hosts that the attacker's own machine cannot.

## Why it matters

- In cloud environments SSRF has repeatedly been the first step to stealing credentials from the instance metadata service, turning one web bug into full cloud-account compromise.
- It bypasses network controls: the firewall trusts the server, and the server makes the request, so the attacker inherits that trust.
- It teaches you to think about the *network* from the application's point of view, a skill that carries into cloud and internal pentesting.

## Mental model

> **SSRF is about *who makes the request*, not what the request contains. The moment the server fetches a URL you control, you have borrowed the server's network identity and reach.**

So the questions are:

1. **Does the server fetch a URL I influence?** (A full URL, a hostname, a filename that becomes a path, a redirect it follows.)
2. **What can the server reach that I cannot?** Loopback (`127.0.0.1`), the private network, cloud metadata, internal admin panels, other microservices.
3. **Can I see the result?** If the response comes back to me it is *in-band*; if not, I infer it from timing or errors, or make the server contact a host I control (*blind / out-of-band*).

The payloads on cheat sheets are all ways of writing an internal destination that a weak filter fails to recognise. The concept is always "make the trusted server ask on my behalf".

## Core concepts

- **Request-making feature**: webhooks, URL previews, PDF/image generators, file importers, XML parsers, "fetch from URL" fields.
- **Internal targets**: `127.0.0.1` / `localhost`, RFC 1918 ranges (`10.`, `172.16-31.`, `192.168.`), link-local `169.254.0.0/16`, and the cloud metadata address commonly at `169.254.169.254`.
- **In-band vs blind**: whether the fetched content is reflected back to you.
- **Filter bypasses (conceptual)**: alternate IP notations, DNS names that resolve to internal IPs, redirects, and URL parsing differences. You learn these to *defend*, because weak filters fall to all of them.
- **Protocol smuggling**: some fetchers accept non-HTTP schemes (`file://`, `gopher://`), widening impact; disabling unused schemes is a defence.

## How it works

A stock-check feature fetches a URL the client supplies:

```http
POST /product/stock HTTP/1.1
Content-Type: application/x-www-form-urlencoded

stockApi=http://stock.internal:8080/check?id=42
```

The server makes that request from inside the network and returns the result. If you change the value to point at an internal-only address, the server fetches *that* instead and may return its content to you. Nothing about the payload is exotic; the power is that the request originates from a host the firewall trusts. In a lab you confirm SSRF by pointing the field at a destination only the server could reach and seeing a response (or a tell-tale timing/error difference) that your own machine could never get.

## Deep dive

### The real asset is the server's network position
Beginners focus on clever URL strings. Experts focus on the *map*: what sits in the server's network that is firewalled from outside. SSRF is valuable precisely because internal services are often built assuming "only trusted systems can reach us", so they skip authentication. The web server is one of those trusted systems. SSRF converts a public bug into internal network access.

### Cloud metadata is the classic escalation
Most cloud platforms expose an instance-metadata service on a link-local address that returns configuration and, in older or misconfigured setups, temporary credentials for the instance's role. An SSRF that can reach it can read those credentials and then act as the instance in the cloud API. This single chain is why SSRF jumped onto the OWASP Top 10, and why hardened metadata services (session-token-required versions) exist as a defence.

### Blind SSRF still has value
Even when no content comes back, a server that will make a request to any address you give it is useful: it maps internal hosts by timing, triggers actions on internal services, and confirms reachability via an out-of-band callback to a host you control. So "I can't see the response" does not mean "not exploitable"; it changes the technique, like blind SQL injection.

### Why allowlists beat blocklists here, emphatically
Blocking "internal-looking" strings is a losing game: an address can be written in many notations, a hostname you control can resolve to an internal IP (and can even change between the check and the fetch), and redirects move the destination after validation. The robust defence is an **allowlist of permitted destinations**, resolving the name and validating the final IP, plus blocking redirects and unused schemes. Understanding why each bypass works is how you justify the allowlist.

## Worked example

On PortSwigger's "Basic SSRF against the local server" lab, practise the reasoning:

1. Find the feature that fetches a URL and observe the normal request and response.
2. Point it at the server's own loopback interface and an internal path the lab hints at; compare the response with the normal one.
3. Write down *why* this worked: the request came from the server, so loopback meant "the server itself", which your browser could never address.
4. Then try the "against another back-end system" lab and notice you are now reasoning about an internal network map, not just a single host. That shift is the skill.

## Attack scenarios

- Reaching internal admin panels or microservices that have no authentication because they assumed network isolation.
- Reading cloud instance metadata and stealing instance-role credentials (the classic cloud escalation).
- Port-scanning and mapping the internal network via timing/responses.
- Using the server to attack third parties or to reach services via non-HTTP schemes.

## Whitebox: source to sink

Vulnerable (fetches a user-supplied URL with no destination check):

```python
# SOURCE: request URL param   SINK: server-side HTTP request
url = request.args["url"]
resp = requests.get(url)          # the server will fetch anything, anywhere
return resp.text
```

Safer (allowlist, then validate the resolved IP, and do not follow redirects):

```python
from urllib.parse import urlparse
import ipaddress, socket

ALLOWED_HOSTS = {"images.cdn.example.com"}

host = urlparse(url).hostname
if host not in ALLOWED_HOSTS:
    abort(400)
ip = ipaddress.ip_address(socket.gethostbyname(host))
if ip.is_private or ip.is_loopback or ip.is_link_local:
    abort(400)
resp = requests.get(url, allow_redirects=False, timeout=5)
```

In review, find any place the server makes an outbound request with a destination influenced by user input, and check whether the destination is constrained to an allowlist and validated after DNS resolution.

## Detection and evidence

- Outbound connection logs from app servers to unexpected internal addresses are the key signal.
- Metadata-service access from an application server is a strong indicator and should alert.
- For a report, demonstrate reach with a benign internal target or an out-of-band callback you control; never pull real secrets from a system that is not yours.

## Common mistakes

- **Testers**: giving up on blind cases; only trying `127.0.0.1` and missing the metadata address and internal hostnames.
- **Developers**: blocklisting internal strings; validating the hostname but following redirects; validating before DNS resolution (so a name can resolve to an internal IP at fetch time); leaving non-HTTP schemes enabled.

## Defences

1. **Allowlist destinations** (hosts/IP ranges) and reject everything else.
2. **Resolve then validate** the final IP, blocking private, loopback and link-local ranges, and disable redirect-following.
3. **Harden the metadata service** (require session tokens, e.g. IMDSv2-style) and apply least privilege to instance roles.
4. **Network segmentation and egress filtering** so a compromised app cannot reach sensitive internal services.
5. **Disable unused URL schemes** in fetching libraries.

## How an expert learns and practises this

1. **Understand** the "borrow the server's network position" model well enough to teach it.
2. **Map thinking**: for any fetch feature, sketch what the server can reach that you cannot.
3. **Reproduce by hand** the PortSwigger SSRF labs, including the blind ones with an out-of-band server.
4. **Build and break your own**: a small "fetch this URL" endpoint, exploited against a local service, then fixed with the allowlist above.
5. **Learn the cloud angle** in a free cloud lab: see why the metadata chain matters and how IMDSv2-style defences stop it.
6. **Read code** for outbound-request sinks and trace whether destinations are constrained.
7. **Explain** it as a five-part note.

## Where to learn

Free first, beginner to advanced:

- **PortSwigger Web Security Academy: SSRF** — the best free labs, including blind SSRF. Start here.
- **OWASP SSRF Prevention Cheat Sheet** — the defender's canonical reference.
- **OWASP A10:2021 SSRF** — category description and context.
- **CWE-918** — precise definition.
- **Hack The Box Academy / TryHackMe** web and cloud modules for guided practice, including metadata-service scenarios.

## Real-world cases

SSRF reaching a cloud metadata service was central to at least one very large, widely reported financial-sector breach, where it led to theft of instance credentials and then access to stored data. The recurring lesson across incident reports is the chain: public web feature → SSRF → metadata credentials → cloud API. Study the responsible post-incident analyses to see how the pieces connect and how IMDSv2-style hardening breaks the chain.

## Practical exercises

1. In your lab, run a second internal service and prove your "fetch URL" endpoint can reach it when your browser cannot.
2. Solve the PortSwigger basic and blind SSRF labs, writing why each worked.
3. Add the allowlist-and-resolve defence to your endpoint and confirm the internal fetch now fails.

## Interview questions

1. Why is SSRF dangerous even when the response is not returned to the attacker?
2. What makes cloud metadata services such a common SSRF target, and how does IMDSv2-style hardening help?
3. Why are blocklists a weak SSRF defence? Name three bypasses and the single strong defence.
4. Where in an application would you look for SSRF?
5. Why must destination validation happen after DNS resolution?

## Practise this (labs, in order)

1. **PortSwigger — all SSRF labs**: basic, against another back-end, then the blind labs with an out-of-band server. https://portswigger.net/web-security/ssrf
2. A **free cloud metadata lab** (HTB Academy / TryHackMe) to see the credential-theft chain end to end.
3. **HackTricks — SSRF** for bypasses and internal-recon tricks: https://book.hacktricks.wiki/

## Chains

- **SSRF → cloud metadata → instance credentials → cloud API** (the classic escalation).
- **SSRF → reach internal admin panel with no auth → further compromise**.
- **SSRF → internal service → secondary exploit** (e.g. an unauthenticated internal API).
Drill in the [Chaining playbook](../chaining/).

## Study real reports

- **HackerOne Hacktivity**, weakness **SSRF**: https://hackerone.com/hacktivity
- Note how researchers escalated from "server fetches a URL" to internal access or credentials.

## Revision questions

1. In SSRF, what does the attacker borrow from the server?
2. Name three internal targets worth reaching via SSRF.
3. What is the difference between in-band and blind SSRF?
4. Why do redirects defeat a hostname check?
5. What is the strongest destination-validation approach?
