---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Business continuity",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 475,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "risk-treatment"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-53",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Business continuity is planning for how an organization keeps critical operations running (or resumes them quickly) when something disrupts normal operations — a cyberattack, a natural disaster, a key vendor outage — rather than figuring it out for the first time during the actual disruption.

## Definition

Business continuity is the discipline of planning and preparing an organization to maintain or quickly restore essential business functions during and after a disruptive event, encompassing continuity planning, testing, and the disaster-recovery procedures specific to IT systems.

## Why it matters

Security incidents don't stop at the technical fix — a ransomware attack, a major cloud outage, or a natural disaster all threaten an organization's ability to actually operate, and business continuity planning is what determines whether that disruption is a contained, survivable event or an existential one.

## Core concepts

- **Business Impact Analysis (BIA)**: identifying which business functions are most critical and what the actual cost of their disruption is, which determines how much continuity investment each function deserves
- **Recovery Time Objective (RTO) and Recovery Point Objective (RPO)**: RTO is how quickly a function must be restored; RPO is how much data loss (measured in time) is tolerable — both drive the design of the recovery plan and any backup strategy
- **Continuity of critical functions, not just IT**: business continuity covers people, facilities, and third-party dependencies, not only technical systems — disaster-recovery is the specifically IT-focused subset
- **Plan testing**: a continuity plan that's never been tested (a tabletop exercise, a full failover drill) is unproven and often fails in ways only discovered during the actual event
- **Communication planning**: who notifies whom, in what order, and through what channel during a disruption is as critical a part of the plan as the technical recovery steps

## How it works

1. Conduct a Business Impact Analysis to identify critical business functions and their acceptable downtime/data-loss thresholds (RTO/RPO)
2. Develop continuity plans for each critical function, covering people, process, technology, and third-party dependencies
3. Develop the technical disaster-recovery procedures needed to meet the defined RTO/RPO for IT-dependent functions
4. Test the plans regularly through tabletop exercises and, where feasible, full failover drills
5. Update plans based on test findings, organizational changes, and lessons learned from any real disruption

## Worked example

A company's Business Impact Analysis identifies its order-processing system as requiring a 4-hour RTO and a 15-minute RPO given its revenue impact, driving investment in automated database replication and a documented, regularly-drilled failover procedure — while a less critical internal wiki is assigned a 48-hour RTO and receives correspondingly less continuity investment.

## Attack scenarios

An organization with a documented but never-tested continuity plan often discovers during an actual incident that the plan assumes access to a system that's itself unavailable during the disruption (a password manager hosted on the same infrastructure that just went down), a key contact who's left the company, or a recovery procedure that simply doesn't work as written — gaps a tabletop exercise would have caught months earlier at no real cost.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Base continuity investment on a documented Business Impact Analysis rather than uniform effort across all functions, define and validate RTO/RPO targets against actual recovery capability, and test plans regularly through drills rather than treating a written document as sufficient preparation.

## Revision questions

- What do RTO and RPO measure, and how do they drive different parts of a continuity plan?
- Why does a continuity plan need regular testing rather than just being documented once?
- Why should continuity investment be based on a Business Impact Analysis rather than applied uniformly?
