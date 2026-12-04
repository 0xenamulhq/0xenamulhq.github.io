---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "JWT vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 171,
  "prerequisites": [
    "jwt"
  ],
  "subtopics": [
    {
      "id": "signature-validation-flaws",
      "title": "Signature validation flaws"
    },
    {
      "id": "algorithm-confusion",
      "title": "Algorithm confusion"
    },
    {
      "id": "key-handling",
      "title": "Key handling"
    }
  ],
  "alsoIn": [],
  "related": [
    "jwt",
    "authentication",
    "access-tokens",
    "digital-signatures",
    "oauth-2-0",
    "sessions"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist",
    "api-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: JWT attacks",
      "url": "https://portswigger.net/web-security/jwt",
      "kind": "tutorial"
    },
    {
      "title": "CWE-347: Improper Verification of Cryptographic Signature",
      "url": "https://cwe.mitre.org/data/definitions/347.html",
      "kind": "standard"
    }
  ],
  "depth": "standard"
}
---
## In plain words

This topic — the specific bugs in JSON Web Tokens — is covered in full on the **[JWT](../topics/jwt/)** deep-dive page. This page is a short pointer so you land in the right place; study the JWT page for the mental model, the attacks, the whitebox view, the labs and the chains.

## Definition

JWT vulnerabilities are weaknesses in how applications verify and trust JSON Web Tokens: missing/weak signature verification, `alg: none`, weak `HS256` secrets, algorithm confusion (RS256→HS256), key injection via header fields, and unchecked claims. See the **[JWT](../topics/jwt/)** page (CWE-347).

## Why it matters

Broken JWT verification usually means privilege escalation or full account takeover, and it is easy to test — a high-value bug-bounty and BSCP target. Full treatment is on the JWT page.

## Core concepts

The quick checklist (expanded on the JWT page): does the server verify the signature at all; is the algorithm pinned server-side; can the algorithm/key be influenced via the token (`alg: none`, `jwk`/`kid`/`jku`); is the `HS256` secret strong; are `exp`/`aud`/`iss` checked.

## How it works

A JWT's claims are plaintext; only the signature proves them. Each vulnerability is a way the server's verification is missing, weak, or trickable. The **[JWT](../topics/jwt/)** page walks each one with the PortSwigger labs.

## Attack scenarios

Token forgery (edit a claim and be trusted), `alg: none` acceptance, cracked-secret forgery, algorithm confusion, and key injection — all detailed, with labs, on the JWT page.

## Defences

Always verify the signature with a server-pinned algorithm and key; reject `alg: none`; strong secrets or asymmetric signing; validate `exp`/`aud`/`iss`. Full defence list on the **[JWT](../topics/jwt/)** page.

## Revision questions

1. Where does a JWT's security actually live?
2. What is the first, simplest JWT test to try?
3. Which page here covers this topic in depth?
