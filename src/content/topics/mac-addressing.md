---
{
  "domain": "b3-computer-networking",
  "subject": "Models and addressing",
  "title": "MAC addressing",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 51,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ethernet",
    "arp",
    "switching",
    "dhcp",
    "osi-model"
  ],
  "written": true,
  "commands": [
    "ip-link",
    "ip-neigh",
    "arp"
  ],
  "tools": [
    "wireshark"
  ],
  "labs": [
    "inspect-network-interfaces"
  ],
  "roles": [
    "network-security-engineer",
    "network-penetration-tester",
    "soc-analyst"
  ],
  "references": [
    {
      "title": "Wireshark Wiki: Ethernet",
      "url": "https://wiki.wireshark.org/Ethernet",
      "kind": "official"
    },
    {
      "title": "man7.org: ip-link(8)",
      "url": "https://man7.org/linux/man-pages/man8/ip-link.8.html",
      "kind": "official"
    },
    {
      "title": "RFC 7042: IANA Considerations and IETF Protocol Usage for IEEE 802 Parameters",
      "url": "https://www.rfc-editor.org/rfc/rfc7042",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A MAC address is the **name tag sewn into a network card**. Inside one local network, devices find each other by these tags. It looks like `3c:22:fb:9a:10:4e`. Unlike an IP address, it does not tell you where a device is in the world, only who it is on this link, and it can easily be changed.

## Definition

A MAC (Media Access Control) address is a 48-bit identifier used by IEEE 802 networks (Ethernet, Wi-Fi, Bluetooth) to address frames on a local link. It is written as six pairs of hex digits. The first three bytes are usually the **OUI** (Organizationally Unique Identifier) of the manufacturer.

## Why it matters

- Switches forward frames using MAC tables.
- ARP and DHCP tie MAC addresses to IP addresses, so they appear in logs and investigations.
- Many weak access controls (Wi-Fi allowlists, hotel and café portals) trust MACs, and those controls are easy to bypass.
- The OUI tells a tester or analyst the device maker (Apple, Cisco, VMware).

## Core concepts

- **Format**: `aa:bb:cc:dd:ee:ff` (Linux), `AA-BB-CC-DD-EE-FF` (Windows).
- **OUI**: first 24 bits identify the vendor. For example many VMware virtual NICs start with `00:50:56`.
- **Unicast vs multicast bit**: least significant bit of the first byte. `1` = multicast.
- **Locally administered bit**: second-least significant bit of the first byte. `1` = set by software, not burned in. Randomised MACs on phones set this bit.
- **Broadcast**: `ff:ff:ff:ff:ff:ff` reaches everyone on the segment.
- **MAC randomisation**: modern phones and laptops use random MACs per Wi-Fi network for privacy.

## How it works

```bash
ip link show                 # your MAC is after "link/ether"
ip neigh                     # IP-to-MAC table learned via ARP (neighbours)
```

Windows:

```text
ipconfig /all     (Physical Address)
arp -a
```

A switch learns that `aa:bb:cc:11:22:33` lives on port 4 the first time a frame from it arrives on port 4, then sends frames for that MAC only out of port 4.

## Worked example: decoding a MAC

`02:42:ac:11:00:02`:

- First byte `02` = `00000010` in binary.
- Last bit `0` → unicast.
- Second-last bit `1` → locally administered (not a vendor address). This pattern is typical of Docker container interfaces.

`00:50:56:aa:bb:cc`: OUI `00:50:56` belongs to VMware, so this is probably a virtual machine.

## Attack scenarios

- **MAC spoofing** to impersonate an allowed device and bypass MAC filtering or captive portals.
- **MAC flooding** to overflow a switch's table and force flooding (sniffing).
- **ARP spoofing**, which binds the attacker's MAC to someone else's IP.
- **Device fingerprinting** by OUI during reconnaissance.

## Common mistakes

- Treating MAC filtering as Wi-Fi security.
- Expecting MAC addresses to cross routers (they are rewritten at each hop).
- Assuming one device always has the same MAC (randomisation).

## Defences

- Use real authentication (802.1X, WPA2/WPA3-Enterprise) instead of MAC allowlists.
- Port security limits on managed switches.
- Dynamic ARP inspection and DHCP snooping.
- In investigations, combine MAC evidence with other logs, because MACs can be spoofed.

## Practical exercises

1. Find your own MAC on Linux and Windows and look up its OUI vendor.
2. Run `ip neigh` and match each entry to a device on your network.
3. In a VM, change the MAC with `sudo ip link set dev eth0 address 02:11:22:33:44:55` (interface down first), then restore it.

## Revision questions

1. How many bits is a MAC address and what does the OUI identify?
2. How can you tell from the first byte that a MAC is locally administered?
3. Why is MAC filtering weak protection?
4. Do MAC addresses survive across a router? Why or why not?
5. What is MAC randomisation and why do phones use it?
