---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "Detection engineering",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 310,
  "prerequisites": [
    "mitre-attandck",
    "siem"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mitre-attandck",
    "siem"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK: Enterprise matrix",
      "url": "https://attack.mitre.org/matrices/enterprise/",
      "kind": "standard"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Detection engineering is writing the alert before the attack, not reacting to the attack after it already fired — treating 'what would this technique look like in our logs' as an engineering problem with a testable answer.

## Definition

The discipline of designing, building, testing and tuning detection rules (SIEM correlation rules, EDR detections) against specific adversary techniques, rather than relying on vendor-default or ad hoc alerting.

## Why it matters

A SOC that only runs vendor-default detections is blind to anything the vendor didn't anticipate for this specific environment; detection engineering is what closes that gap, mapped explicitly to the techniques an organisation actually cares about (via MITRE ATT&CK).

## Mental model

A good detection is a hypothesis with a test attached: "if an attacker did X, our logs would show Y" — and if you can't say what Y is precisely enough to write a query for it, you don't actually have a detection yet, just an intention.

## Deep dive

The ATT&CK-mapping habit matters because it turns "do we have good detection coverage?" from a vague confidence question into a literal checklist: for each technique in scope, is there a tested, tuned, currently-deployed rule, yes or no? This is also what makes detection engineering different from alert-writing — an alert someone wrote once and never revisited degrades silently as the environment changes (a new admin tool starts triggering it, an attacker technique evolves past what the rule checks for), while an engineered detection has an owner, a test suite, and a review cadence, the same way a piece of production code would.

## Core concepts

- **Detection-as-code**: rules version-controlled, tested, and peer-reviewed like application code, not edited ad hoc in a SIEM UI.
- **ATT&CK mapping**: every detection tied to a specific technique ID, so coverage gaps are visible and measurable.
- **Testing against known-good and known-bad data**: validating a new rule actually fires on the attack and doesn't fire constantly on normal traffic.
- **Tuning for false-positive rate**: a detection that's technically correct but fires 500 times a day on benign activity gets ignored, which is as bad as no detection.
- **Detection lifecycle**: build, deploy, tune, and eventually retire a rule as the environment or threat changes.

## How it works

1. Pick a specific adversary technique to detect (from ATT&CK).
2. Identify what log/telemetry source would actually show that technique happening.
3. Write a draft detection rule.
4. Test it against both an attack simulation and normal baseline traffic.
5. Tune for false-positive rate, deploy, and track its performance over time.

## Worked example

Pick one specific ATT&CK technique (e.g. T1110 Brute Force), write in plain language exactly what log fields and threshold you'd use to detect it in a generic authentication log, before worrying about actual SIEM query syntax.

## Attack scenarios

A detection rule deployed without testing against a known-good baseline often fires constantly on a legitimate but unusual-looking admin workflow, and gets disabled by a frustrated analyst within a week — silently reopening the exact gap it was built to close.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat detections as code (version-controlled, tested, reviewed), map every rule to an ATT&CK technique for coverage visibility, and track and tune false-positive rate as a first-class metric.

## Whitebox: source to sink

```text
Conceptual detection-rule outline mapped to an ATT&CK technique:

Technique:     T1110 Brute Force
Data source:   Authentication logs (source IP, username, result, timestamp)
Logic:         >= 10 failed logins for the same username within 5 minutes,
               from fewer than 3 distinct source IPs
Test data:     known-bad (simulated brute force) + known-good (normal retry
               pattern after a typo) run against the same rule
Tuning:        threshold adjusted until false-positive rate on 30 days of
               production-like baseline traffic is acceptably low
```

## Practise this (labs, in order)

1. Pick one ATT&CK technique relevant to a domain you've studied and write out, in plain language, the log fields and threshold you'd use to detect it.
2. **MITRE ATT&CK**: browse the technique list to pick a concrete, well-documented target: https://attack.mitre.org/

## Chains

A detection engineered and tested against only the 'obvious' version of a technique (e.g. a brute force from one IP) can miss a distributed variant (the same attack spread across many source IPs to stay under a naive per-IP threshold) — testing against evasive variants, not just the textbook case, is where mature detection engineering spends most of its effort.

## Study real reports

**HackerOne Hacktivity**, search **"detection bypass"**: https://hackerone.com/hacktivity — some reports describe exactly how a known detection rule was evaded.

## Interview questions

1. Why map every detection to a specific ATT&CK technique?
2. What does it mean to test a detection against both known-good and known-bad data?
3. Why would a detection with a high false-positive rate end up providing worse real-world coverage than no detection at all?

## Revision questions

- Why map detections to specific ATT&CK techniques instead of writing generic rules?
- What happens to a detection with a high false-positive rate in practice, even if it's technically correct?
- Why test a new detection rule against known-good traffic, not just the attack it targets?
