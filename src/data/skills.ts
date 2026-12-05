export type SkillState = 'operational' | 'mastering' | 'roadmap' | 'toolbox';

export interface SkillGroup {
  title?: string;
  items: string[];
}

export interface SkillTab {
  id: SkillState;
  label: string;
  status: string;
  blurb: string;
  groups: SkillGroup[];
}

export const skillTabs: SkillTab[] = [
  {
    id: 'operational',
    label: 'Operational',
    status: 'Have',
    blurb: 'Tools and techniques I use hands-on in labs and write-ups.',
    groups: [
      {
        title: 'Tools',
        items: [
          'Kali Linux',
          'Burp Suite',
          'Nmap',
          'Gobuster',
          'FFuF',
          'Feroxbuster',
          'SQLmap',
          'Wireshark',
          'Autopsy',
          'Volatility',
          'Splunk',
          'Wazuh',
          'ExifTool',
          'Steghide',
        ],
      },
      {
        title: 'Languages',
        items: ['Python', 'C/C++', 'Java', 'PHP', 'SQL', 'JavaScript', 'Bash'],
      },
      {
        title: 'Domains',
        items: [
          'Networking (CCNA)',
          'Web Ethical Hacking (SQLi, XSS, CSRF, SSRF, LFI/RFI, File Upload)',
          'OSINT',
          'Cryptography',
          'Steganography',
          'Digital Forensics',
          'SOC Level 1',
          'SIEM (Splunk, Wazuh)',
          'Threat Intelligence (MITRE ATT&CK, MISP)',
          'Malware Attacks & Defense',
          'AI for Security',
          'Penetration Test Reporting',
        ],
      },
    ],
  },
  {
    id: 'mastering',
    label: 'Actively Mastering',
    status: 'In progress',
    blurb: 'What I am drilling right now, from labs to source-code review.',
    groups: [
      {
        items: [
          'TryHackMe WEB1 (Blackbox / Greybox / Whitebox)',
          'Advanced SQLi / NoSQLi / SSTI / XXE',
          'HTTP Request Smuggling',
          'Race Conditions',
          'Insecure Deserialization',
          'SSRF',
          'Source-Code Review',
          'Assembly',
        ],
      },
    ],
  },
  {
    id: 'roadmap',
    label: 'Queued Roadmap',
    status: 'Learning next',
    blurb: 'The next skills on the list, in rough order.',
    groups: [
      {
        items: [
          'WAF / CDN Bypassing',
          'Vulnerability Chaining at Scale',
          'API / GraphQL Pentesting',
          'Active Directory & Pivoting (PT1)',
          'Reverse Engineering & Malware Analysis',
        ],
      },
    ],
  },
  {
    id: 'toolbox',
    label: 'Toolbox',
    status: 'By category',
    blurb: 'The tools I use hands-on, plus the wider industry toolkit I study and reference, grouped by the job they do.',
    groups: [
      {
        title: 'Web App & Recon',
        items: [
          'Burp Suite (Community & Pro)',
          'Subfinder',
          'Amass',
          'Gobuster',
          'FFuF',
          'Feroxbuster',
          'SQLmap',
          'Browser DevTools',
          'theHarvester',
          'Maltego',
          'Shodan',
          'Censys',
          'Wappalyzer',
          'BuiltWith',
        ],
      },
      {
        title: 'Network, Traffic & Exploitation',
        items: ['Nmap', 'Masscan', 'RustScan', 'Wireshark', 'Metasploit', 'Searchsploit', 'Aircrack-ng'],
      },
      {
        title: 'Vulnerability Scanning',
        items: ['Nikto', 'OWASP ZAP', 'Nuclei'],
      },
      {
        title: 'Password Cracking & Wordlists',
        items: ['Hashcat', 'John the Ripper', 'Hydra', 'Crunch'],
      },
      {
        title: 'Forensics & Binary Analysis',
        items: ['Binwalk', 'Hexedit', 'Autopsy', 'Volatility', 'ExifTool', 'Steghide', 'Ghidra', 'IDA Pro', 'Radare2'],
      },
      {
        title: 'Active Directory & Post-Exploitation',
        items: ['BloodHound', 'SharpHound', 'Impacket', 'CrackMapExec', 'Responder', 'Rubeus', 'Mimikatz', 'LinPEAS / WinPEAS'],
      },
      {
        title: 'C2 & Adversary Simulation',
        items: ['Cobalt Strike', 'Sliver', 'Empire', 'MITRE Caldera'],
      },
      {
        title: 'Social Engineering & Phishing',
        items: ['Gophish', 'BeEF', 'Evilginx2'],
      },
      {
        title: 'Wireless Attacks',
        items: ['Reaver', 'Wifite'],
      },
      {
        title: 'Utility & Data Analysis',
        items: ['CyberChef', 'Gitleaks', 'TruffleHog'],
      },
      {
        title: 'SOC & Detection',
        items: ['Splunk', 'Wazuh'],
      },
    ],
  },
];
