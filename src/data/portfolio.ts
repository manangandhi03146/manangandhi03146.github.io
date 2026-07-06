// Central portfolio content. Edit this file to update the site's text,
// links, experience, projects, and skills — no component changes needed.

export const hero = {
  nameLine: 'Manan Gandhi',
  roleLine: 'Software • AI • Data',
  baseImage:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85',
  revealImage:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85',
  bottomLeftText:
    'Rutgers Computer Science student building practical software across AI automation, data engineering, dashboards, and full-stack telemetry applications.',
  bottomRightText:
    'I build tools that turn messy data, real-world workflows, and sensor-driven systems into clean, useful software experiences.',
  ctaLabel: 'View Projects',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const resumeHref = '/Manan_Gandhi_Resume.pdf';

export const about = {
  paragraphs: [
    'I am a Computer Science student at Rutgers University with a minor in Business Administration, focused on software engineering, AI automation, data engineering, and practical full-stack applications.',
    'My recent work spans AI-driven workflow automation, ETL and data-cleaning pipelines, live dashboards, and a privacy-first motorcycle telemetry app built for iOS. I care about shipping software that handles real-world data reliably and stays easy to maintain.',
  ],
  focusAreas: [
    'Software Engineering',
    'AI Automation',
    'Data Engineering',
    'Full-Stack Development',
  ],
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'AI Automation Externship',
    company: 'Wayfair',
    location: 'Remote',
    period: 'Jan. 2026 – Apr. 2026',
    points: [
      'Designed and deployed 4+ AI-driven workflows in n8n, automating trend discovery, competitor monitoring, and content generation.',
      'Integrated 3+ data sources — including Amazon, Wayfair, and social APIs — processing 100+ products per run into structured insights.',
      'Analyzed 500+ product listings and 100+ social/media signals to surface trends.',
      'Built a live-updating Google Sheets dashboard tracking 10+ key metrics.',
      'Reduced manual analysis time by 8–10 hours per week.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'OzaIntel',
    location: 'Iselin, NJ',
    period: 'Jun. 2025 – Sep. 2025',
    points: [
      'Built a Python/Pandas ETL pipeline integrating the USPS Address API with OAuth2, DPV parsing, and fallback validation — standardizing 40,000+ records and improving deliverable address coverage by 50%.',
      'Created a no-match recovery workflow using JSON rules and LLM-assisted suggestions, resolving 70% of failed matches.',
      'Built automated data-quality tooling across 150+ CSVs, generating HTML QA reports and an interactive DataTables.js explorer.',
      'Implemented phone-number normalization and validation for 50,000+ numbers, auto-flagging 2,000+ invalid entries.',
    ],
  },
];

export interface ProjectItem {
  title: string;
  tech: string[];
  description: string;
  highlights: string[];
}

export const projects: ProjectItem[] = [
  {
    title: 'RaceLine: Motorcycle Telemetry',
    tech: ['Swift', 'SwiftUI', 'Supabase', 'Next.js'],
    description:
      'A privacy-first iOS motorcycle ride tracking app that records GPS, speed, altitude, lean angle, and motion telemetry at configurable sampling rates up to 50Hz using CoreLocation, CoreMotion, and SwiftUI.',
    highlights: [
      'Asynchronous telemetry pipeline with JSONL ride data export and GPS jump filtering over 250 meters.',
      'Distance, speed, elevation, lean, acceleration, and braking metrics.',
      'Offline-first ride, garage, and maintenance management with local JSON storage, photos, notes, tags, bike-to-ride associations, maintenance reminders, and GPX ride imports.',
      'Supabase Auth, PostgreSQL, Storage, and row-level security.',
      'Optional cloud sync with private media storage, summary-only or full telemetry uploads, and a Next.js dashboard.',
    ],
  },
  {
    title: 'Ride Telemetry Analyzer',
    tech: ['Python', 'JavaScript', 'HTML/CSS', 'Git'],
    description:
      'A ride analysis tool that parses GPX files and app-exported JSONL telemetry logs to compute distance, duration, elevation, speed, lean-angle, acceleration, and braking metrics.',
    highlights: [
      'Interactive HTML ride report with drag-and-drop uploads.',
      'Multi-ride comparison and downloadable reports.',
      'Inline SVG charts.',
      'Riding-style classifier for Smooth, Spirited, Aggressive, and Track Mode sessions.',
    ],
  },
];

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'C/C++', 'HTML/CSS', 'Swift', 'SwiftUI', 'SQL', 'JavaScript'],
  },
  {
    title: 'Libraries / Tools',
    skills: [
      'Pandas',
      'NumPy',
      'Hugging Face',
      'n8n',
      'Google Gemini API',
      'jQuery DataTables',
      'Git',
      'Linux',
      'Postman',
    ],
  },
  {
    title: 'Systems / Domains',
    skills: [
      'REST APIs',
      'OAuth2',
      'Data Cleaning',
      'ETL',
      'AI Agents',
      'Prompt Engineering',
      'Dashboarding',
      'Epic',
    ],
  },
];

export const education = {
  school: 'Rutgers University',
  degree: 'B.S. in Computer Science, Minor in Business Administration',
  graduation: 'Expected Graduation: May 2028',
};

export const contact = {
  email: 'mananpgandhi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/manan-gandhi0/',
  github: 'https://github.com/manangandhi03146',
};
