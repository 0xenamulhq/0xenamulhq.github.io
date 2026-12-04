// Which knowledge domains each career domain draws on. Used for cross-links on role and domain pages.
// This is guidance, not a requirement list: no role needs every domain.
export const CAREER_TO_KNOWLEDGE = {
  'offensive-security': ['b3-computer-networking', 'b2-linux-fundamentals', 'b5-web-technologies-and-web-security', 'b6-api-security', 'b7-penetration-testing-and-offensive-security', 'b8-windows-security-and-active-directory', 'b9-privilege-escalation'],
  'application-security': ['b4-programming-and-software-engineering', 'b5-web-technologies-and-web-security', 'b6-api-security', 'b14-containers-kubernetes-and-devsecops', 'b15-cryptography', 'b16-identity-and-access-management'],
  'vulnerability-research': ['b1-computer-and-it-fundamentals', 'b4-programming-and-software-engineering', 'b2-linux-fundamentals', 'b15-cryptography', 'b22-security-research-methodology'],
  'defensive-security': ['b3-computer-networking', 'b2-linux-fundamentals', 'b8-windows-security-and-active-directory', 'b11-soc-and-defensive-security', 'b12-digital-forensics-and-malware-analysis'],
  'cloud-security': ['b3-computer-networking', 'b13-cloud-security', 'b14-containers-kubernetes-and-devsecops', 'b16-identity-and-access-management'],
  'network-infrastructure-security': ['b3-computer-networking', 'b10-network-and-wireless-security', 'b8-windows-security-and-active-directory'],
  'malware-threat-intelligence': ['b1-computer-and-it-fundamentals', 'b11-soc-and-defensive-security', 'b12-digital-forensics-and-malware-analysis'],
  'digital-forensics': ['b1-computer-and-it-fundamentals', 'b2-linux-fundamentals', 'b8-windows-security-and-active-directory', 'b12-digital-forensics-and-malware-analysis'],
  'identity-access-management': ['b8-windows-security-and-active-directory', 'b15-cryptography', 'b16-identity-and-access-management'],
  'governance-risk-compliance': ['b18-governance-risk-and-compliance'],
  'ai-security': ['b4-programming-and-software-engineering', 'b5-web-technologies-and-web-security', 'b17-ai-and-machine-learning-security'],
  'specialized-security': ['b15-cryptography', 'b19-iot-embedded-and-hardware-security', 'b20-blockchain-and-smart-contract-security', 'b21-ics-ot-and-scada-security'],
};
