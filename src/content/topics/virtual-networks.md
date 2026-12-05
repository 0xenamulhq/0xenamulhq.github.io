---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Virtual networks",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 355,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-groups",
    "cloud-iam",
    "linux-networking",
    "network-policies"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: VPC security",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Virtual network security",
      "url": "https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview",
      "kind": "official"
    },
    {
      "title": "Google Cloud docs: VPC overview",
      "url": "https://cloud.google.com/vpc/docs/overview",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A cloud virtual network is your private slice of the provider's network: subnets, routes and gateways.

## Definition

Software-defined networks (VPC/VNet) with subnets, route tables, gateways, peering and firewall controls.

## Why it matters

Network layout decides what an internet-facing compromise can reach internally.

## Core concepts

- **Public vs private subnets**.
- **Routing and gateways**.
- **Peering and VPN**.
- **NAT**.
- **Flow logs**.

## How it works

1. Create a network and subnets.
2. Attach gateways and routes.
3. Place resources in subnets.
4. Control traffic with security rules.

## Worked example

Sketch a three-tier network (public web, private app, private DB) and mark which flows are allowed.

## Attack scenarios

Flat networks and open management ports let a foothold move laterally.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Private subnets, minimal routes, flow logs, segmentation.

## Revision questions

- Public vs private subnet?
- Why enable flow logs?
