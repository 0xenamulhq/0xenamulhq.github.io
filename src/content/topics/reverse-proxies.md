---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "Reverse proxies",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 72,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "proxies",
    "api-gateway-security",
    "http-request-smuggling",
    "web-cache-poisoning",
    "host-header-attacks",
    "tls"
  ],
  "written": true,
  "commands": [
    "curl",
    "whatweb"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "web-application-penetration-tester",
    "network-security-engineer",
    "application-security-engineer"
  ],
  "references": [
    {
      "title": "MDN: Proxy servers and tunneling",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Proxy_servers_and_tunneling",
      "kind": "official"
    },
    {
      "title": "PortSwigger: HTTP request smuggling",
      "url": "https://portswigger.net/web-security/request-smuggling",
      "kind": "tutorial"
    },
    {
      "title": "RFC 7239: Forwarded HTTP Extension",
      "url": "https://www.rfc-editor.org/rfc/rfc7239",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A forward proxy works for the **visitors**. A reverse proxy works for the **website**. It stands in front of one or many servers and receives every request first: it handles HTTPS, caches pages, balances load, blocks attacks, then passes the request to the real application behind it. When you visit a big site, you are almost always talking to a reverse proxy (NGINX, a load balancer, a CDN), not the app server itself.

## Definition

A reverse proxy is a server that accepts client requests on behalf of one or more backend servers and forwards them, typically providing TLS termination, load balancing, caching, compression, request routing and security filtering (WAF). Examples: NGINX, HAProxy, Apache `mod_proxy`, cloud load balancers and CDNs.

## Why it matters

- A large class of advanced web vulnerabilities comes from the **front end and back end disagreeing** about a request: request smuggling, cache poisoning and deception, host header attacks, path-based access bypasses.
- The real client IP is passed in headers (`X-Forwarded-For`, `Forwarded`), which applications often trust incorrectly.
- Backends exposed directly (bypassing the proxy) lose its protections.

## Core concepts

- **TLS termination**: HTTPS ends at the proxy; backend traffic may be plain HTTP.
- **Load balancing**: round robin, least connections, sticky sessions.
- **Caching**: storing responses keyed by URL and some headers.
- **Routing**: path- or host-based (`/api/` → API servers).
- **Forwarding headers**: `X-Forwarded-For`, `X-Forwarded-Proto`, `X-Forwarded-Host`, `Forwarded`.
- **Parsing differences**: two HTTP parsers (proxy and backend) may interpret the same bytes differently.

## How it works

An NGINX reverse proxy block:

```nginx
server {
    listen 443 ssl;
    server_name app.example.test;
    location /api/ {
        proxy_pass http://10.20.0.10:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;    # overwrite, do not append client value
        proxy_set_header X-Forwarded-Proto https;
    }
    location /admin/ { deny all; }
}
```

Fingerprinting a front end during a test:

```bash
curl -sI https://app.example.test/ | grep -iE "server|via|x-cache|cf-|x-served-by|age"
```

Headers such as `Via`, `X-Cache`, `Age` or vendor-specific ones reveal proxies and caches.

## Worked example: a path bypass caused by parsing differences

The proxy blocks `/admin/`. A tester tries:

```text
/admin/              → 403 from proxy
/ADMIN/              → backend is case-insensitive → 200
/api/..;/admin/      → proxy sees /api/..., backend (some Java servers) normalises ;/ and serves /admin/ → 200
/%2fadmin/           → decoding differences → 200
```

Each `200` is a real access-control bypass: the proxy and the backend did not agree on which path was requested.

## Attack scenarios

- **HTTP request smuggling** from Content-Length / Transfer-Encoding disagreements.
- **Web cache poisoning and deception** through unkeyed headers and path confusion.
- **Host header attacks** when the backend trusts the forwarded host.
- **IP spoofing** via `X-Forwarded-For` appended or passed through from clients.
- **Direct backend access** that skips WAF, authentication or rate limits at the proxy.

## Common mistakes

- Enforcing access control only at the proxy using path rules.
- Appending to `X-Forwarded-For` and then trusting the first (client-controlled) value.
- Backend servers reachable from the internet.
- Caching responses that contain personal data.

## Defences

- Enforce authorization in the application, not only in proxy path rules.
- Normalise paths consistently and reject ambiguous requests (both `Content-Length` and `Transfer-Encoding`).
- Overwrite forwarding headers at the edge and trust them only from known proxies.
- Restrict backend access to the proxy's addresses.
- Configure caches to key on all relevant inputs and never cache private responses.

## Practical exercises

1. Run NGINX as a reverse proxy in front of a small app in your lab and inspect the forwarded headers the app receives.
2. Fingerprint three public websites' front ends using response headers only.
3. Complete one PortSwigger request smuggling lab and one cache poisoning lab, and explain the proxy/backend disagreement in each.

## Revision questions

1. How does a reverse proxy differ from a forward proxy?
2. Why do proxy/backend parsing differences create vulnerabilities?
3. What is wrong with trusting the first value of `X-Forwarded-For`?
4. Why should access control not rely only on proxy path rules?
5. Name three headers that reveal a CDN or cache in front of a site.
