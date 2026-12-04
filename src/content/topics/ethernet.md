---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "Ethernet",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 50,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mac-addressing",
    "switching",
    "vlan",
    "arp",
    "mtu",
    "osi-model"
  ],
  "written": true,
  "commands": [
    "ip-link",
    "ethtool",
    "tcpdump"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "infrastructure-security-engineer"
  ],
  "references": [
    {
      "title": "Wireshark Wiki: Ethernet",
      "url": "https://wiki.wireshark.org/Ethernet",
      "kind": "official"
    },
    {
      "title": "RFC 894: Transmission of IP Datagrams over Ethernet",
      "url": "https://www.rfc-editor.org/rfc/rfc894",
      "kind": "standard"
    },
    {
      "title": "man7.org: ethtool(8)",
      "url": "https://man7.org/linux/man-pages/man8/ethtool.8.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Ethernet is the **local delivery service** inside a building's network. It moves data between devices plugged into the same switch or segment, using hardware (MAC) addresses. It does not know about the internet. Once a packet must leave the local network, a router takes over.

## Definition

Ethernet (IEEE 802.3) is the dominant wired local-area network technology, covering the physical layer and data link layer. It carries data in **frames** addressed by 48-bit MAC addresses, with an EtherType field naming the payload protocol (IPv4, IPv6, ARP) and a checksum for error detection.

## Why it matters

- Almost every wired network in offices, data centres and home routers uses Ethernet.
- Layer 2 attacks (ARP spoofing, MAC flooding, VLAN hopping) happen on Ethernet segments, and internal penetration tests start here.
- Packet captures always begin with the Ethernet header.

## Core concepts

- **Frame layout**: destination MAC (6 bytes), source MAC (6), optional 802.1Q VLAN tag (4), EtherType (2), payload (46 to 1500 bytes by default), FCS checksum (4).
- **EtherType values**: `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP, `0x8100` VLAN tag.
- **Unicast, broadcast, multicast**: one device, all devices (`ff:ff:ff:ff:ff:ff`), or a group.
- **Broadcast domain**: the set of devices that receive each other's broadcasts. Routers and VLANs split them.
- **Full duplex and switches**: modern switched Ethernet has no collisions. Hubs (old) repeated everything to every port.
- **MTU**: standard 1500-byte payload. "Jumbo frames" go up to about 9000 in data centres.

## How it works

1. Your laptop wants to send an IP packet to the router at 192.168.1.1.
2. It looks up the router's MAC address with ARP.
3. It builds a frame: destination = router MAC, source = laptop MAC, EtherType `0x0800`, payload = the IP packet.
4. The switch reads the destination MAC and forwards the frame only out of the router's port.
5. The router checks the FCS, removes the frame and routes the IP packet onward in a new frame.

Inspecting your interface:

```bash
ip link show eth0                # MAC address, MTU, state
sudo ethtool eth0                # speed, duplex, link detected
sudo tcpdump -i eth0 -e -n -c 5  # -e prints the Ethernet header (MACs, EtherType)
```

## Worked example: reading an Ethernet header

```text
12:00:01 aa:bb:cc:11:22:33 > 11:22:33:44:55:66, ethertype IPv4 (0x0800), length 74:
  192.168.1.20.51514 > 93.184.216.34.443: Flags [S] ...
```

The destination MAC is the **router**, even though the IP destination is a web server on the internet. MACs only matter on the local link.

## Attack scenarios

- **MAC flooding**: filling a switch's address table so it floods frames to all ports, enabling sniffing.
- **ARP spoofing**: lying about which MAC owns an IP to intercept traffic.
- **VLAN hopping**: abusing trunk negotiation or double tagging to reach another VLAN.
- **MAC spoofing**: copying an allowed device's MAC to bypass simple port or Wi-Fi filters.
- **Physical access**: an attacker plugging into an open wall port lands inside the LAN.

## Common mistakes

- Treating MAC addresses as a security credential.
- Leaving unused switch ports enabled in public areas.
- Assuming a switched network cannot be sniffed.

## Defences

- Port security (limit MACs per port), 802.1X network access control.
- Dynamic ARP inspection and DHCP snooping on managed switches.
- Disable unused ports and switch-port trunk negotiation; assign unused ports to an isolated VLAN.
- Segment networks with VLANs and routing/firewall rules between them.

## Practical exercises

1. Run `tcpdump -e` on your machine and identify broadcast frames (ARP requests).
2. Note your interface's MTU and speed with `ip link` and `ethtool`.
3. Complete the "Observe ARP on a lab network" lab and identify Ethernet headers in the capture.

## Revision questions

1. What fields does an Ethernet frame header contain?
2. What EtherType values identify IPv4, IPv6 and ARP?
3. Why is the destination MAC of a packet to the internet the router's MAC?
4. What is a broadcast domain and what limits it?
5. How does MAC flooding let an attacker sniff a switched network?
