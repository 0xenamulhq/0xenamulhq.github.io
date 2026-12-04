---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "Network segmentation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 76,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b10-network-and-wireless-security",
    "b21-ics-ot-and-scada-security"
  ],
  "related": [
    "vlan",
    "firewalls",
    "subnetting-and-cidr",
    "zero-trust",
    "lateral-movement-concepts",
    "vlan-security"
  ],
  "written": true,
  "commands": [
    "nmap",
    "ip-route"
  ],
  "tools": [
    "nmap"
  ],
  "roles": [
    "network-security-architect",
    "network-security-engineer",
    "internal-infrastructure-penetration-tester",
    "ics-ot-scada-security-specialist"
  ],
  "references": [
    {
      "title": "NIST SP 800-207: Zero Trust Architecture",
      "url": "https://csrc.nist.gov/pubs/sp/800/207/final",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK Mitigation M1030: Network Segmentation",
      "url": "https://attack.mitre.org/mitigations/M1030/",
      "kind": "standard"
    },
    {
      "title": "NIST SP 800-82 Rev. 3: Guide to Operational Technology Security",
      "url": "https://csrc.nist.gov/pubs/sp/800/82/r3/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A ship is built with **watertight compartments** so one hole does not sink it. Network segmentation does the same: split the network into zones (users, servers, payments, guests, industrial machines) with controlled doors between them. If an attacker phishes one laptop, they are stuck in the user zone instead of walking straight to the database.

## Definition

Network segmentation divides a network into isolated zones and controls traffic between them with firewalls, ACLs, VLANs and routing policy, based on trust level and business need. **Micro-segmentation** applies the same idea down to individual workloads. MITRE ATT&CK lists it as mitigation M1030 against many lateral-movement techniques.

## Why it matters

- Flat networks turn one compromised machine into full compromise; ransomware spreads fastest in them.
- Compliance often requires it (PCI DSS scope reduction for cardholder data).
- In OT/ICS environments, separating IT and industrial networks is a core safety measure.
- Internal penetration tests regularly report "flat network" or "segmentation bypass" as major findings.

## Core concepts

- **Zones by trust and function**: users, servers, DMZ, management, guests, IoT/OT, backups.
- **Conduits**: the allowed paths between zones, each with a reason.
- **Default deny between zones**.
- **Management plane separation**: admin interfaces reachable only from jump hosts or privileged access workstations.
- **Micro-segmentation**: host or workload-level policies (common in cloud and data centres).
- **Segmentation testing**: proving that the intended blocks really block.

## How it works

Example zones and rules:

| From → To | Users | Servers | Payments | Management | Internet |
|---|---|---|---|---|---|
| Users | — | 443 to app servers | deny | deny | via proxy |
| Servers | deny | needed app ports | API port only | deny | updates only |
| Payments | deny | deny | — | deny | deny |
| Management (jump host) | admin ports | admin ports | admin ports | — | deny |
| Guests | deny | deny | deny | deny | allow |

Each "allow" is documented with an owner and reason; everything else is denied and logged.

## Worked example: a segmentation test (authorised)

From a laptop placed in the user VLAN:

```bash
nmap -sn 10.30.0.0/24                       # can we even see the payments zone?
nmap -Pn -p 22,445,1433,3389 10.30.0.0/24   # any management or database ports reachable?
```

The rule says users must not reach payments at all. Any responding host or open port is a finding, reported with source, destination, port and the rule that should have blocked it. Testers repeat the test from each zone to each other zone (as PCI DSS segmentation testing requires).

## Attack scenarios

- Lateral movement across a flat network after phishing (SMB, RDP, WinRM).
- Pivoting through dual-homed hosts that sit in two zones.
- Reaching management interfaces (hypervisors, switches, backup servers) from user networks.
- Ransomware encrypting backups because backup servers were reachable from everywhere.
- IT-to-OT intrusions through poorly separated networks.

## Common mistakes

- Creating VLANs but allowing all traffic between them.
- Exceptions added for convenience and never removed.
- Forgetting cloud, VPN and wireless paths that bypass the segmented design.
- Never testing segmentation after changes.

## Defences

- Design zones around data sensitivity and function; deny by default between them.
- Use jump hosts and privileged access workstations for administration.
- Isolate backups and protect them from domain-wide credentials.
- Apply micro-segmentation for critical workloads.
- Test segmentation regularly and after network changes; monitor cross-zone denies.

## Practical exercises

1. Draw a segmentation plan for your home lab (attacker, victim, management, internet).
2. Implement two zones with a Linux firewall VM between them and test with nmap.
3. Write a one-page segmentation test procedure.

## Revision questions

1. What is network segmentation and why does it slow attackers down?
2. What is micro-segmentation?
3. Why should management interfaces live in their own zone?
4. How do you test whether segmentation works?
5. What is a dual-homed host and why is it a risk?
