// TODO: replace every "Mon YYYY" date and fill in each verifyUrl.
// A card with an empty verifyUrl shows "Verify link pending" instead of a button.

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  status: 'completed' | 'in-progress';
  verifyUrl: string;
  /** Optional: domains the course covered, shown as small tags on the card. */
  covers?: string[];
}

export const certifications: Certification[] = [
  {
    title: 'Cisco Certified Network Associate (CCNA)',
    issuer: 'Cisco',
    date: 'Mon YYYY', // TODO
    status: 'completed',
    verifyUrl: '', // TODO
  },
  {
    title: 'Cybersecurity & Ethical Hacking',
    issuer: 'Cyber Bangla',
    date: 'Nov 2026',
    status: 'completed',
    verifyUrl: '', // TODO: the certificate QR code holds only text (name, student ID, date), not a link
    // Taken from the certificate text.
    covers: [
      'Kali Linux',
      'Cryptography',
      'Steganography',
      'OSINT',
      'Networking',
      'Website Ethical Hacking',
      'Digital Forensics',
      'SOC',
      'Malware Attacks',
      'AI in Cyber Security',
    ],
  },
  {
    title: 'Jr Penetration Tester',
    issuer: 'TryHackMe',
    date: 'Mon YYYY', // TODO
    status: 'completed',
    verifyUrl: '', // TODO
  },
  {
    title: 'SOC Level 1',
    issuer: 'TryHackMe',
    date: 'Mon YYYY', // TODO
    status: 'completed',
    verifyUrl: '', // TODO
  },
  {
    title: 'Web Application Pentester Level 1 (WEB1)',
    issuer: 'TryHackMe',
    date: 'In progress',
    status: 'in-progress',
    verifyUrl: '',
  },
];
