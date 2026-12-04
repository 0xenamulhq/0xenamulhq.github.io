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
    "file-upload-vulnerabilities"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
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
      "title": "PortSwigger: SSRF",
      "url": "https://portswigger.net/web-security/ssrf",
      "kind": "tutorial"
    },
    {
      "title": "OWASP SSRF Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-918: Server-Side Request Forgery",
      "url": "https://cwe.mitre.org/data/definitions/918.html",
      "kind": "standard"
    }
  ]
}
---
## Definition

Server-side request forgery (SSRF) is when an attacker makes a server send requests to a destination the attacker chooses, usually places the attacker cannot reach directly, such as internal services.

## Why it matters

The server sits inside the network, often with access to administration pages and cloud metadata services. SSRF turns a harmless-looking "fetch this URL" feature into a way to reach internal systems.

## Core concepts

- **Trusted position**: internal services often trust requests that come from the server itself or the internal network.
- **Features that fetch URLs**: webhooks, importers, previews, PDF or image fetchers, URL validators.
- **Blind SSRF**: the response is not returned, but the request still happens and effects or timing can be observed.
- **Filters and their bypasses**: allow and deny lists on host names, redirects, alternative IP notations and DNS tricks.
- **Cloud metadata endpoints** return credentials to workloads and are a key target.

## How it works

A stock-check feature takes a URL parameter and fetches it:

```http
POST /product/stock HTTP/1.1
Host: lab.example.test
Content-Type: application/x-www-form-urlencoded

stockApi=http://stock.internal.example/check?id=3
```

```python
# Whitebox view: source (user-supplied URL) reaches a sink (server-side HTTP request)
def stock(request):
    url = request.form["stockApi"]
    return requests.get(url, timeout=5).text
```

If the parameter is not restricted, changing it to an internal address makes the server fetch that address and return the answer to the tester. In authorised labs this is used to reach an internal admin interface.

## Attack scenarios

- **SSRF to an internal admin panel** that trusts requests from localhost.
- **Cloud credential exposure** by calling the instance metadata service.
- **Internal port scanning** by observing response differences.
- **Chain**: SSRF reaches an internal service with a second flaw, such as an unauthenticated admin action.

## Defences

- Prefer allow-lists of exact destinations and schemes; do not fetch arbitrary user URLs.
- Resolve the host name, check the resulting IP against a deny-list of internal ranges, and connect to that exact IP to avoid DNS rebinding.
- Do not follow redirects blindly, and limit response size and time.
- Use metadata service protections such as IMDSv2 and restrict instance roles.
- Segment networks so web servers cannot reach internal administration services.

## Practical exercises

1. Complete the PortSwigger SSRF labs, including the blind SSRF lab.
2. Write the allow-list check for a "fetch an image from a URL" feature and list three ways a naive filter could be bypassed.

## Revision questions

1. Why is a request from the server treated differently by internal services?
2. What makes blind SSRF harder to confirm, and how do you confirm it?
3. Why is checking the host name string not enough?
