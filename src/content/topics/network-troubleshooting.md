---
{
  "domain": "b3-computer-networking",
  "subject": "Troubleshooting",
  "title": "Network troubleshooting",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 77,
  "prerequisites": [
    "icmp",
    "default-gateway"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "icmp",
    "default-gateway",
    "dns",
    "routing",
    "mtu",
    "packet-analysis",
    "osi-model"
  ],
  "written": true,
  "commands": [
    "ping",
    "ip-addr",
    "ip-route",
    "dig",
    "traceroute",
    "mtr",
    "ss",
    "nc",
    "curl",
    "ipconfig",
    "nslookup"
  ],
  "tools": [
    "wireshark"
  ],
  "labs": [
    "inspect-network-interfaces"
  ],
  "roles": [
    "network-security-engineer",
    "soc-analyst",
    "infrastructure-security-engineer"
  ],
  "references": [
    {
      "title": "man7.org: ip(8)",
      "url": "https://man7.org/linux/man-pages/man8/ip.8.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Windows commands (ipconfig, ping, tracert, nslookup)",
      "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands",
      "kind": "official"
    },
    {
      "title": "Wireshark User's Guide",
      "url": "https://www.wireshark.org/docs/wsug_html_chunked/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Network troubleshooting is **detective work in a fixed order**: check the cable before blaming DNS, check DNS before blaming the firewall. Going layer by layer stops you guessing and proves exactly where the problem is. The same skills make you faster in labs (why can't I reach the target?) and in SOC work (is this an attack or an outage?).

## Definition

Network troubleshooting is the systematic diagnosis of connectivity and performance problems by testing each layer (link, IP addressing, routing, name resolution, transport, application) with tools such as `ip`, `ping`, `traceroute`, `dig`, `ss`, `nc`, `curl` and packet captures, and by comparing results with the expected configuration.

## Why it matters

- Half of failed lab exploits are network problems (VPN down, wrong interface for the reverse shell, firewall on the attacker box).
- SOC analysts must tell outages from attacks.
- Interviewers ask "a user cannot reach a website; what do you check?" to test structured thinking.

## Core concepts

- **Bottom-up method** (layer 1 upwards) or **divide and conquer** (start in the middle with ping).
- **Compare with a working case**: another host, another network, yesterday's state.
- **Change one thing at a time** and record results.
- **Know the expected values**: your IP, gateway, DNS servers, routes.

## How it works

A checklist with commands (Linux, with Windows equivalents):

| Step | Question | Linux | Windows |
|---|---|---|---|
| 1 | Is the interface up and addressed? | `ip -br addr` | `ipconfig` |
| 2 | Can I reach the gateway? | `ping -c 2 <gw>` | `ping <gw>` |
| 3 | Can I reach the internet by IP? | `ping -c 2 1.1.1.1` | `ping 1.1.1.1` |
| 4 | Does DNS resolve? | `dig +short example.com` | `nslookup example.com` |
| 5 | Is the port reachable? | `nc -vz example.com 443` | `Test-NetConnection example.com -Port 443` |
| 6 | Does the application answer? | `curl -sv https://example.com -o /dev/null` | browser / `curl.exe` |
| 7 | Where does the path break? | `traceroute -n` / `mtr` | `tracert` |
| 8 | What is really on the wire? | `tcpdump` / Wireshark | Wireshark |

## Worked example: a reverse shell that never connects (lab)

You trigger a reverse shell on a lab target, but your listener gets nothing.

1. `ip -br addr` on your attacker box: the VPN interface `tun0` has `10.8.0.5`, but your payload used `192.168.1.20` (home Wi-Fi). Wrong address.
2. Fixed the IP; still nothing. `sudo ss -tlnp | grep 4444`: listener is running.
3. `sudo tcpdump -n -i tun0 port 4444`: SYNs arrive from the target, but no SYN-ACK leaves.
4. Your local firewall blocks inbound 4444: allow it (`sudo ufw allow 4444/tcp`) and the shell connects.

Each step proved one layer, so the fix was found without guessing.

## Attack scenarios

Troubleshooting skills also reveal attacks: a changed gateway MAC (ARP spoofing), unexpected DNS answers (DNS spoofing or a rogue DHCP server), an extra hop in traceroute (traffic redirection), or unknown listening ports (backdoors).

## Common mistakes

- Starting with the most complex explanation.
- Concluding "host is down" from a failed ping alone.
- Changing several settings at once.
- Forgetting the local firewall on your own machine.

## Defences

For operations teams: document normal baselines (addresses, routes, DNS servers), centralise logs, keep monitoring that alerts on gateway, DNS and route changes, and write runbooks so troubleshooting is consistent.

## Practical exercises

1. Run the eight-step checklist on your own machine and save the outputs as your baseline.
2. Ask a friend to break one setting in a lab VM (DNS, route, firewall) and find it with the checklist.
3. Practise the reverse-shell troubleshooting steps on a TryHackMe machine.

## Revision questions

1. In what order would you test a failing website connection, and why?
2. Which command tests a TCP port on Windows PowerShell?
3. Why is a failed ping not proof that a host is down?
4. How does tcpdump help when an application gives no useful error?
5. Name two troubleshooting observations that could indicate an attack.
