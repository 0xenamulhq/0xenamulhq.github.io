---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "Passwordless authentication",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 418,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "passkeys"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "FIDO Alliance: Passkeys",
      "url": "https://fidoalliance.org/passkeys/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Passwordless authentication doesn't make a weaker factor stronger — it removes the weak factor (a password a human has to create, remember, and reuse) entirely, replacing it with something that was never guessable or phishable in the first place.

## Definition

Authentication methods (passkeys/WebAuthn, magic links, hardware security keys, biometric-backed device credentials) that verify identity without the user ever entering a shared-secret password.

## Why it matters

Passwords are reused, phished, credential-stuffed, and breached at a scale no amount of password-policy tuning has ever fixed; passwordless methods are gaining adoption specifically because they eliminate the entire attack-surface category of 'the shared secret leaked somewhere.'

## Mental model

Passwordless authentication doesn't strengthen the weak link in password-based login — it removes the link entirely, by never creating a shared secret for an attacker to phish, guess, or stuff in the first place.

## Deep dive

The security argument for WebAuthn-based passwordless methods (passkeys) is structural, not just "stronger": the private key never leaves the user's device, the cryptographic challenge-response is bound to the specific origin that issued it, and there is no secret value anywhere for a phishing site to trick a user into typing. This is why passkeys are described as phishing-resistant rather than merely phishing-*deterrent* — a convincing fake login page simply cannot complete a valid WebAuthn ceremony for the real origin, no matter how good the visual copy is, because the browser itself refuses to hand over a signed assertion to the wrong origin.

## Core concepts

- **No shared secret to steal**: public-key-based methods (passkeys/WebAuthn) never transmit or store anything an attacker could phish or credential-stuff.
- **Phishing resistance**: WebAuthn-based passwordless credentials are cryptographically bound to the specific origin they were registered for, so a convincing phishing site simply can't complete the authentication ceremony.
- **Magic links are a weaker form**: email-based magic links remove the password but still depend entirely on email-account security, which can itself be compromised.
- **Device/biometric binding**: many passwordless methods tie the credential to a specific device, with a local biometric unlocking it rather than transmitting the biometric data anywhere.
- **Recovery remains the hard problem**: losing the device or credential and needing an account-recovery path is where passwordless systems most often reintroduce a weaker fallback factor.

## How it works

1. A user registers a passwordless credential (e.g. a passkey) with a service, generating a key pair bound to that device and origin.
2. On login, the service challenges the device to prove possession of the private key.
3. The device, after a local unlock (biometric/PIN), signs the challenge.
4. The service verifies the signature against the registered public key and grants access — no password ever transmitted or stored.

## Worked example

Register a passkey with a service that supports WebAuthn and observe that the registration and login flow never once asks for or transmits a traditional password.

## Attack scenarios

A service that implements passkeys for login but still offers an unchanged 'forgot your password, reset via email' recovery flow has quietly reintroduced the exact phishable, reusable-secret weakness passwordless authentication was meant to eliminate, just through the back door.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Adopt WebAuthn/passkey-based passwordless authentication where possible, treat account-recovery flows as carefully as the primary login (since they're the likeliest reintroduced weak point), and avoid magic-link-only designs for high-value accounts given their dependency on email security.

## Whitebox: source to sink

```text
Conceptual WebAuthn registration/login flow (illustrative, not working code):

Registration:
  device generates a key pair, scoped to this exact origin
  public key sent to and stored by the server; private key never leaves the device

Login:
  server sends a random challenge
  device signs the challenge, but ONLY if the requesting origin matches
  the one the key pair was registered for
  server verifies the signature against the stored public key

A phishing site at a look-alike domain can show the user anything it
wants, but it cannot obtain a valid signed assertion for the REAL
origin, because the browser enforces the origin check before the
device ever signs anything.
```

## Practise this (labs, in order)

1. Register a passkey with any WebAuthn-supporting service and walk through the registration and login flow, noting that no password field ever appears.
2. Read the FIDO Alliance's plain-language explanation of why passkeys resist phishing: https://fidoalliance.org/passkeys/

## Chains

An attacker who stands up a pixel-perfect phishing clone of a login page still cannot obtain a usable credential from a victim who's using a passkey, because the browser's origin-binding check fails silently before any signature is ever produced — the phishing page simply doesn't work, regardless of how convincing it looks.

## Study real reports

**FIDO Alliance**: public case studies and adoption reports on passkey rollouts: https://fidoalliance.org/passkeys/

## Interview questions

1. Why can't a convincing phishing site complete a WebAuthn login ceremony for the real origin?
2. Why is account recovery often the weakest link in an otherwise passwordless system?
3. What's the practical security difference between a magic link and a passkey?

## Revision questions

- Why are WebAuthn-based passwordless credentials considered phishing-resistant specifically?
- Why is a magic link a weaker form of passwordless authentication than a passkey?
- Why does account recovery deserve as much security attention as the primary passwordless login flow?
