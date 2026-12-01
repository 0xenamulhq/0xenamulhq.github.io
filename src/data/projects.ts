// TODO: replace the placeholder GitHub and demo URLs.
// Leave `live` empty ('') to hide the Live Demo button on a card.
// Note: GitHub Pages and Netlify host static files only, so PHP / Java back-ends
// cannot run there. Link a recorded demo, a screenshot page, or a free PHP host.

export interface Project {
  name: string;
  summary: string;
  highlights: string[];
  tags: string[];
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    name: 'SecureVault',
    summary: 'Zero-knowledge password vault: secrets are encrypted in the browser, so the server only ever stores ciphertext.',
    highlights: [
      'Client-side AES-256-GCM encryption, so the server never sees plaintext.',
      'JWT authentication, TOTP two-factor login and account lockout.',
    ],
    tags: ['AES-256-GCM', 'Zero-knowledge', 'JWT', 'TOTP 2FA', 'Java', 'MySQL'],
    github: 'https://github.com/0xenamulhq/securevault', // TODO
    live: '', // TODO
  },
  {
    name: 'CodeForge',
    summary: 'Educational compiler that takes C, C++ and Java through one pipeline, with a web UI for trying code in the browser.',
    highlights: [
      'Lexer, parser, semantic analysis, three-address code and execution in one pipeline.',
      'Semantic checks catch type and scope errors before code generation.',
    ],
    tags: ['C/C++', 'Java', 'PHP', 'Compiler design'],
    github: 'https://github.com/0xenamulhq/codeforge', // TODO
    live: '', // TODO
  },
  {
    name: 'Moviemania',
    summary: 'Movie catalogue built with PHP and MySQL, then hardened against common web attacks.',
    highlights: [
      'CSRF tokens on state-changing forms.',
      'Passwords stored with bcrypt, never in plaintext.',
    ],
    tags: ['PHP', 'MySQL', 'CSRF protection', 'bcrypt'],
    github: 'https://github.com/0xenamulhq/moviemania', // TODO
    live: '', // TODO
  },
  {
    name: 'CTF-WRITE-UP',
    summary: 'Repository of lab and CTF write-ups, each with raw requests, payloads and the root cause.',
    highlights: [
      'Raw Burp Repeater requests and payloads for every step.',
      'Same runbook format throughout: mechanism, recon, exploit, source, fix.',
    ],
    tags: ['PortSwigger', 'TryHackMe', 'Markdown', 'Web'],
    github: 'https://github.com/0xenamulhq/CTF-WRITE-UP', // TODO
    live: '/writeups/', // internal link to the write-ups on this site
  },
];
