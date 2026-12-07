import { CertificateId } from './certificatesData';

export interface TimelineMilestone {
  id: string;
  indexLabel: string;
  year: string;
  dateRange: string;
  role: string;
  organization: string;
  highlights: string[];
  certificateId?: CertificateId;
  accentDot: 'emerald' | 'ink';
  /** Ambient radial glows sampled directly from reference video frames (Light mode) */
  topLeftGlowLight: string;
  bottomRightGlowLight: string;
  /** Calibrated subtle ambient glows for Dark mode */
  topLeftGlowDark: string;
  bottomRightGlowDark: string;
}

/**
 * Sahil Sawant's exact 5-milestone sequence from USER_CONTENT_TEMPLATE.md.
 * Order is intentionally preserved exactly as supplied.
 */
export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'milestone-01',
    indexLabel: '01',
    year: '2025',
    dateRange: 'AUG 2025 — SEP 2025',
    role: 'C++ Development Intern',
    organization: 'CodeAlpha · Remote',
    highlights: [
      'Developed modular Login Registration System and CGPA Calculator using C++ and object-oriented programming.',
      'Implemented file handling, input validation, and structured program logic with clean debugging workflows in VS Code.',
    ],
    certificateId: 'cert-codealpha',
    accentDot: 'emerald',
    topLeftGlowLight: 'rgba(235, 166, 124, 0.72)',
    bottomRightGlowLight: 'rgba(172, 189, 226, 0.72)',
    topLeftGlowDark: 'rgba(196, 118, 76, 0.26)',
    bottomRightGlowDark: 'rgba(104, 128, 186, 0.24)',
  },
  {
    id: 'milestone-02',
    indexLabel: '02',
    year: '2026',
    dateRange: 'JUN 2026 — JUL 2026',
    role: 'Python Application Developer Intern',
    organization: 'Devstack Technologies · Remote',
    highlights: [
      'Worked on Python application and software development tasks.',
      'Focused on writing clean, modular Python programs with strong emphasis on debugging, edge-case testing, and Git version control.',
    ],
    certificateId: 'cert-devstack',
    accentDot: 'ink',
    topLeftGlowLight: 'rgba(232, 164, 134, 0.66)',
    bottomRightGlowLight: 'rgba(176, 192, 224, 0.68)',
    topLeftGlowDark: 'rgba(186, 112, 86, 0.24)',
    bottomRightGlowDark: 'rgba(112, 136, 184, 0.22)',
  },
  {
    id: 'milestone-03',
    indexLabel: '03',
    year: '2025',
    dateRange: 'SEP 2025 — AUG 2026',
    role: 'Technical Team Member',
    organization: 'T-LUG · TKIET',
    highlights: [
      'Supported technical activities, workshops, and hands-on learning sessions.',
      'Contributed to campus technical learning and open-source activities.',
    ],
    accentDot: 'ink',
    topLeftGlowLight: 'rgba(184, 206, 174, 0.70)',
    bottomRightGlowLight: 'rgba(222, 194, 206, 0.68)',
    topLeftGlowDark: 'rgba(112, 146, 102, 0.24)',
    bottomRightGlowDark: 'rgba(164, 118, 134, 0.22)',
  },
  {
    id: 'milestone-04',
    indexLabel: '04',
    year: '2026',
    dateRange: '2026',
    role: 'Open-Source Contributor',
    organization: "Open Source Connect Global (OSCG'26)",
    highlights: [
      'Contributed to open-source tasks and collaborative development.',
      'Practiced version control and worked on real-world project contributions.',
    ],
    certificateId: 'cert-oscg-26',
    accentDot: 'ink',
    topLeftGlowLight: 'rgba(218, 194, 204, 0.68)',
    bottomRightGlowLight: 'rgba(232, 200, 182, 0.66)',
    topLeftGlowDark: 'rgba(148, 116, 134, 0.23)',
    bottomRightGlowDark: 'rgba(174, 128, 96, 0.22)',
  },
  {
    id: 'milestone-05',
    indexLabel: '05',
    year: '2024',
    dateRange: '2024 — 2028',
    role: 'B.Tech, Computer Science',
    organization: 'Shivaji University, Kolhapur, Maharashtra',
    highlights: [
      'First-year CGPA: 8.71; second-year CGPA: 8.35.',
      'Relevant coursework: Data Structures, Algorithms, Software Methodology, Computer Architecture, Database, Introduction to Data Analytics.',
    ],
    accentDot: 'ink',
    topLeftGlowLight: 'rgba(235, 206, 140, 0.76)',
    bottomRightGlowLight: 'rgba(216, 182, 172, 0.66)',
    topLeftGlowDark: 'rgba(188, 152, 76, 0.26)',
    bottomRightGlowDark: 'rgba(162, 106, 88, 0.22)',
  },
];
