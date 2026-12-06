---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Detection (incident response)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 319,
  "prerequisites": [
    "preparation-incident-response"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "preparation-incident-response"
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

In the standard incident-response lifecycle (Preparation, Detection, Containment, Eradication, Recovery, Lessons Learned), Detection is the phase everything downstream depends on: you cannot contain, eradicate, or recover from an incident you haven't yet recognised as one.

## Definition

The incident-response-specific phase of confirming that a security event is a genuine incident requiring the IR process, distinct from day-to-day SOC threat detection — it's the formal trigger that moves an organisation from 'monitoring' to 'responding.'

## Why it matters

Getting this phase wrong in either direction is costly: declaring an incident too late means the attacker had more time inside the environment; declaring one unnecessarily (or too often, on weak evidence) burns the IR team's time and credibility for the next real one.

## Mental model

This phase is the moment someone presses the fire alarm, not the moment the fire department investigates the cause — its only job is to correctly decide "yes, this is real, pull the alarm now" with the imperfect information available at that exact moment.

## Deep dive

The evidence-preservation point deserves emphasis because it's the most commonly under-resourced part of this phase: by the time an incident is "fully confirmed" to everyone's satisfaction, volatile evidence (memory contents, active network connections, a session an attacker is still using) may already be gone. Mature IR programs treat the moment of reasonable suspicion, not the moment of full confirmation, as the trigger to start preserving evidence — accepting the cost of occasionally preserving evidence for something that turns out to be benign, because the alternative (losing evidence for something that turns out to be real) is categorically worse.

## Core concepts

- **Detection sources feeding IR**: SIEM alerts, EDR detections, user reports, threat-intel matches, and external notification (a partner, a researcher, or even an attacker's own ransom note) all feed into this phase.
- **Confirmation vs suspicion**: this phase is specifically about confirming enough to justify formally opening an incident, not full root-cause analysis (that comes later, in eradication).
- **Severity/scope classification**: an early, necessarily imperfect judgement of how bad and how wide this might be, used to decide response tier and resourcing.
- **Evidence preservation starting now**: whatever is captured (or not captured) at detection time shapes what's available for the later investigation.
- **The decision to formally declare**: who has authority to say 'this is now an incident' and trigger the IR process.

## How it works

1. A potential incident is flagged (by SIEM, EDR, a user report, or an external party).
2. The IR team (or on-call analyst) confirms whether this meets the bar for a formal incident.
3. Initial severity/scope is classified to determine response tier.
4. Evidence preservation begins immediately, even before full investigation starts.
5. The incident is formally declared and the next IR phase (containment) begins.

## Worked example

Write out, for a hypothetical phishing report from an employee, the specific checks you'd run to move from 'a user reported something suspicious' to 'this meets our bar to formally declare an incident.'

## Attack scenarios

A SOC that waits for 100% certainty before declaring an incident loses the exact early window where containment is cheapest; a SOC that declares on every ambiguous signal burns out its IR team's capacity for the incident that actually matters.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Define a clear, written bar for what counts as a confirmed incident, preserve evidence from the moment of suspicion rather than waiting for confirmation, and give on-call staff clear authority to declare without waiting for a committee.

## Whitebox: source to sink

```text
Conceptual decision point at the Detection phase of IR:

Signal received:      user reports a suspicious email + unusual account activity
Quick checks run:      - sender domain against known-bad / recently registered
                        - any unusual logins on the account in the last 24h
                        - any outbound traffic anomalies from the user's host
Decision:              enough matches -> formally declare incident, begin
                        evidence preservation (memory/log snapshot) now,
                        move to Containment
                        too few matches -> log as monitored, not yet declared
```

## Practise this (labs, in order)

1. Write out your own quick-check list for moving from 'suspicious report' to 'formally declared incident' for a phishing scenario.
2. **TryHackMe**: incident-response rooms covering the full lifecycle: https://tryhackme.com/

## Study real reports

**HackerOne Hacktivity**, search **"incident response"**: https://hackerone.com/hacktivity

## Chains

A detection phase that misses the early, subtle signal (a single failed login that was actually a credential-stuffing probe) pushes the entire incident downstream to a later, far more expensive phase — by the time ransomware deployment triggers an unmistakable alert, the attacker has had the entire dwell time in between to move laterally and exfiltrate data.

## Interview questions

1. Why is this phase about confirmation, not full root-cause analysis?
2. What's the cost of declaring an incident too late versus too often?
3. Why start evidence preservation before an incident is fully confirmed?

## Revision questions

- Why is 'detection' in the IR lifecycle distinct from day-to-day SOC threat detection?
- What's the cost of declaring an incident too late, versus too often?
- Why start evidence preservation at detection time rather than waiting until the incident is fully confirmed?
