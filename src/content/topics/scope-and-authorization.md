---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Preparation",
  "title": "Scope and authorization",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 206,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rules-of-engagement",
    "reconnaissance",
    "safe-validation",
    "reporting",
    "exploitation-methodology"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [
    "burp-suite"
  ],
  "labs": [],
  "references": [
    {
      "title": "HackerOne: program policy and scope basics",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger: getting started with bug bounty research",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "PTES Technical Guidelines (pre-engagement)",
      "url": "https://github.com/penetration-testing-execution-standard/ptes",
      "kind": "standard"
    },
    {
      "title": "CISA: Cyber hygiene and authorized testing resources",
      "url": "https://www.cisa.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Before you send a single packet you need two answers: **what am I allowed to touch** and **who said so**. Scope is the list of targets and actions you may test. Authorization is the written permission that makes the testing legal. Skilled testers treat this as part of the craft, not paperwork: staying inside scope is what separates a professional from an attacker.

## Definition

**Scope** defines the in-scope assets (domains, IP ranges, apps, APIs, environments), the allowed techniques, the testing window and the out-of-scope items. **Authorization** is explicit, written permission from someone with the authority to grant it for those assets. On a bug bounty platform the program policy is both. Testing without it can breach computer-misuse laws regardless of intent (for example CFAA-style statutes, or equivalents elsewhere).

## Why it matters

Out-of-scope testing gets reports rejected, accounts banned and, in the worst case, legal action. In a job it ends engagements. Reading scope well also *saves time*: it tells you which assets give the best return and which rules (no DoS, no social engineering, rate limits) shape your method.

## Mental model

Think of scope as a **fence with a signed gate**. Inside the fence you may test, in the way the contract allows. At the fence you stop and ask. Two checks on every target: *is this asset listed?* and *is this action permitted on it?* A wildcard like `*.example.com` covers subdomains but rarely covers third-party services they point to (a SaaS support portal, a CDN, a payment provider). When ownership is unclear, treat it as out of scope until confirmed.

## Core concepts

- **In-scope / out-of-scope assets**: explicit lists; anything unlisted is out unless the policy says otherwise.
- **Rules of engagement (RoE)**: the allowed actions and limits. See [Rules of engagement](../topics/rules-of-engagement/).
- **Safe harbour**: wording in many bounty policies promising not to pursue good-faith researchers who follow the rules. It is a policy, not a law; read its limits.
- **Authorisation letter**: for client work, a signed document naming the tester, targets, dates and contacts. Keep a copy while testing.
- **Third parties**: cloud providers, CDNs and SaaS vendors have their own testing policies; your client cannot authorise testing of someone else's service.

## How it works

1. Read the full policy or statement of work, including the fine print about excluded bug classes.
2. Build a scope sheet: assets, allowed actions, test window, contacts, data-handling rules.
3. Resolve every discovered asset against that sheet *before* testing it. Recon often finds assets that look related but are not listed.
4. Log what you did and when, so you can show you stayed inside the fence.
5. If a finding needs an out-of-scope step to prove (for example reading real customer data), stop at the safest proof and ask.

## Deep dive

**Scope creep during recon.** Subdomain and asset discovery will surface staging hosts, forgotten services and acquisitions. Listing them is fine; testing them is not, until confirmed. Report discovery of an unlisted asset that appears to leak data as a *finding about scope* rather than exploiting it.

**Impact versus authorisation.** A vulnerability that would let you read other users' data proves itself with **your own two test accounts**, not by browsing real accounts. Safe validation is covered in [Safe validation](../topics/safe-validation/).

**Bounty scope traps.** Common exclusions: denial of service, spam/email-bombing, social engineering, physical attacks, automated scanners above a rate, missing security headers without impact, and "self-XSS". Duplicates and "known issues" also matter. Learn the program's language before investing hours.

**Data handling.** If you stumble on personal data, stop, minimise what you keep, do not share it, and report it. Never pivot further "to see how deep it goes".

## Whitebox: source to sink

Scope is enforced in your own tooling too. A recon pipeline that blindly feeds discovered hosts into a scanner is an out-of-scope bug waiting to happen. Here the **source** is discovered hostnames and the **sink** is the active scanner.

```python
# Vulnerable: every discovered host gets scanned
for host in discovered_hosts:
    run_scan(host)

# Safer: an explicit allowlist gate before any active action
IN_SCOPE = {"app.example.com", "api.example.com"}
for host in discovered_hosts:
    if host in IN_SCOPE:
        run_scan(host)
    else:
        log.info("skipped out-of-scope host: %s", host)
```

Make the allowlist the single source of truth and fail closed.

## Practise this (labs, in order)

1. Read three public bounty program policies on HackerOne and write a one-page scope sheet for each (assets, exclusions, rules).
2. Do the PortSwigger Academy labs: they are *designed* to be attacked, so there is no scope question, which is exactly why they are the right place to practise.
3. Build a local target (DVWA, Juice Shop or a VM) and write your own scope and RoE sheet for it before you test.
4. Add an allowlist gate to any recon script you own.

## Chains

Scope discipline does not chain bugs, but it decides which chain you may *prove*. If the full chain needs an out-of-scope hop, document the in-scope links and the credible next step rather than crossing the fence. See the Chaining playbook for how to prove impact inside limits.

## Study real reports

Browse HackerOne Hacktivity and notice: how reporters describe the exact in-scope asset, what they did *not* do (no mass data access), and how triagers respond to out-of-scope or low-impact submissions. Reports that stay tightly inside scope get faster, friendlier triage.

## Defences

For organisations: publish a clear policy, list assets precisely, state exclusions, and provide a safe-harbour statement and a contact. For testers: a signed authorisation, a scope sheet, a log of actions and a rule to stop and ask when in doubt.

## Interview questions

1. What is the difference between scope and rules of engagement?
2. You find an unlisted subdomain that looks vulnerable. What do you do?
3. Why is a wildcard scope not a blank cheque?
4. How do you prove an IDOR without reading real customers' data?
5. A client asks you to test their SaaS vendor. What is the issue?

## Revision questions

- What two things must exist before testing starts?
- Name three common bounty exclusions.
- Why gate automated tools with an allowlist?
