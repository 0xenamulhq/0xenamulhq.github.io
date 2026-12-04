---
{
  "domain": "b3-computer-networking",
  "subject": "Switching and routing",
  "title": "VLAN",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 66,
  "prerequisites": [
    "ethernet",
    "subnetting-and-cidr"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "switching",
    "network-segmentation",
    "ethernet",
    "vlan-security",
    "routing"
  ],
  "written": true,
  "commands": [
    "ip-link",
    "tcpdump"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-security-architect",
    "internal-infrastructure-penetration-tester"
  ],
  "references": [
    {
      "title": "Wireshark Wiki: VLAN",
      "url": "https://wiki.wireshark.org/VLAN",
      "kind": "official"
    },
    {
      "title": "man7.org: ip-link(8) (VLAN type)",
      "url": "https://man7.org/linux/man-pages/man8/ip-link.8.html",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK T1599: Network Boundary Bridging",
      "url": "https://attack.mitre.org/techniques/T1599/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A VLAN lets one physical switch act like **several separate switches**. Ports for staff, guests, servers and cameras can sit on the same hardware but in different virtual networks that cannot hear each other's broadcasts. To move between VLANs, traffic must go through a router or firewall, which is exactly where you can apply security rules.

## Definition

A VLAN (Virtual LAN, IEEE 802.1Q) is a logical layer 2 broadcast domain created on switches. Frames carry a 4-byte **802.1Q tag** with a 12-bit **VLAN ID** (1 to 4094) on **trunk** links between switches; **access** ports belong to one VLAN and send untagged frames to end devices.

## Why it matters

- VLANs are the basic building block of network segmentation in offices and data centres.
- They limit ARP spoofing, broadcast storms and lateral movement to one segment.
- Misconfigured trunks enable **VLAN hopping**, letting an attacker reach networks they should be isolated from.

## Core concepts

- **Access port**: one VLAN, untagged, connects a PC or printer.
- **Trunk port**: carries many VLANs, tagged, connects switches, routers, hypervisors.
- **Native VLAN**: the VLAN sent untagged on a trunk (VLAN 1 by default on many switches).
- **Inter-VLAN routing**: a router or layer 3 switch ("router on a stick" or SVIs) moves traffic between VLANs; ACLs/firewalls control it.
- **Trunk negotiation**: some vendors' switches can negotiate trunking automatically (for example Cisco DTP), which attackers abuse.

## How it works

Tagged frame on a trunk:

```text
Dst MAC | Src MAC | 802.1Q tag (TPID 0x8100, VLAN ID 20) | EtherType 0x0800 | IP packet | FCS
```

A Linux host or VM can use a VLAN sub-interface on a trunk (lab):

```bash
sudo ip link add link eth0 name eth0.20 type vlan id 20
sudo ip addr add 10.20.0.5/24 dev eth0.20
sudo ip link set eth0.20 up
sudo tcpdump -e -n -i eth0 vlan      # see tagged frames and their IDs
```

Example design: VLAN 10 users (10.10.0.0/24), VLAN 20 servers (10.20.0.0/24), VLAN 30 guests (10.30.0.0/24), VLAN 99 management. The firewall allows users → servers on 443 only, guests → internet only.

## Worked example: VLAN hopping by switch spoofing

1. An access port in the user VLAN has trunk negotiation left on (dynamic mode).
2. An attacker's laptop (lab) pretends to be a switch and negotiates a trunk.
3. The port becomes a trunk carrying all VLANs; the attacker adds sub-interfaces for VLAN 20 and 99 and reaches servers and management directly.
Fix: set user ports to access mode explicitly, disable negotiation, and restrict allowed VLANs on real trunks.

Double tagging is a second technique: an attacker in the native VLAN sends a frame with two tags; the first switch strips the outer one, the next forwards by the inner tag. It is one-way and is prevented by not using the native VLAN for users.

## Attack scenarios

- Switch spoofing (trunk negotiation) and double-tagging VLAN hopping.
- Flat or overly permissive inter-VLAN rules making VLANs useless.
- Management interfaces in the user VLAN.
- Hypervisor or IoT devices connected to trunk ports with all VLANs allowed.

## Common mistakes

- Treating VLANs alone as a security boundary without filtering between them.
- Leaving VLAN 1 as native and in use.
- Allowing all VLANs on every trunk.

## Defences

- Explicit access mode on user ports; disable trunk negotiation.
- Unused, dedicated native VLAN; prune allowed VLANs on trunks.
- Firewall or ACLs between VLANs, deny by default.
- Separate management VLAN reachable only from admin hosts.
- Shut unused ports and assign them to an isolated VLAN.

## Practical exercises

1. In a hypervisor lab, create two VLANs and confirm hosts cannot ping across without routing.
2. Capture tagged frames on a trunk and read the VLAN ID in Wireshark.
3. Draw a VLAN plan for a small company with users, servers, guests, cameras and management.

## Revision questions

1. What is the difference between an access port and a trunk port?
2. How many bits is the VLAN ID and what is the usable range?
3. How does switch-spoofing VLAN hopping work and how do you prevent it?
4. Why must traffic between VLANs pass through a router or firewall?
5. Why should the native VLAN not carry user traffic?
