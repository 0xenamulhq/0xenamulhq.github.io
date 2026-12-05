---
title: "TryHackMe: JWT Security"
description: "Seven guided scenarios on JWT verification mistakes — unsigned tokens, a cracked HS256 secret, RS256-to-HS256 confusion, key injection and an audience mix-up — each fixed by the server, not the client."
date: 2026-12-05
categories: [TryHackMe, Web]
tags: [jwt, authentication, access-control, hashcat]
severity: Medium
draft: false
---

<!--
  Based on the author's own notes from the TryHackMe JWT Security room
  (see https://github.com/0xenamulhq/WEB1-Certification-Preparation,
  WEB1-Path/01-Authentication/03.JWT-Security.md). Reframed here as a
  review-and-fix write-up: every example is a verification mistake and
  its fix, not a copy-pasteable attack script. Two of the room's seven
  examples were left as unfilled templates in the source notes; they're
  marked as such below rather than invented.
-->

## Overview

| Field | Detail |
| --- | --- |
| Platform | TryHackMe |
| Room | JWT Security |
| Theme | Seven small labs, each demonstrating one way JSON Web Token verification can be done wrong |
| Tools used | Python + PyJWT (in a virtualenv), Hashcat, Burp Repeater |
| Goal | Understand *why* each verification mistake is exploitable, and what the one-line fix is |

## Background

A JWT is three Base64URL-encoded parts — header, payload, signature — separated by dots. Only the signature is cryptographically protected; the header and payload are plaintext the moment you decode them. Every scenario in this room is really the same root cause wearing a different outfit: the server trusted something about the token that it should have verified or ignored instead.

## The seven scenarios

| # | Scenario | What the server got wrong | Fix |
| --- | --- | --- | --- |
| 1 | Reading a token | Sensitive data placed directly in the payload | Treat the payload as readable; never put secrets in it |
| 2 | `alg: none` | Accepted a token with no signature at all | Reject `none`; pin the algorithm server-side |
| 3 | `None` / `NoNe` casing | Blocklisted the string `none` case-sensitively | Allowlist exact algorithms instead of blocklisting |
| 4 | Weak HS256 secret | Secret was a short, guessable word | Long random secret, or move to asymmetric signing |
| 5 | RS256-to-HS256 confusion | Verifier reused the RSA **public** key as an HMAC **secret** | Fix the algorithm per key; never let the token choose it |
| 6 | Key injection (`jwk`/`jku`/`kid`) | Server trusted a key referenced *inside* the token itself | Ignore key hints in the token; use a server-side key set |
| 7 | Audience (`aud`) mix-up | Two applications shared one issuer and skipped `aud` validation | Validate `aud`, `iss` and `exp` independently in each app |

The source notes left examples 1 and 6 as unfilled templates and the flag for example 5 as a placeholder — noted here rather than reconstructed.

### Scenarios 2–3: no signature at all

Decoding the header and changing the algorithm field to `none`, then dropping the signature portion (keeping the trailing dot), is the first thing to try against any JWT-based auth. If a naive blocklist rejects the literal string `none` but not `None` or `NoNe`, that's a case-sensitivity bug in the blocklist, not a real fix — the correct control is an **allowlist** of exactly the algorithm(s) the server itself signs with.

### Scenario 4: weak HS256 secret

Once a token is confirmed to use `HS256`, its secret can be attacked offline with a wordlist. Hashcat has a dedicated mode for this:

```bash
hashcat -m 16500 jwt-hash.txt rockyou.txt
```

Mode 16500 is "JWT (JSON Web Token)" — it hashes candidate secrets the same way the server does and compares against the token's actual signature. A secret that's a dictionary word falls in seconds; a long, random one doesn't.

### Scenario 5: RS256 → HS256 algorithm confusion

Asymmetric signing (RS256) uses a private key to sign and a **public** key to verify — the public key is, by design, not secret; it's often published at a JWKS endpoint. The bug: if a server's verification code checks the token's `alg` header and blindly uses whatever verification method that header names, an attacker can request a token signed with `HS256`, using the server's own public key *as the HMAC secret*. A verifier that doesn't hardcode "this endpoint only ever accepts RS256, with this exact key" will happily validate the forgery. The source notes did this against a locally modified PyJWT library to study the mechanism, not against the live lab server.

### Scenario 6: key injection

Headers like `jwk` (an embedded public key), `jku` (a URL to fetch one from) or `kid` (an ID selecting one from a local set) exist to support key rotation — but if the server trusts whichever key the *token* points at, an attacker can point it at a key they control and sign anything. The fix is the same principle as scenario 5: the server decides which key and algorithm apply to a token; the token never gets a vote.

### Scenario 7: audience confusion

Two apps sharing one authentication service each need to check that a token's `aud` claim actually names *them*, not just that the signature is valid and the issuer matches. Skipping `aud` means a token issued for app A is accepted by app B — a cross-application privilege or identity confusion.

## Root Cause (Whitebox View)

The one-line description of every scenario above, in code terms:

```python
# Vulnerable: trusts the token's own header to decide how to verify it
algorithm = jwt.get_unverified_header(token)["alg"]
payload = jwt.decode(token, key, algorithms=[algorithm])

# Fixed: the server pins the algorithm and key; the token has no say
payload = jwt.decode(token, SERVER_PUBLIC_KEY, algorithms=["RS256"],
                      audience="app-a", issuer="https://auth.example")
```

Every one of the seven scenarios is a variation on the first line: letting data from inside the token (the algorithm, a key reference, or simply an unvalidated claim) influence how that same token gets verified.

## Remediation

In priority order:

1. Hardcode the expected algorithm and key per endpoint; never read `alg` from the token to decide how to verify it.
2. Reject `alg: none` outright — allowlist algorithms, don't blocklist strings.
3. Use a long, random HS256 secret (or prefer RS256/ES256 with proper key separation).
4. Never let `jwk`/`jku`/`kid` select a key the server doesn't already control.
5. Validate `aud`, `iss` and `exp` on every token, in every service that accepts it.
6. Remember that a valid signature only proves the claims weren't altered *after* signing — authorization is still a separate check the server must perform.

## Takeaways

- A valid JWT is not the same thing as "this user is allowed to do this" — signature verification and authorization are two different checks.
- Most JWT bugs are really "the server let the token describe its own verification rules." Fixing that one pattern closes most of the seven scenarios at once.
- Mode 16500 in Hashcat (`-m 16500`) is the one to remember for offline HS256 secret attacks.
- Credit: based on the author's own TryHackMe room notes in [`0xenamulhq/WEB1-Certification-Preparation`](https://github.com/0xenamulhq/WEB1-Certification-Preparation/blob/main/WEB1-Path/01-Authentication/03.JWT-Security.md).

## See also

The full conceptual deep dive on JWT — mental model, whitebox walkthrough, PortSwigger labs, and real HackerOne reports, including these same seven scenarios in more depth — lives in the private study workspace's JWT page.
