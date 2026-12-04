---
{
  "domain": "b3-computer-networking",
  "subject": "Switching and routing",
  "title": "Static and dynamic routing",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 69,
  "prerequisites": [
    "routing"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "routing",
    "default-gateway",
    "network-segmentation",
    "firewalls"
  ],
  "written": true,
  "commands": [
    "ip-route",
    "traceroute"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-security-architect",
    "infrastructure-security-engineer"
  ],
  "references": [
    {
      "title": "RFC 2328: OSPF Version 2",
      "url": "https://www.rfc-editor.org/rfc/rfc2328",
      "kind": "standard"
    },
    {
      "title": "RFC 4271: A Border Gateway Protocol 4 (BGP-4)",
      "url": "https://www.rfc-editor.org/rfc/rfc4271",
      "kind": "standard"
    },
    {
      "title": "RFC 6480: An Infrastructure to Support Secure Internet Routing (RPKI)",
      "url": "https://www.rfc-editor.org/rfc/rfc6480",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

**Static routing** is writing directions on paper by hand: simple and predictable, but if a road closes nobody updates the paper. **Dynamic routing** is routers talking to each other like a live traffic app, sharing which networks they can reach and recalculating when a link fails. Big networks and the internet run on dynamic routing; small or high-security segments often use static routes.

## Definition

Static routes are manually configured entries in a routing table. Dynamic routing uses protocols in which routers exchange reachability information and compute paths automatically: **interior** protocols such as OSPF, EIGRP, RIP and IS-IS within an organisation, and **BGP** between autonomous systems on the internet.

## Why it matters

- Dynamic routing protocols trust their neighbours. Without authentication, a rogue device can inject routes and redirect traffic.
- BGP incidents have repeatedly caused large outages and traffic interception on the internet.
- Knowing which protocol a network uses guides both testing and hardening.

## Core concepts

| | Static | Dynamic |
|---|---|---|
| Setup | manual | automatic exchange |
| Adapts to failure | no (unless with tracking) | yes |
| Overhead | none | protocol traffic, CPU |
| Attack surface | config access only | neighbours, protocol messages |
| Typical use | small sites, stub networks, security zones | enterprises, ISPs, internet |

- **Distance vector** (RIP): share "how far" to each network with neighbours.
- **Link state** (OSPF, IS-IS): share the map of links; each router computes shortest paths.
- **Path vector** (BGP): share AS paths between organisations; policy-driven.
- **Administrative distance**: which source to trust when several know the same route (connected beats static beats most dynamic protocols, depending on vendor).

## How it works

Static route on Linux (lab):

```bash
sudo ip route add 172.16.50.0/24 via 10.0.0.254 dev eth0
ip route show 172.16.50.0/24
sudo ip route del 172.16.50.0/24
```

Dynamic routing on Linux is done with daemons such as FRRouting. OSPF neighbours exchange hellos and link-state advertisements over IP protocol 89 to multicast `224.0.0.5`, which you can see in Wireshark with the filter `ospf`.

## Worked example: why unauthenticated OSPF is risky

In an isolated lab with two routers running OSPF without authentication:

1. An attacker VM on the same segment runs a routing daemon and forms an OSPF adjacency.
2. It advertises a better route for the server subnet.
3. The routers recompute paths and send server traffic to the attacker.
With OSPF authentication (and passive interfaces on user-facing segments), the rogue router cannot form an adjacency.

## Attack scenarios

- Rogue routers injecting routes via unauthenticated OSPF, EIGRP or RIP.
- BGP prefix hijacks and route leaks on the internet.
- Routing protocols enabled on user-facing interfaces, inviting neighbours.
- Static routes pointing to decommissioned addresses later reused by an attacker.

## Common mistakes

- Running routing protocols on every interface instead of only where needed.
- No authentication on routing adjacencies.
- Forgotten static routes after network changes.

## Defences

- Authenticate routing protocol neighbours; use passive interfaces toward hosts.
- Filter which prefixes may be accepted and advertised.
- For BGP: prefix filters, maximum-prefix limits, RPKI origin validation.
- Document static routes and review them in change management.
- Monitor for route changes and new neighbours.

## Practical exercises

1. Add and remove a static route in a lab and test reachability with ping before and after.
2. Capture OSPF hellos in a lab (or a sample capture) and identify neighbours.
3. Summarise in five lines how BGP route origin validation (RPKI) reduces hijacks.

## Revision questions

1. What are the advantages and disadvantages of static routing?
2. How do link-state and distance-vector protocols differ?
3. Which protocol routes between organisations on the internet?
4. How can an attacker abuse an unauthenticated routing protocol?
5. Name three defences for dynamic routing.
