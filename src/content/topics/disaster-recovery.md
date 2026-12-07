---
{
  "domain": "b18-governance-risk-and-compliance",
  "subject": "Resilience and data",
  "title": "Disaster recovery",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 476,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "business-continuity"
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

Disaster recovery is the specifically IT-focused part of business continuity: the technical procedures and infrastructure for restoring systems, data, and services after an outage, attack, or disaster.

## Definition

Disaster recovery is the set of technical policies, tools, and procedures used to restore IT infrastructure, applications, and data to operational status following a disruptive event, implementing the technical side of the recovery-time and recovery-point objectives defined during business-continuity planning.

## Why it matters

Business continuity defines what needs to come back and how fast; disaster recovery is the actual engineering work (backup architecture, failover infrastructure, restoration procedures) that makes that recovery possible — without a tested DR capability, an RTO/RPO target set during continuity planning is just an aspiration, not a real guarantee.

## Core concepts

- **Backup strategies**: full, incremental, and differential backups each trade off storage cost against restoration speed and complexity, and the choice directly affects achievable RPO
- **Hot, warm, and cold recovery sites**: a hot site is a fully running duplicate environment ready for near-instant failover; a cold site has infrastructure but requires significant setup time — the choice is driven by the RTO the organization actually needs
- **The 3-2-1 backup rule**: a common guideline of keeping at least 3 copies of data, on 2 different media types, with at least 1 copy offsite — specifically designed so that a single disaster (a ransomware attack, a fire) can't destroy every copy at once
- **Immutable/offline backups as a ransomware-specific control**: ransomware increasingly targets connected backup systems directly, which is why an immutable or air-gapped backup copy is now a standard DR recommendation specifically against this threat
- **Restoration testing, not just backup verification**: confirming a backup job completed successfully is not the same as confirming the backup can actually be restored into a working system — only the latter proves the DR capability actually works

## How it works

1. Design a backup strategy (full/incremental/differential, 3-2-1 rule) matched to the RPO defined during business-continuity planning
2. Establish recovery infrastructure (hot, warm, or cold site, or cloud-based equivalent) matched to the required RTO
3. Document step-by-step restoration procedures, including dependencies and the order systems need to come back online
4. Include at least one immutable or air-gapped backup copy specifically to survive a ransomware scenario targeting connected backups
5. Regularly test full restoration (not just backup completion) through scheduled drills, and update procedures based on what those drills reveal

## Worked example

A company discovers during a ransomware incident that its backup server — connected to the same network as production — had its backups encrypted alongside everything else, leaving only a 3-week-old offsite tape copy usable; the post-incident review drives a new requirement for an immutable, network-isolated backup copy specifically to prevent that single point of failure from recurring.

## Attack scenarios

A disaster-recovery plan that's never had an actual restoration drill, only backup-completion checks, routinely fails at the worst possible moment — a backup file that's silently corrupted, a restoration procedure that assumes a dependency which is itself part of the outage, or credentials needed for recovery that are stored only in a system that's also down — none of which a green checkmark on a backup job would reveal.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Follow the 3-2-1 backup rule with at least one immutable or offline copy specifically resistant to ransomware, size recovery infrastructure (hot/warm/cold) to the business-defined RTO, and regularly test full restoration rather than relying on backup-completion status alone.

## Revision questions

- Why is confirming a backup completed not the same as confirming it can be restored?
- Why does the 3-2-1 backup rule specifically require an offsite copy?
- Why has ransomware made immutable or air-gapped backups a standard disaster-recovery recommendation specifically?
