// Edit these stages so they match your real workflow.
// `example` is one short illustration of the stage in action. Replace it with
// one from your own labs when you have it.

export interface Stage {
  id: string;
  short: string;
  title: string;
  summary: string;
  steps: string[];
  tools: string[];
  output: string;
  example: string;
}

export const stages: Stage[] = [
  {
    id: 'recon',
    short: 'Recon',
    title: 'Initial Recon & Attack Surface Mapping',
    summary: 'Find everything reachable before sending a single payload.',
    steps: [
      'Passive: OSINT, certificate transparency, archived URLs, JavaScript files for hidden endpoints.',
      'Active: Nmap service scan, then content and subdomain discovery.',
      'Proxy the whole app through Burp and click every feature once as every role.',
    ],
    tools: ['Nmap', 'Gobuster', 'FFuF', 'Burp Suite', 'OSINT'],
    output: 'Attack-surface map: hosts, endpoints, parameters, roles, tech stack.',
    example: 'A shop app shows a stock checker that sends a full URL in a parameter. It goes on the map as a place the server makes outgoing requests.',
  },
  {
    id: 'enumeration',
    short: 'Enumerate',
    title: 'Manual Enumeration & Hypothesis',
    summary: 'Read how the app behaves, then guess where it trusts input it should not.',
    steps: [
      'Replay interesting requests in Repeater and diff the responses.',
      'Note reflected input, ID patterns, verbose errors and odd status codes.',
      'Write one hypothesis per input, such as "this parameter reaches a SQL query".',
      'Rank hypotheses by likely impact and cost to test.',
    ],
    tools: ['Burp Repeater', 'Burp Comparer', 'Browser DevTools'],
    output: 'Ranked hypothesis list, each tied to a request.',
    example: 'Hypothesis: "stockApi fetches whatever URL I give it, so it may reach internal hosts." It is cheap to test and could be high impact, so it goes first.',
  },
  {
    id: 'exploitation',
    short: 'Exploit & chain',
    title: 'Exploitation & Vulnerability Chaining',
    summary: 'Prove each hypothesis with the smallest payload, then ask what it unlocks.',
    steps: [
      'Confirm manually first. Automate (SQLmap, FFuF) only after the bug is proven.',
      'Chain low-impact findings, such as CORS misconfiguration + XSS or SSRF + internal admin panel.',
      'Keep every request in its own Repeater tab so the chain can be replayed.',
    ],
    tools: ['Burp Suite', 'SQLmap', 'FFuF', 'Python'],
    output: 'A replayable exploit chain with raw HTTP requests.',
    example: 'Request 1 reaches localhost. Request 2 finds an admin page with no login. Request 3 runs an admin action. Each is saved in its own tab.',
  },
  {
    id: 'whitebox',
    short: 'Source review',
    title: 'Whitebox Source-to-Sink Verification',
    summary: 'Trace untrusted input to the dangerous call in the code.',
    steps: [
      'List sources: parameters, headers, cookies, uploaded files.',
      'Search for sinks: query builders, exec calls, deserializers, template renderers.',
      'Follow the data flow and note where validation is missing or bypassable.',
      'Re-run the original payload against the patch to confirm it no longer works.',
    ],
    tools: ['grep / ripgrep', 'PHP', 'Python', 'Java'],
    output: 'Source-to-sink trace with file and line references.',
    example: 'Source: $_POST["stockApi"]. Sink: curl_init() with no host check. The gap between them is the root cause to report.',
  },
  {
    id: 'reporting',
    short: 'Report',
    title: 'Executive & Code-Level Reporting',
    summary: 'Write for two readers: the manager who funds the fix and the developer who ships it.',
    steps: [
      'Open with a four-line executive summary: impact, affected asset, likelihood, priority.',
      'Add numbered reproduction steps with the raw requests.',
      'Score severity and explain the business impact in plain language.',
      'Finish with a patched code snippet and retest evidence.',
    ],
    tools: ['Markdown', 'CVSS', 'Burp Suite'],
    output: 'A report a team can act on the same day.',
    example: 'Summary: "Unauthenticated users can delete accounts." Below it sit the three requests, a High rating and an allowlist patch.',
  },
];
