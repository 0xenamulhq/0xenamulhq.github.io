---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "Proxies",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 71,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reverse-proxies",
    "firewalls",
    "http",
    "https",
    "tls"
  ],
  "written": true,
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "network-security-engineer",
    "web-application-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "MDN: Proxy servers and tunneling",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Proxy_servers_and_tunneling",
      "kind": "official"
    },
    {
      "title": "RFC 9110: HTTP Semantics (CONNECT method)",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK T1090: Proxy",
      "url": "https://attack.mitre.org/techniques/T1090/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A (forward) proxy is a **middleman that makes requests for you**. Instead of your laptop talking to a website directly, it asks the proxy, and the proxy fetches the page. Companies use proxies to filter and log web traffic. Burp Suite is also a proxy: it sits between your browser and the target so you can read and change every request.

## Definition

A forward proxy is a server that acts on behalf of clients, forwarding their requests to destination servers. Clients are configured to use it (explicitly or via auto-configuration), or traffic is redirected to it transparently. For HTTPS, clients typically use the HTTP `CONNECT` method to open a tunnel; inspecting proxies decrypt and re-encrypt TLS using a trusted internal certificate.

## Why it matters

- Corporate egress control: web filtering, malware scanning, logging and data-loss prevention.
- Web testing: intercepting proxies (Burp, ZAP) are the core tester tool.
- Attackers use proxies and chains of them to hide origin (ATT&CK T1090), and pivot through compromised hosts with SOCKS proxies.

## Core concepts

- **Explicit proxy**: client configured with proxy address and port (often 3128 or 8080).
- **Transparent proxy**: network redirects traffic without client configuration.
- **HTTP vs SOCKS**: HTTP proxies understand HTTP; SOCKS proxies relay arbitrary TCP (and SOCKS5 UDP).
- **CONNECT tunnel**: `CONNECT example.com:443` creates a raw tunnel for TLS.
- **TLS inspection**: the proxy presents its own certificate; clients must trust the proxy's CA.
- **Headers**: `Via`, `X-Forwarded-For`, `Proxy-Authorization`.

## How it works

```bash
curl -x http://127.0.0.1:8080 -k https://example.test/     # send through Burp's proxy
export https_proxy=http://proxy.corp.example.test:3128      # many tools honour this variable
curl -v https://example.com 2>&1 | grep -i "connect\|proxy"
```

What happens for HTTPS through an explicit proxy:

```http
CONNECT example.com:443 HTTP/1.1
Host: example.com:443

HTTP/1.1 200 Connection established
```

Then the browser performs TLS inside the tunnel. Burp, configured with its CA certificate trusted in your test browser, terminates that TLS so you can see the plaintext requests.

## Worked example: setting up Burp as an intercepting proxy

1. Start Burp; the proxy listens on `127.0.0.1:8080`.
2. Configure your test browser (or Burp's built-in browser) to use it.
3. Install Burp's CA certificate in that browser only, so HTTPS sites load without warnings.
4. Browse the lab target; requests appear in Proxy → HTTP history.
5. Never install the testing CA in your everyday browser profile, because anyone with that CA's key could intercept your traffic.

## Attack scenarios

- **Open proxies** abused by attackers to hide their origin.
- **SOCKS pivoting** through a compromised host to reach internal networks.
- **WPAD/PAC abuse**: attackers on a LAN supply a malicious proxy configuration to intercept browsers.
- **Proxy bypass**: malware using direct connections or DNS tunnelling when egress is not enforced.
- **Trusting `X-Forwarded-For`** from clients when only the proxy should set it.

## Common mistakes

- Proxy configured but direct outbound access still allowed, so malware simply ignores it.
- TLS inspection CA keys poorly protected.
- Leaving an intercepting proxy's CA installed on a personal device.

## Defences

- Force egress through the proxy and block direct outbound web traffic from clients and servers.
- Authenticate proxy users and log requests to the SIEM.
- Disable WPAD where unused or configure it securely.
- Protect TLS-inspection keys and exclude sensitive categories (banking, health) per policy.
- Monitor for SOCKS and tunnelling patterns.

## Practical exercises

1. Configure Burp as a proxy for a test browser and intercept a request to a lab site.
2. Use `curl -x` to send a request through Burp and find it in the history.
3. Read your organisation's or university's proxy settings (if any) and identify explicit vs transparent mode.

## Revision questions

1. What is the difference between a forward proxy and a reverse proxy?
2. What does the `CONNECT` method do?
3. How can a proxy inspect HTTPS traffic, and what must the client trust?
4. How do attackers use SOCKS proxies after compromising a host?
5. Why must direct outbound traffic be blocked for a proxy to be effective?
