// ---------------------------------------------------------------------------
// Everything personal lives in src/data/*.ts so you never have to touch a
// component to update your portfolio. Search for TODO to find placeholders.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Enamul',
  handle: '0xenamulhq', // shown in the hero terminal prompt
  logo: '0xenamulhq', // shown in the nav logo (top left)
  host: 'kali', // terminal prompt host: 0xenamulhq@kali
  title: 'Enamul | Cybersecurity Practitioner',
  description:
    'Portfolio of Enamul: web application pentesting, SOC operations, write-ups and a Markdown security knowledge base.',

  headline: {
    primary: 'Cybersecurity Practitioner',
    secondary: 'Web App Pentesting & SOC Operations',
  },

  bio: 'Fourth-year CSE student at Metropolitan University. I enumerate by hand, chain low-impact bugs into real impact, confirm the root cause in source code, and write the fix up so a developer can ship it.',

  greeting: 'Hello, world. I break web apps on purpose, then write the fix.',

  // TODO: replace with your real email address
  email: 'enamulhaque212366@gmail.com',

  // File in /public. A copy of private/cv/CV.pdf: after `npm run cv`, copy CV.pdf here as resume.pdf to update the site.
  resume: 'resume.pdf',

  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/0xenamulhq', icon: 'github' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/enamul-haque0/', icon: 'linkedin' },
    { id: 'tryhackme', label: 'TryHackMe', href: 'https://tryhackme.com/p/enamulhaque212366github', icon: 'shield' },
    { id: 'hackthebox', label: 'HackTheBox', href: 'https://app.hackthebox.com/users/2388323', icon: 'cube' },
    { id: 'codeforces', label: 'Codeforces', href: 'https://codeforces.com/profile/Enamul_The_Parasite', icon: 'chart' },
    { id: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/enamulhaque0448/', icon: 'code' },
  ],

  quote: 'Break it to understand it. Document it so it stays fixed.',

  // Hash links point at sections on the home page; the others are pages.
  // admin: true items only appear in the admin view.
  nav: [
    { label: 'Home', href: '/#home', section: 'home', admin: false },
    { label: 'Projects', href: '/#projects', section: 'projects', admin: false },
    { label: 'Write-Ups', href: '/writeups/', section: 'writeups', admin: false },
    { label: 'Knowledge Base', href: '/knowledge-base/', section: 'knowledge-base', admin: false },
    { label: 'Skills', href: '/#skills', section: 'skills', admin: false },
    { label: 'Methodology', href: '/#methodology', section: 'methodology', admin: false },
    { label: 'Explore', href: '/explore/', section: 'explore', admin: false },
    { label: 'Resources', href: '/resources/', section: 'resources', admin: false },
    { label: 'Admin', href: '/admin/', section: 'admin', admin: true },
  ],
} as const;
