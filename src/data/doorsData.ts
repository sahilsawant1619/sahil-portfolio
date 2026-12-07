import { CertificateId } from './certificatesData';

export type DoorId =
  | 'door-fullstack'
  | 'door-ai'
  | 'door-cp'
  | 'door-hackathons';

export interface ProjectCardData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: readonly string[];
  liveUrl?: string;
  githubUrl?: string;
  primaryLinkLabel?: string;
  secondaryLinkLabel?: string;
  previewImage?: string;
  mockupVariant:
    | 'spendly'
    | 'gitgrade'
    | 'disasterflow'
    | 'devsnippet'
    | 'backstory'
    | 'pulsepoint'
    | 'farmers'
    | 'sqlregex'
    | 'leetcode'
    | 'codeforces'
    | 'hackerrank';
}

export interface HackathonEntry {
  id: string;
  eyebrow: string;
  title: string;
  projectTitle: string;
  description: string;
  tags: readonly string[];
  repoUrl?: string;
  certificateId?: CertificateId;
}

export interface ContributionEntry {
  id: string;
  eyebrow: string;
  title: string;
  role: string;
  period?: string;
  description: string;
  tags: readonly string[];
  certificateId?: CertificateId;
}

export interface DoorConfig {
  id: DoorId;
  navLabel: string;
  nameplateLines: readonly [string, string];
  title: string;
  subtitle: string;
  summary: string;
  capabilities: readonly string[];
  doorColor: string;
  doorColorDeep: string;
  doorSlatsLight: string;
  doorSlatsDark: string;
  haloColor: string;
  haloColorDark: string;
  cards?: readonly ProjectCardData[];
  hackathons?: readonly HackathonEntry[];
  contributions?: readonly ContributionEntry[];
}

