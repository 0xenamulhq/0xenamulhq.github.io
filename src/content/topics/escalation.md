---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Escalation",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 306,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "alert-triage"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK: Impact",
      "url": "https://attack.mitre.org/tactics/TA0040/",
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

Escalation is the handoff point where an analyst who found something hands it to someone who can actually act on it — and getting that handoff wrong (too slow, too vague, to the wrong person) is as costly as missing the alert in the first place.

## Definition

The structured process of moving a security event from the analyst who first triaged it to a higher tier, an incident commander, or another team, when it exceeds that analyst's authority, confidence, or available tooling to resolve alone.

## Why it matters

A Tier 1 analyst correctly spotting a real incident is only half the job; if the escalation path is unclear, too slow, or drops context, the organisation's actual response time to a real incident is determined by the handoff, not the detection.

## Mental model

Escalation is a relay race, not a solo sprint: the baton (context) has to actually transfer, or the next runner starts from the beginning of the track instead of where the first runner left off.

## Deep dive

The single biggest real-world failure in escalation isn't "nobody noticed" — it's "somebody noticed, escalated, and the context died in the handoff." A Tier 1 analyst who spent twenty minutes building a timeline, checking a hash against threat intel, and confirming lateral movement, and then escalates with a two-line ticket saying "possible compromise, please review," has just made the Tier 2 analyst redo most of that twenty minutes. Mature SOCs fix this with a mandatory handoff template (what was observed, what's already been checked, what's still unknown, what actions have already been taken on the host/account) so escalation time is additive to total response time, not a reset button on it.

## Core concepts

- **Escalation criteria**: predefined triggers (severity, asset criticality, confirmed vs suspected) that tell an analyst when to escalate rather than keep investigating alone.
- **Escalation path**: who gets notified, in what order, and by what channel (ticket, page, call) for each severity level.
- **Context handoff**: what the next tier needs to act immediately — timeline, evidence already gathered, actions already taken — vs. starting from zero.
- **Time-to-escalate as a metric**: tracked separately from time-to-detect, because a slow handoff undoes a fast detection.
- **Escalation fatigue**: over-escalating minor events burns the next tier's attention and slows real escalations down.

## How it works

1. An analyst triages an alert and determines it exceeds their authority or confidence to resolve alone.
2. They check it against defined escalation criteria for severity/asset.
3. They escalate via the defined path, handing off full context (not just 'it's bad').
4. The receiving tier acknowledges and takes ownership, or escalates further if needed.

## Worked example

Write a one-paragraph escalation note for a hypothetical confirmed-malicious alert, including exactly what context you'd hand off so the next person doesn't have to start from zero.

## Attack scenarios

An escalation that just says 'looks bad, can someone look at this' forces the receiving analyst to re-do the triage work from scratch, which is functionally the same cost as not escalating promptly at all.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Define clear escalation criteria per severity, require a context handoff template, track time-to-escalate as its own metric, and calibrate criteria periodically to avoid escalation fatigue.

## Whitebox: source to sink

```text
Example escalation handoff template (what to fill in, not a working tool):

Observed:        <what triggered this escalation, in one line>
Already checked:  <threat-intel lookups, log queries already run>
Already done:     <any containment/isolation already taken, e.g. host isolated>
Confidence:       <suspected / confirmed>
Requested action: <what you need the next tier to do>
```

## Practise this (labs, in order)

1. Draft a one-page escalation template for your own future use, covering exactly the fields above.
2. **TryHackMe**: SOC/incident-response rooms that include an escalation step: https://tryhackme.com/

## Chains

A slow or context-free escalation early in an incident directly extends every phase that follows it — containment can't begin until the right person with the right authority actually has the full picture, so a weak handoff is functionally the same cost as a slow detection.

## Study real reports

**HackerOne Hacktivity**, search **"incident response"**, **"escalation"**: https://hackerone.com/hacktivity

## Interview questions

1. What's the minimum information a good escalation handoff must include?
2. Why does a vague escalation cost the next tier more time than a clear one, even if both eventually reach the same conclusion?
3. What's the risk of an escalation path that's unclear or undocumented?

## Revision questions

- What's the difference between time-to-detect and time-to-escalate, and why track both?
- What belongs in a good escalation handoff that a bare 'this looks bad' omits?
- Why does over-escalating minor events actually hurt response to real incidents?
