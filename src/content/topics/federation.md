---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "Federation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 429,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sso"
  ],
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

Federation extends SSO's trust relationship across organizational boundaries: instead of one company trusting its own single identity provider, multiple independent organizations agree to trust each other's identity assertions directly.

## Definition

An arrangement where multiple independent organizations or systems agree to trust each other's authentication assertions, letting a user authenticated by their home organization's identity provider access resources belonging to a different, federated organization without a separate account there.

## Why it matters

Federation is what lets a university login work across partner institutions, or a business partner's employees access a shared vendor portal using their own employer's credentials — extending SSO's convenience and risk concentration beyond a single organization's boundary.

## Core concepts

- **Trust relationships cross organizational boundaries**: unlike internal SSO, federation requires two independent organizations to explicitly agree to trust each other's identity assertions.
- **Built on the same underlying protocols**: SAML and OIDC both support federated scenarios, just with the IdP and SP belonging to different organizations rather than the same one.
- **Trust is only as strong as the weakest federated partner**: compromising any one federated organization's IdP can potentially grant access to every other organization that trusts it.
- **Metadata exchange**: federated partners typically exchange signed metadata describing endpoints and public keys, which must itself be kept current and verified as partners change.
- **Deprovisioning across boundaries is a real operational gap**: when a federated partner should no longer have access (a terminated business relationship, a compromised partner), revoking that trust relationship cleanly and promptly is a known operational weak point.

## How it works

1. Two organizations establish a federation agreement and exchange signed metadata describing their identity provider/service provider endpoints.
2. A user from Organization A authenticates at their home IdP.
3. Organization A's IdP issues a signed assertion trusted by Organization B's service provider, per the federation agreement.
4. The user accesses Organization B's resource without ever having a separate account there.

## Worked example

Read how a specific real-world federation (e.g. a research/education federation like eduGAIN, or a B2B SaaS federation model) structures trust between independent organizations, and identify what happens operationally when one partner needs to be removed from the federation.

## Attack scenarios

A vendor portal that federates with dozens of partner organizations, with no process for promptly revoking a federation agreement when a partner relationship ends, can leave users from a long-terminated partner organization still able to authenticate into the vendor's systems using credentials the vendor never directly controlled or audited.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat every federated trust relationship as extending your own organization's attack surface, maintain a clear and tested process for revoking federation agreements, and monitor partner organizations' identity provider security posture, not just your own.

## Revision questions

- Why does federation extend an organization's risk surface beyond its own identity provider?
- What's the operational gap around deprovisioning a federated partner relationship?
- How does federation differ from ordinary single-organization SSO?
