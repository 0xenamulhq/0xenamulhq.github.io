---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Log collection",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 300,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-monitoring",
    "log-normalization",
    "siem"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "journalctl"
  ],
  "tools": [],
  "references": [
    {
      "title": "Rsyslog documentation",
      "url": "https://man7.org/linux/man-pages/man8/rsyslogd.8.html",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK",
      "url": "https://attack.mitre.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Before you can detect anything, logs have to actually reach a central place.

## Definition

Agents, forwarders and syslog pipelines that collect logs from endpoints, network devices and applications into a central store.

## Why it matters

If a log source isn't collected, nothing in it can ever trigger an alert — a classic SOC blind spot.

## Core concepts

- **Agents and forwarders**.
- **Syslog/CEF/JSON formats**.
- **Collection reliability**.
- **Retention**.
- **Time synchronisation**.

## How it works

1. Source generates a log.
2. Agent/forwarder ships it.
3. Central store ingests and stores it.
4. Retention policy ages it out.

## Worked example

Use `journalctl` on a lab VM to see local logs, then configure a forwarder to ship a subset to a central file or syslog server.

## Attack scenarios

Missing collection (agent down, firewall blocking the forwarder) silently blinds detection.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Monitor forwarder health itself, redundant collection paths, verify time sync (NTP) for correlation.

## Revision questions

- Why does time sync matter for logs?
- What happens if an agent silently dies?
