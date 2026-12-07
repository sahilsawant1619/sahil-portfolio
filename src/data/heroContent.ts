export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const HERO_CONTENT = {
  fullName: 'Sahil Sawant',
  firstName: 'Sahil',
  eyebrow: 'Aspiring Full-Stack Developer | AI Enthusiast',
  greetingPrefix: "Hi, I'm",
  roleLead: 'I am a',
  timezone: 'Asia/Kolkata',
  email: 'sahilsawant1619@gmail.com',
  resumeUrl: '/resume.html',
  /**
   * Supply a transparent-background PNG/WebP cutout portrait URL or path in /public
   * (e.g. '/assets/sahil-portrait.png') when available.
   */
  portraitUrl: '/assets/sahil-cutout.png',
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'fullstack', label: 'Full-Stack Development', href: '#door-fullstack' },
    { id: 'ai-ml', label: 'AI & Machine Learning', href: '#door-ai' },
    { id: 'cp', label: 'Competitive Programming', href: '#door-cp' },
    { id: 'hackathons', label: 'Hackathons & Open Source', href: '#door-hackathons' },
    { id: 'story', label: 'My story', href: '#story' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavItem[],
  roles: [
    'Aspiring Full-Stack Developer',
    'AI & ML Enthusiast',
    'Competitive Programmer',
    'Open-Source Builder',
  ],
  ctas: {
    primary: "Let's Connect",
    secondary: 'See my work',
    abilityCard: 'My ability card',
  },
  footer: {
    availability: 'OPEN TO OPPORTUNITIES',
    location: 'REMOTE-FIRST · KOLHAPUR, INDIA',
    scrollLabel: 'SCROLL TO EXPLORE',
  },
  socials: {
    github: 'https://github.com/sahilsawant1619',
    linkedin: 'https://linkedin.com/in/sahil-sawant-19970a337',
    leetcode: 'https://leetcode.com/u/a1ZFNJaz9X/',
    codeforces: 'https://codeforces.com/profile/sahilsawant1619',
    hackerrank: 'https://www.hackerrank.com/profile/sahilsawant1619',
  },
} as const;

export interface PreloaderPill {
  id: string;
  label: string;
  threshold: number;
  gradient: string;
  textColor: string;
  topRimColor: string;
}

export const PRELOADER_CONTENT = {
  brandName: 'Sahil Sawant',
  brandSuffix: 'Portfolio',
  disciplines: ['Full-Stack', 'AI/ML', 'CP', 'Open Source'],
  counterKicker: 'OPENING UP THE WORK',
  pills: [
    {
      id: 'name',
      label: 'Sahil Sawant',
      threshold: 7,
      gradient: 'linear-gradient(180deg, #2D2A2A 0%, #1E1B1B 48%, #141212 100%)',
      textColor: '#ECE8E3',
      topRimColor: 'rgba(255, 255, 255, 0.22)',
    },
    {
      id: 'fullstack',
      label: 'Full-Stack Development',
      threshold: 25,
      gradient: 'linear-gradient(180deg, #2E3D56 0%, #212E45 50%, #172235 100%)',
      textColor: '#E5EBF5',
      topRimColor: 'rgba(176, 202, 240, 0.26)',
    },
    {
      id: 'ai-ml',
      label: 'AI & Machine Learning',
      threshold: 44,
      gradient: 'linear-gradient(180deg, #57424D 0%, #45323C 50%, #34242D 100%)',
      textColor: '#F0E9ED',
      topRimColor: 'rgba(225, 194, 210, 0.24)',
    },
    {
      id: 'cp',
      label: 'Competitive Programming',
      threshold: 64,
      gradient: 'linear-gradient(180deg, #87927F 0%, #707B67 52%, #5C6654 100%)',
      textColor: '#F2F4EF',
      topRimColor: 'rgba(232, 240, 224, 0.3)',
    },
    {
      id: 'hackathons',
      label: 'Hackathons & Open Source',
      threshold: 82,
      gradient: 'linear-gradient(180deg, #B2633A 0%, #995029 52%, #7D3E1D 100%)',
      textColor: '#FBF2EB',
      topRimColor: 'rgba(255, 205, 174, 0.3)',
    },
  ] as readonly PreloaderPill[],
} as const;

