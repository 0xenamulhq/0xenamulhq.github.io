---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "Threat detection",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 312,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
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

Threat detection is the ongoing act of actually looking — running the built detections, watching the dashboards, and noticing when something doesn't match the baseline — as distinct from the engineering work of building the detections in the first place.

## Definition

The operational practice of identifying potential security threats in real time or near-real-time, using a combination of automated alerting (from detection engineering's output), threat intelligence, and analyst judgement against an established baseline of normal activity.

## Why it matters

Even perfectly engineered detections generate noise; threat detection as a discipline is what separates signal from that noise moment to moment, decides what's worth an analyst's attention right now, and catches the things no rule was written for yet.

## Mental model

Threat detection is a smoke detector, not a fire marshal: its whole job is to notice something is off and make noise, fast and reliably, even though it has no idea yet whether it's burnt toast or a real fire — that judgment call belongs downstream.

## Deep dive

The core tension in operational threat detection is the same tradeoff behind every detector: turn sensitivity up and you catch more real threats but drown analysts in false positives; turn it down and alert fatigue goes away but so does early warning on anything subtle. Mature programs manage this with layered confidence rather than a single threshold — a low-confidence behavioural anomaly gets quietly logged and correlated, not paged immediately, while the same anomaly combined with a threat-intel hit (a known-bad IP, a flagged hash) escalates in priority automatically. This layered approach is what lets an organisation keep sensitivity high without burning out its analysts on noise.

## Core concepts

- **Baselining**: knowing what 'normal' looks like for this specific environment, so deviation is recognisable.
- **Signature-based detection**: matching known-bad patterns (a specific malware hash, a known-bad IP) — fast but blind to anything new.
- **Behavioural/anomaly-based detection**: flagging deviation from baseline regardless of whether the specific technique was seen before — catches novel threats, at the cost of more false positives.
- **Threat intelligence integration**: enriching an alert with context (is this IP a known C2 server?) to prioritise triage.
- **Alert fatigue**: too many low-fidelity alerts trains analysts to deprioritise everything, including the real one.

## How it works

1. Detection sources (SIEM rules, EDR, threat intel feeds) generate alerts.
2. Alerts are enriched with context (asset criticality, threat intel, user baseline).
3. An analyst triages, prioritising by potential impact and confidence.
4. Confirmed threats are escalated; false positives feed back into tuning.

## Worked example

Pick one normal daily behaviour pattern for a hypothetical user account (login times, typical source IPs) and describe, in plain terms, what a deviation from that baseline would look like and why it's worth flagging.

## Attack scenarios

An analyst drowning in low-fidelity, unenriched alerts will, over time, start triaging faster and more superficially across the board — which is exactly the condition under which a genuinely critical alert gets missed in the queue.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Maintain accurate baselines, enrich alerts with context before they reach an analyst, balance signature- and behaviour-based detection, and actively manage alert volume to prevent fatigue.

## Whitebox: source to sink

```text
Conceptual alert-enrichment pipeline:

Raw alert:     "Unusual login: user=jdoe, src_ip=203.0.113.5, time=03:14"
Enrichment:    + asset criticality (is jdoe an admin account?)
               + threat-intel lookup on 203.0.113.5 (known-bad? unknown?)
               + baseline comparison (does jdoe normally log in at this hour,
                 from this geography?)
Prioritised alert: "HIGH: admin account, login from known-bad IP, 3am,
                     first time from this geography in 90 days"
```

## Practise this (labs, in order)

1. Pick a hypothetical alert and manually enrich it with the three factors above, then explain how the enrichment changes its priority.
2. **TryHackMe**: SOC analyst rooms practising alert triage and prioritisation: https://tryhackme.com/

## Chains

A low-confidence behavioural anomaly that's quietly logged rather than escalated can later turn out to be the first footprint of an incident that's only recognised in hindsight, once correlated with a later, higher-confidence alert — which is why logged-but-not-escalated signals still need to be retained and searchable.

## Study real reports

**HackerOne Hacktivity**, search **"detection"**, **"SOC"**: https://hackerone.com/hacktivity

## Interview questions

1. What's the difference between signature-based and behavioural detection in terms of what each catches and misses?
2. Why does enrichment happen before an alert reaches a human analyst, not after?
3. How does alert fatigue specifically increase risk, rather than just being an annoyance?

## Revision questions

- What's the difference between signature-based and behavioural detection, and what does each miss?
- Why does alert enrichment matter before an alert ever reaches a human analyst?
- How does alert fatigue create risk even when every individual alert is technically legitimate?
