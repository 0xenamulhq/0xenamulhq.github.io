---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "SAML",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 425,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

SAML is the older, XML-based sibling of OpenID Connect — dominant in enterprise single sign-on for over a decade, and the source of a specific, well-documented class of signature-wrapping vulnerabilities that JSON-based protocols don't share.

## Definition

Security Assertion Markup Language: an XML-based standard for exchanging authentication and authorization assertions between an identity provider and a service provider, widely used for enterprise SSO.

## Why it matters

Despite OpenID Connect's growth, SAML remains deeply entrenched in enterprise environments (especially for integrating with legacy and on-premises systems), and its XML-signature-based trust model has produced a recurring, well-studied vulnerability class (XML Signature Wrapping) worth recognising on sight.

## Core concepts

- **XML-based assertions**: unlike OIDC's JSON/JWT, SAML assertions are XML documents, digitally signed by the IdP.
- **XML Signature Wrapping (XSW)**: a class of attacks where an attacker restructures a validly-signed XML document (moving the signed content, inserting new unsigned content) to trick a parser into processing attacker-controlled data while the signature still validates — a vulnerability class essentially unique to XML-based protocols.
- **SP-initiated vs IdP-initiated flows**: SAML supports starting the login either from the service provider or directly from the identity provider, each with slightly different security considerations.
- **Heavier and more complex than OIDC**: SAML's XML tooling and specification are considerably more complex than OIDC's JSON-based approach, which is part of why many new deployments prefer OIDC where legacy integration isn't a constraint.
- **Still the integration standard for many enterprise/legacy systems**: a huge share of enterprise SaaS and on-prem identity integrations still rely on SAML specifically because that's what the systems on both ends already support.

## How it works

1. A user attempts to access a service provider (or starts directly at the identity provider).
2. The user authenticates at the identity provider.
3. The IdP generates a signed XML SAML assertion containing the user's identity and attributes.
4. The service provider validates the assertion's signature and, if valid, grants access based on its contents.

## Worked example

Read a plain-language explanation of XML Signature Wrapping and explain, in your own words, how an attacker can modify an XML document's structure while a digital signature covering only part of it still validates.

## Attack scenarios

A SAML service provider whose XML parser processes the first assertion element it encounters, rather than specifically the one covered by the validated signature, is exactly the condition an XML Signature Wrapping attack exploits to smuggle attacker-controlled identity claims past signature validation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a well-vetted, actively maintained SAML library rather than hand-rolled XML parsing/validation, keep that library patched against known XSW variants, and prefer OpenID Connect for new integrations where legacy constraints don't require SAML specifically.

## Revision questions

- Why is XML Signature Wrapping a vulnerability class essentially unique to XML-based protocols like SAML?
- What's the practical difference between SP-initiated and IdP-initiated SAML flows?
- Why do many enterprise environments still rely on SAML despite OIDC's growth?
