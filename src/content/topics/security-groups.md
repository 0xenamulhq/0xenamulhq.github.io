---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Security groups",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 356,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "virtual-networks",
    "aws-security",
    "cloud-logging"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "aws-ec2-describe-instances"
  ],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Security groups",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Network security groups",
      "url": "https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Security groups are virtual firewalls attached to cloud resources, deciding which traffic may reach them.

## Definition

Stateful allow-list rules on protocol, port and source/destination applied to instances or interfaces.

## Why it matters

`0.0.0.0/0` on SSH, RDP or databases is one of the most common critical findings.

## Core concepts

- **Inbound and outbound rules**.
- **Stateful**.
- **Source CIDR or other group**.
- **Default deny**.
- **Rule sprawl**.

## How it works

1. Traffic arrives at the resource.
2. Rules are evaluated.
3. Allowed if any rule matches.
4. Otherwise dropped.

## Worked example

List a lab security group's rules and flag any that allow all sources to admin ports.

## Attack scenarios

Open admin ports lead to brute-force and exploitation of exposed services.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Restrict sources, remove unused rules, use bastions/SSM, alert on changes.

## Revision questions

- Why is `0.0.0.0/0` on SSH a finding?
- What does stateful mean?
