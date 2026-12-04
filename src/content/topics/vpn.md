---
{
  "domain": "b3-computer-networking",
  "subject": "Network devices and design",
  "title": "VPN",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 73,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "vpn-security",
    "tls",
    "zero-trust",
    "firewalls",
    "nat-and-pat",
    "mtu"
  ],
  "written": true,
  "commands": [
    "ip-route",
    "ip-addr",
    "ping"
  ],
  "tools": [
    "wireshark"
  ],
  "roles": [
    "network-security-engineer",
    "vpn-security-specialist",
    "infrastructure-security-engineer"
  ],
  "references": [
    {
      "title": "NIST SP 800-77 Rev. 1: Guide to IPsec VPNs",
      "url": "https://csrc.nist.gov/pubs/sp/800/77/r1/final",
      "kind": "standard"
    },
    {
      "title": "RFC 4301: Security Architecture for the Internet Protocol (IPsec)",
      "url": "https://www.rfc-editor.org/rfc/rfc4301",
      "kind": "standard"
    },
    {
      "title": "MITRE ATT&CK T1133: External Remote Services",
      "url": "https://attack.mitre.org/techniques/T1133/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

A VPN builds a **private, encrypted tunnel through the public internet**. Your laptop at home behaves as if it were plugged into the office network, and anyone watching the café Wi-Fi sees only scrambled data going to the VPN server. You also use one every day in training: TryHackMe and Hack The Box labs are reached through an OpenVPN connection.

## Definition

A Virtual Private Network (VPN) creates an encrypted and authenticated tunnel between endpoints over an untrusted network. Common types are **remote-access VPNs** (user to network) and **site-to-site VPNs** (network to network). Common technologies include IPsec (with IKEv2), TLS-based VPNs (OpenVPN, many commercial "SSL VPN" products) and WireGuard.

## Why it matters

- VPN gateways are internet-facing entry points into corporate networks. Vulnerabilities in VPN appliances have been widely exploited for initial access, and stolen VPN credentials are a common way in (ATT&CK T1133).
- A VPN grants **network** access, often far wider than the user needs, which helps attackers move laterally.
- Understanding routing and DNS through a VPN is essential for both troubleshooting and lab work.

## Core concepts

- **Tunnel interface**: a virtual interface (`tun0`, `wg0`) that carries encrypted traffic.
- **Full tunnel vs split tunnel**: all traffic through the VPN, or only company networks.
- **Authentication**: certificates, pre-shared keys, username and password, MFA.
- **Encryption and integrity**: modern ciphers (AES-GCM, ChaCha20-Poly1305).
- **IPsec pieces**: IKE (key exchange, UDP 500/4500), ESP (encrypted payload).
- **WireGuard**: small modern protocol over UDP, key-based peers.
- **MTU overhead**: tunnel headers reduce the usable packet size.

## How it works

Connecting to a training lab:

```bash
sudo openvpn --config ~/labs/thm.ovpn
ip addr show tun0            # your lab IP, e.g. 10.x.x.x
ip route | grep tun0         # routes to lab networks go through the tunnel (split tunnel)
ping -c 2 <target-ip>
```

What the network sees on the café Wi-Fi: UDP or TCP packets between your laptop and the VPN server, payload encrypted. What the target network sees: traffic from your tunnel IP.

## Worked example: "my lab target is unreachable"

1. `ip addr show tun0` → no interface: the VPN is not connected.
2. Interface present, but `ip route` has no route for the target network: wrong config or region.
3. Route present, ping fails, but other lab machines work: the target may still be booting or blocks ICMP; try `nmap -Pn -p 80`.
4. Pages hang on large responses: possible MTU issue in the tunnel; try lowering the MTU on `tun0`.

## Attack scenarios

- Exploiting unpatched VPN appliances for initial access.
- Credential stuffing or password spraying against VPN portals without MFA.
- Using a compromised user's VPN to reach the entire internal network.
- Split-tunnel laptops bridging an infected home network and the company network.
- Malicious or untrustworthy consumer VPN providers seeing all user traffic.

## Common mistakes

- Treating "connected to the VPN" as "trusted".
- Slow patching of VPN gateways.
- VPN access to all subnets for all users.

## Defences

- Patch VPN appliances quickly and monitor vendor advisories.
- Enforce MFA and device checks for VPN access.
- Restrict each user group to the networks it needs; inspect traffic after the tunnel.
- Log VPN connections (user, source IP, time) and alert on impossible travel or unusual hours.
- Consider zero-trust, application-level access instead of broad network VPNs.

## Practical exercises

1. Connect to your TryHackMe or Hack The Box VPN and document `tun0`, routes and DNS.
2. In a lab, set up WireGuard between two VMs and capture the traffic in Wireshark.
3. List three ways a VPN can increase risk for an organisation.

## Revision questions

1. What is the difference between remote-access and site-to-site VPNs?
2. What is split tunnelling and what risk does it bring?
3. Which ports does IPsec IKE commonly use?
4. Why are VPN appliances attractive targets for attackers?
5. How does zero-trust access differ from a traditional VPN?