export const DOORS_DATA: readonly DoorConfig[] = [
  {
    id: 'door-fullstack',
    navLabel: 'Full-Stack Development',
    nameplateLines: ['FULL-STACK', 'DEVELOPMENT'],
    title: 'Full-Stack Development',
    subtitle: 'WEB APPLICATIONS · PRODUCT ENGINEERING',
    summary:
      'Responsive web applications, backend API workflows, and developer tools engineered end to end from architecture to deployment.',
    capabilities: [
      'Responsive frontend development with React and JavaScript',
      'Backend integration and REST API workflows',
      'Authentication and user-specific data management',
      'Database design and application state handling',
      'Testing, deployment, and product iteration',
    ],
    doorColor: '#24324B',
    doorColorDeep: '#172236',
    doorSlatsLight: 'rgba(255, 255, 255, 0.045)',
    doorSlatsDark: 'rgba(6, 12, 24, 0.34)',
    haloColor: 'rgba(255, 252, 246, 0.68)',
    haloColorDark: 'rgba(62, 90, 138, 0.22)',
    cards: [
      {
        id: 'spendly',
        eyebrow: 'FULL-STACK WEB APP',
        title: 'Spendly — Daily Expense Tracker',
        subtitle: 'Personal finance dashboard · Live web app',
        description:
          'A personal expense-tracking application with transaction management, dashboard analytics, charts, and account settings. Uses Firebase Authentication and Firestore with per-user security rules.',
        tags: ['React', 'Firebase', 'Firestore', 'Analytics'],
        liveUrl: 'https://spendly-six-xi.vercel.app',
        githubUrl: 'https://github.com/sahilsawant1619/Spendly.git',
        primaryLinkLabel: 'Visit live site',
        secondaryLinkLabel: 'GitHub repo',
        previewImage: '',
        mockupVariant: 'spendly',
      },
      {
        id: 'gitgrade',
        eyebrow: 'DEVELOPER TOOL',
        title: 'GitGrade — GitHub Repository Analyzer',
        subtitle: 'GitGrade Hackathon 2025 · Built in 3 hours',
        description:
          'An AI-assisted repository analysis tool that uses the GitHub REST API to assess repository health and code quality. Built within a three-hour hackathon deadline.',
        tags: ['GitHub REST API', 'JavaScript', 'AI'],
        githubUrl: 'https://github.com/sahilsawant1619/GitGrade.git',
        primaryLinkLabel: 'View on GitHub',
        previewImage: '',
        mockupVariant: 'gitgrade',
      },
      {
        id: 'disasterflow',
        eyebrow: 'BACKEND WORKFLOW TOOL',
        title: 'DisasterFlow',
        subtitle: 'WeMakeDevs Hackathon 2025 · Workflow automation',
        description:
          'A backend-focused AI tool built around workflow automation and API testing, using the Motia framework and Node.js.',
        tags: ['Motia', 'Node.js', 'Postman', 'AI'],
        githubUrl: 'https://github.com/sahilsawant1619/disasterflow-backend.git',
        primaryLinkLabel: 'View on GitHub',
        previewImage: '',
        mockupVariant: 'disasterflow',
      },
      {
        id: 'devsnippet',
        eyebrow: 'DEVELOPER PRODUCTIVITY APP',
        title: 'DevSnippet — Smart Code & Prompt Vault',
        subtitle: 'Code snippet and AI prompt manager · Live web app',
        description:
          'A dark-mode developer vault for saving, organizing, and instantly copying reusable code snippets and AI prompts. Supports language filtering, instant keyboard search, syntax highlighting, and one-click JSON backup export and import via LocalStorage.',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
        liveUrl: 'https://dev-snippet-sepia.vercel.app/',
        githubUrl: 'https://github.com/sahilsawant1619/DevSnippet.git',
        primaryLinkLabel: 'Visit live site',
        secondaryLinkLabel: 'GitHub repo',
        previewImage: '',
        mockupVariant: 'devsnippet',
      },
    ],
  },
  {
    id: 'door-ai',
    navLabel: 'AI & Machine Learning',
    nameplateLines: ['AI & MACHINE', 'LEARNING'],
    title: 'AI & Machine Learning',
    subtitle: 'INTELLIGENT SYSTEMS · AI-POWERED APPLICATIONS',
    summary:
      'Practical AI prototypes and multi-stage pipelines combining LLM APIs, natural language processing, speech-to-text, and computer vision.',
    capabilities: [
      'Integrating LLM and generative AI APIs',
      'Natural language processing and text analysis',
      'Speech-to-text and audio processing workflows',
      'Computer vision and media-processing pipelines',
      'Building practical AI prototypes and user-facing tools',
    ],
    doorColor: '#48353F',
    doorColorDeep: '#32222B',
    doorSlatsLight: 'rgba(255, 240, 248, 0.045)',
    doorSlatsDark: 'rgba(18, 8, 14, 0.34)',
    haloColor: 'rgba(255, 250, 248, 0.68)',
    haloColorDark: 'rgba(116, 76, 98, 0.22)',
    cards: [
      {
        id: 'backstory-checker',
        eyebrow: 'AI CONSISTENCY ENGINE',
        title: 'Backstory-Checker',
        subtitle: 'IIT Kharagpur Hackathon · Long-form narrative engine',
        description:
          'An AI consistency engine for long-form narratives. It analyzes narratives of 500+ pages, detects logical plot holes, and retrieves supporting source-text evidence in an “Evidence Dossier”.',
        tags: ['Pathway', 'Python', 'NLP', 'Gemini API'],
        githubUrl:
          'https://github.com/sahilsawant1619/backstory-consistency-checker.git',
        primaryLinkLabel: 'View on GitHub',
        previewImage: '',
        mockupVariant: 'backstory',
      },
      {
        id: 'pulsepoint-ai',
        eyebrow: 'AI VIDEO-TO-SHORTS PIPELINE',
        title: 'PulsePoint AI',
        subtitle: 'ByteSize Sage AI Hackathon · 6-hour build',
        description:
          'A video repurposing pipeline combining Whisper speech-to-text, Librosa audio analysis, MediaPipe face tracking and auto-cropping, and MoviePy editing to generate short-form clips.',
        tags: ['Whisper', 'Librosa', 'MediaPipe', 'MoviePy'],
        githubUrl: 'https://github.com/sahilsawant1619/pulsepoint-ai.git',
        primaryLinkLabel: 'View on GitHub',
        previewImage: '',
        mockupVariant: 'pulsepoint',
      },
      {
        id: 'ai-for-farmers',
        eyebrow: 'AI-POWERED AGRICULTURE',
        title: 'AI for Farmers',
        subtitle: 'Multilingual vision & advisory · English, Hindi, Marathi',
        description:
          'A Streamlit application that uses YOLOv8 for plant-disease detection and provides AI-based farming advice. Supports image or video-frame input, confidence labels, history, and advice in English, Hindi, and Marathi.',
        tags: ['Python', 'Streamlit', 'YOLOv8', 'SQLite', 'Groq/Gemini APIs'],
        githubUrl: 'https://github.com/sahilsawant1619/AI-for-Farmers.git',
        primaryLinkLabel: 'View on GitHub',
        previewImage: '',
        mockupVariant: 'farmers',
      },
      {
        id: 'sql-regex-whisperer',
        eyebrow: 'AI DEVELOPER UTILITY',
        title: 'SQL & Regex Whisperer — Natural Language to Query',
        subtitle: 'Natural language to SQL & Regex synthesizer · Live web app',
        description:
          'A minimalist developer utility that translates plain English or Hindi prompts into production-ready SQL queries and Regex patterns. Features multi-dialect support, structured clause-by-clause explanations, and a real-time interactive Regex testing sandbox.',
        tags: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
        liveUrl: 'https://sql-regex-whisperer-five.vercel.app',
        githubUrl: 'https://github.com/sahilsawant1619/SQL-Regex-Whisperer.git',
        primaryLinkLabel: 'Visit live site',
        secondaryLinkLabel: 'GitHub repo',
        previewImage: '',
        mockupVariant: 'sqlregex',
      },
    ],
  },
  {
    id: 'door-cp',
    navLabel: 'Competitive Programming',
    nameplateLines: ['COMPETITIVE', 'PROGRAMMING'],
    title: 'Competitive Programming',
    subtitle: 'DATA STRUCTURES · ALGORITHMS · PROBLEM SOLVING',
    summary:
      'Consistent algorithmic problem solving, complexity-aware implementations, and Java-focused coding practice across major competitive programming platforms.',
    capabilities: [
      'Data structures and algorithmic problem solving',
      'Java-based coding practice',
      'Logical reasoning and implementation',
      'Complexity-aware solution development',
      'Consistent practice across coding platforms',
    ],
    doorColor: '#75806C',
    doorColorDeep: '#596351',
    doorSlatsLight: 'rgba(255, 255, 245, 0.065)',
    doorSlatsDark: 'rgba(22, 28, 18, 0.25)',
    haloColor: 'rgba(255, 253, 248, 0.72)',
    haloColorDark: 'rgba(128, 146, 114, 0.2)',
    cards: [
      {
        id: 'leetcode',
        eyebrow: 'PLATFORM HIGHLIGHT · PROFILE',
        title: 'LeetCode',
        subtitle: '220+ problems solved · Data Structures & Algorithms',
        description:
          'Consistent problem-solving practice covering arrays, trees, graphs, dynamic programming, and complexity-aware algorithmic solutions primarily in Java.',
        tags: ['220+ Problems Solved', 'Java', 'Data Structures', 'Algorithms'],
        liveUrl: 'https://leetcode.com/u/a1ZFNJaz9X/',
        primaryLinkLabel: 'View LeetCode profile',
        mockupVariant: 'leetcode',
      },
      {
        id: 'codeforces',
        eyebrow: 'PLATFORM HIGHLIGHT · PROFILE',
        title: 'Codeforces',
        subtitle: '50+ problems solved · Algorithmic problem solving',
        description:
          'Logical reasoning and algorithmic implementation practice across timed problem sets and structured competitive programming challenges.',
        tags: ['50+ Problems Solved', 'Algorithms', 'Logical Implementation'],
        liveUrl: 'https://codeforces.com/profile/sahilsawant1619',
        primaryLinkLabel: 'View Codeforces profile',
        mockupVariant: 'codeforces',
      },
      {
        id: 'hackerrank',
        eyebrow: 'PLATFORM HIGHLIGHT · BADGES',
        title: 'HackerRank',
        subtitle: 'Java Silver · Python Bronze',
        description:
          'Verified skill-track proficiency earned through structured Java and Python problem-solving challenges.',
        tags: ['Java Silver', 'Python Bronze', 'Problem Solving'],
        liveUrl: 'https://www.hackerrank.com/profile/sahilsawant1619',
        primaryLinkLabel: 'View HackerRank profile',
        mockupVariant: 'hackerrank',
      },
    ],
  },
  {
    id: 'door-hackathons',
    navLabel: 'Hackathons & Open Source',
    nameplateLines: ['HACKATHONS &', 'OPEN SOURCE'],
    title: 'Hackathons & Open Source',
    subtitle: 'RAPID PROTOTYPING · COLLABORATION · BUILDING IN PUBLIC',
    summary:
      'Time-boxed hackathon builds engineered under tight deadlines alongside collaborative open-source and campus technical community contributions.',
    capabilities: [
      'Rapid prototyping under time constraints',
      'Team collaboration and version control',
      'Problem analysis and solution design',
      'API integration and AI-assisted development',
      'Open-source and campus technical contributions',
    ],
    doorColor: '#98502A',
    doorColorDeep: '#763B1C',
    doorSlatsLight: 'rgba(255, 232, 206, 0.06)',
    doorSlatsDark: 'rgba(42, 16, 4, 0.30)',
    haloColor: 'rgba(255, 250, 245, 0.72)',
    haloColorDark: 'rgba(176, 98, 52, 0.22)',
    hackathons: [
      {
        id: 'iit-kgp',
        eyebrow: 'HACKATHON',
        title: 'IIT Kharagpur Hackathon',
        projectTitle: 'Backstory-Checker',
        description:
          'Built Backstory-Checker, an AI consistency engine for long-form narratives that analyzes 500+ page stories and retrieves supporting evidence.',
        tags: ['Pathway', 'Python', 'NLP', 'Gemini API'],
        repoUrl:
          'https://github.com/sahilsawant1619/backstory-consistency-checker.git',
        certificateId: 'cert-iit-kgp',
      },
      {
        id: 'gitgrade-hack',
        eyebrow: 'HACKATHON',
        title: 'GitGrade Hackathon 2025',
        projectTitle: 'GitGrade',
        description:
          'Built GitGrade, a GitHub repository analyzer using the GitHub REST API, within a three-hour hackathon deadline.',
        tags: ['GitHub REST API', 'JavaScript', 'AI'],
        repoUrl: 'https://github.com/sahilsawant1619/GitGrade.git',
        certificateId: 'cert-gitgrade',
      },
      {
        id: 'wemakedevs-hack',
        eyebrow: 'HACKATHON',
        title: 'WeMakeDevs Hackathon 2025',
        projectTitle: 'DisasterFlow',
        description:
          'Worked on DisasterFlow, a backend AI workflow tool focused on automation and API testing using Motia and Node.js.',
        tags: ['Motia', 'Node.js', 'Postman', 'AI'],
        repoUrl: 'https://github.com/sahilsawant1619/disasterflow-backend.git',
        certificateId: 'cert-wemakedevs',
      },
      {
        id: 'bytesize-hack',
        eyebrow: 'HACKATHON',
        title: 'ByteSize Sage AI Hackathon',
        projectTitle: 'PulsePoint AI',
        description:
          'Built PulsePoint AI, a video-to-shorts pipeline combining Whisper, Librosa, MediaPipe, and MoviePy, during a six-hour hackathon.',
        tags: ['Whisper', 'Librosa', 'MediaPipe', 'MoviePy'],
        repoUrl: 'https://github.com/sahilsawant1619/pulsepoint-ai.git',
      },
      {
        id: 'vibethon-2026',
        eyebrow: 'HACKATHON',
        title: 'VIBETHON 2026',
        projectTitle: 'VIBETHON AI Playground',
        description:
          'AI-powered hackathon at DY Patil, Kolhapur. Built VIBETHON AI Playground, an AI/ML playground featuring concepts such as chatbots, coding mini-games, and quizzes.',
        tags: ['AI / ML Playground', 'Chatbots', 'Coding Mini-Games', 'Quizzes'],
        repoUrl: 'https://github.com/sahilsawant1619/vibethon-DevDuo-t109.git',
        certificateId: 'cert-vibethon-2026',
      },
    ],
    contributions: [
      {
        id: 'oscg-26',
        eyebrow: 'OPEN SOURCE · 2026',
        title: "Open Source Connect Global 2026 (OSCG'26)",
        role: 'Contributor',
        period: '2026',
        description:
          'Contributed to open-source tasks, collaborated with contributors, and worked with version control on real-world projects.',
        tags: ['Open Source', 'Git & GitHub', 'Collaboration'],
        certificateId: 'cert-oscg-26',
      },
      {
        id: 'tlug-tkiet',
        eyebrow: 'CAMPUS TECHNICAL COMMUNITY',
        title: 'T-LUG (TKIET Linux User Group)',
        role: 'Technical Team Member',
        period: 'Sep 2025 – Aug 2026',
        description:
          'Supported technical activities, workshops, hands-on sessions, and campus open-source learning initiatives.',
        tags: ['Linux', 'Workshops', 'Campus Open Source'],
      },
    ],
  },
] as const;

export function getDoorById(id: DoorId): DoorConfig {
  return DOORS_DATA.find((d) => d.id === id) ?? DOORS_DATA[0];
}
