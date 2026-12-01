// Curated links. Only https URLs; they are checked again by safeUrl() when rendered.
export interface Resource {
  name: string;
  url: string;
  note: string;
}
export interface ResourceGroup {
  title: string;
  blurb: string;
  items: Resource[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    title: 'AI-era security',
    blurb: 'Risks and frameworks for systems that use large language models and machine learning.',
    items: [
      { name: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/llm-top-10/', note: 'The common vulnerability classes in LLM-backed apps.' },
      { name: 'MITRE ATLAS', url: 'https://atlas.mitre.org/', note: 'Attack tactics and techniques against AI systems.' },
      { name: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', note: 'A risk framework for building and deploying AI.' },
      { name: 'Google Secure AI Framework', url: 'https://saif.google/', note: 'Security principles for AI systems.' },
    ],
  },
  {
    title: 'Web security learning',
    blurb: 'Free, hands-on material for web application testing.',
    items: [
      { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', note: 'Labs and explanations for every major web bug class.' },
      { name: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', note: 'Short, practical fixes for developers.' },
      { name: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', note: 'A full testing methodology.' },
      { name: 'PortSwigger Research', url: 'https://portswigger.net/research', note: 'New web attack techniques.' },
    ],
  },
  {
    title: 'Practice platforms',
    blurb: 'Legal targets to practise on.',
    items: [
      { name: 'TryHackMe', url: 'https://tryhackme.com/', note: 'Guided rooms and learning paths.' },
      { name: 'Hack The Box', url: 'https://www.hackthebox.com/', note: 'Machines and challenges with less hand-holding.' },
    ],
  },
  {
    title: 'Threat and vulnerability data',
    blurb: 'Where to check what is being exploited and how it is tracked.',
    items: [
      { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org/', note: 'Adversary tactics and techniques, useful for SOC work.' },
      { name: 'CVE Program', url: 'https://www.cve.org/', note: 'The identifier system for vulnerabilities.' },
      { name: 'National Vulnerability Database', url: 'https://nvd.nist.gov/', note: 'Severity scores and affected products.' },
      { name: 'CISA Known Exploited Vulnerabilities', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', note: 'Bugs confirmed as exploited in the wild.' },
      { name: 'SANS Internet Storm Center', url: 'https://isc.sans.edu/', note: 'Daily handler diaries and trends.' },
    ],
  },
  {
    title: 'Tool documentation',
    blurb: 'Official docs beat blog summaries.',
    items: [
      { name: 'Nmap Reference Guide', url: 'https://nmap.org/book/', note: 'The authoritative scanning guide.' },
      { name: 'Wireshark Documentation', url: 'https://www.wireshark.org/docs/', note: 'User guide and display filter reference.' },
      { name: 'CyberChef', url: 'https://gchq.github.io/CyberChef/', note: 'Encoding, decoding and data transformation in the browser.' },
    ],
  },
  {
    title: 'Local',
    blurb: 'Bangladesh national incident response.',
    items: [{ name: 'BGD e-GOV CIRT', url: 'https://www.cirt.gov.bd/', note: 'National cyber incident response team.' }],
  },
];
