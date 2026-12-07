export type CertificateId =
  | 'cert-codealpha'
  | 'cert-devstack'
  | 'cert-oscg-26'
  | 'cert-iit-kgp'
  | 'cert-gitgrade'
  | 'cert-wemakedevs'
  | 'cert-vibethon-2026';

export interface CertificateItem {
  id: CertificateId;
  category: 'Internship Certificate' | 'Hackathon Certificate' | 'Open-Source Certificate';
  title: string;
  issuer: string;
  period: string;
  /**
   * Drop your certificate image (.png, .jpg, .webp) or PDF (.pdf) inside /public/certificates/
   * and paste its path here, e.g. '/certificates/codealpha.png' or '/certificates/iit-kgp.pdf'.
   * Leave empty ('') to show the empty certificate frame placeholder.
   */
  fileUrl: string;
  /** Filename used when the visitor clicks Download */
  downloadFileName: string;
}

export const CERTIFICATES_DATA: Record<CertificateId, CertificateItem> = {
  'cert-codealpha': {
    id: 'cert-codealpha',
    category: 'Internship Certificate',
    title: 'C++ Development Intern',
    issuer: 'CodeAlpha · Remote',
    period: 'AUG 2025 — SEP 2025',
    fileUrl: '/certificates/CodeAlpha.png',
    downloadFileName: 'Sahil-Sawant-CodeAlpha-Internship-Certificate.png',
  },
  'cert-devstack': {
    id: 'cert-devstack',
    category: 'Internship Certificate',
    title: 'Python Application Developer Intern',
    issuer: 'Devstack Technologies · Remote',
    period: 'JUN 2026 — JUL 2026',
    fileUrl: '/certificates/Devstack.png',
    downloadFileName: 'Sahil-Sawant-Devstack-Internship-Certificate.png',
  },
  'cert-oscg-26': {
    id: 'cert-oscg-26',
    category: 'Open-Source Certificate',
    title: "Open Source Connect Global 2026 (OSCG'26)",
    issuer: 'Contributor',
    period: '2026',
    fileUrl: "/certificates/OSCG'26.png",
    downloadFileName: 'Sahil-Sawant-OSCG26-Certificate.png',
  },
  'cert-iit-kgp': {
    id: 'cert-iit-kgp',
    category: 'Hackathon Certificate',
    title: 'IIT Kharagpur Hackathon',
    issuer: 'Project: Backstory-Checker',
    period: 'Hackathon',
    fileUrl: '/certificates/IITK.png',
    downloadFileName: 'Sahil-Sawant-IIT-Kharagpur-Hackathon-Certificate.png',
  },
  'cert-gitgrade': {
    id: 'cert-gitgrade',
    category: 'Hackathon Certificate',
    title: 'GitGrade Hackathon 2025',
    issuer: 'Project: GitGrade',
    period: '2025',
    fileUrl: '/certificates/GitGrade.png',
    downloadFileName: 'Sahil-Sawant-GitGrade-Hackathon-2025-Certificate.png',
  },
  'cert-wemakedevs': {
    id: 'cert-wemakedevs',
    category: 'Hackathon Certificate',
    title: 'WeMakeDevs Hackathon 2025',
    issuer: 'Project: DisasterFlow',
    period: '2025',
    fileUrl: '/certificates/WeMakeDev.png',
    downloadFileName: 'Sahil-Sawant-WeMakeDevs-Hackathon-2025-Certificate.png',
  },
  'cert-vibethon-2026': {
    id: 'cert-vibethon-2026',
    category: 'Hackathon Certificate',
    title: 'VIBETHON 2026',
    issuer: 'DY Patil, Kolhapur · Project: VIBETHON AI Playground',
    period: '2026',
    fileUrl: '/certificates/cert-vibethon-2026.png',
    downloadFileName: 'Sahil-Sawant-VIBETHON-2026-Certificate.png',
  },
};

export function getCertificateById(id: CertificateId | null): CertificateItem | null {
  if (!id) return null;
  return CERTIFICATES_DATA[id] ?? null;
}
