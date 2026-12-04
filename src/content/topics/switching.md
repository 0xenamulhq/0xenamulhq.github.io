---
{
  "domain": "b3-computer-networking",
  "subject": "Switching and routing",
  "title": "Switching",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 67,
  "prerequisites": [
    "ethernet",
    "mac-addressing"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "vlan",
    "ethernet",
    "arp",
    "mac-addressing",
    "routing"
  ],
  "written": true,
  "commands": [
    "ip-link",
    "ip-neigh",
    "tcpdump"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "internal-infrastructure-penetration-tester",
    "network-security-architect"
  ],
  "references": [
    {
      "title": "Wireshark Wiki: Capture setup on Ethernet (hubs, switches and port mirroring)",
      "url": "https://wiki.wireshark.org/CaptureSetup/Ethernet",
      "kind": "official"
    },
    {
      "title": "man7.org: bridge(8)",
      "url": "https://man7.org/linux/man-pages/man8/bridge.8.html",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK T1040: Network Sniffing",
      "url": "https://attack.mitre.org/techniques/T1040/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A switch is a **smart post room** for the local network. It learns which device sits on which port by reading sender MAC addresses, then delivers each frame only to the right port. Old hubs shouted every frame to everyone. Because switches deliver privately, you cannot normally see other people's traffic on a switched network, unless you trick the switch or use a mirror port.

## Definition

A network switch is a layer 2 device that forwards Ethernet frames between ports using a **MAC address table** (CAM table). Layer 3 switches can also route between VLANs. Switches separate collision domains per port but share one broadcast domain per VLAN.

## Why it matters

- Explains why sniffing is hard on a modern LAN and how attackers work around it (MAC flooding, ARP spoofing, port mirroring access).
- Switch features (port security, DHCP snooping, DAI, 802.1X) are a main layer of internal network defence.
- SOCs and IDS sensors receive traffic through **SPAN/mirror ports** or network taps configured on switches.

## Core concepts

- **Learning**: record source MAC → port.
- **Forwarding**: known destination → one port.
- **Flooding**: unknown unicast, broadcast and (often) multicast → all ports in the VLAN.
- **Aging**: entries expire after a few minutes without traffic.
- **SPAN / port mirroring**: copy traffic from ports or VLANs to a monitoring port.
- **Spanning Tree Protocol (STP)**: prevents loops between switches; BPDU Guard protects it.
- **Security features**: port security, DHCP snooping, Dynamic ARP Inspection, 802.1X.

## How it works

1. PC A (port 1) sends a frame to PC B. The switch learns "A is on port 1".
2. B is unknown, so the switch floods the frame to all other ports in the VLAN.
3. B replies from port 5; the switch learns "B is on port 5".
4. From now on A↔B frames travel only between ports 1 and 5.

A Linux bridge is a software switch (used by hypervisors and containers):

```bash
bridge fdb show | head        # the bridge's MAC forwarding table
ip link show type bridge
```

## Worked example: why you see only your own traffic

On a switched LAN, run `sudo tcpdump -n -e -i eth0` without any attack. You see your own unicast traffic plus broadcasts (ARP, DHCP) and some multicast (mDNS, SSDP), but not other hosts' unicast conversations. To see them legitimately, a network team configures a SPAN port to your sensor. An attacker instead tries MAC flooding or ARP spoofing.

## Attack scenarios

- **MAC flooding**: thousands of fake source MACs fill the table; many switches then flood all frames (fail-open), enabling sniffing (T1040).
- **STP manipulation**: sending superior BPDUs to become the root bridge and draw traffic.
- **Rogue switches** or unmanaged switches plugged into wall ports.
- **Access to a SPAN port** giving full visibility.

## Common mistakes

- Unmanaged switches in sensitive areas.
- No limit on MACs per port.
- Leaving STP protections off on access ports.

## Defences

- Port security (maximum MACs per port, sticky MACs), 802.1X.
- BPDU Guard and Root Guard on access ports.
- DHCP snooping and Dynamic ARP Inspection.
- Restrict and audit SPAN configuration; physically secure network closets.

## Practical exercises

1. Run tcpdump on your network for one minute and list which traffic types you can see.
2. Inspect a Linux bridge or hypervisor virtual switch MAC table.
3. Explain in writing how a SOC sensor receives traffic from a switch.

## Revision questions

1. What three actions does a switch take with an incoming frame?
2. Why can you not normally sniff other users' unicast traffic on a switch?
3. How does MAC flooding change switch behaviour?
4. What is a SPAN port used for?
5. Which switch features defend against rogue DHCP and ARP spoofing?
