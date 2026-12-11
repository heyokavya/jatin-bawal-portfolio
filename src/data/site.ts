export type SectionId = 'home' | 'about' | 'work' | 'notes' | 'connect';

export interface NavItem {
  id: SectionId;
  label: string;
  path: string;
}

export interface PhilosophyStep {
  number: string;
  title: string;
  headline: string;
  description: string;
  accent: 'red' | 'orange' | 'neutral';
}

export interface IdentityDomain {
  code: string;
  title: string;
  summary: string;
  tags: string[];
}

export const SITE_CONFIG = {
  fullName: 'Jatin Bawal',
  philosophy: 'I OBSERVE. I ANALYSE. I DECIDE.',
  philosophyParts: ['I OBSERVE.', 'I ANALYSE.', 'I DECIDE.'] as const,
  tagline: 'Investor · Trader · Business Strategist · Lifelong Learner',
  locationNote: 'Studying Indian Markets & Business Strategy',
  heroEyebrow: 'Personal Digital Identity & Notebook',
  heroLead:
    'Exploring financial markets, understanding businesses, and documenting the ideas and decisions that shape my journey.',
  heroSubnote:
    'Studying market structure across NIFTY, NSE, and BSE while building independent judgement through deliberate observation and analysis.',
  disclaimer:
    'Personal portfolio and research notebook of Jatin Bawal. Content reflects personal observations and ongoing learning—not financial advice, investment advisory, or trading signals.',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/#about' },
  { id: 'work', label: 'Selected Work', path: '/#work' },
  { id: 'notes', label: 'Thoughts & Notes', path: '/#notes' },
  { id: 'connect', label: 'Connect', path: '/#connect' },
];

export const PHILOSOPHY_STEPS: PhilosophyStep[] = [
  {
    number: '01',
    title: 'I OBSERVE',
    headline: 'Notice reality before forming an opinion.',
    description:
      'Every durable decision starts with patient observation—watching how businesses earn, how market participants react around NIFTY, NSE, and BSE cycles, and where incentives actually point.',
    accent: 'red',
  },
  {
    number: '02',
    title: 'I ANALYSE',
    headline: 'Separate structure from surface noise.',
    description:
      'Question assumptions, read primary numbers and annual reports, study competitive dynamics, and stress-test ideas against risk before committing attention or capital.',
    accent: 'orange',
  },
  {
    number: '03',
    title: 'I DECIDE',
    headline: 'Commit with clarity and own the outcome.',
    description:
      'Analysis without decision is passive trivia. When conviction and downside protection align, act deliberately—and record the reasoning so every outcome becomes a lesson.',
    accent: 'neutral',
  },
];

export const IDENTITY_DOMAINS: IdentityDomain[] = [
  {
    code: 'D—01',
    title: 'Markets & Indices',
    summary:
      'Studying price structure, liquidity behaviour, and macro participation across NIFTY, NSE, and BSE as an active student of market cycles.',
    tags: ['NIFTY', 'NSE', 'BSE', 'Market Structure'],
  },
  {
    code: 'D—02',
    title: 'Investing & Trading',
    summary:
      'Exploring both long-term business ownership and disciplined market participation—focusing on risk management, temperament, and repeatable process.',
    tags: ['Investing', 'Trading', 'Risk Discipline'],
  },
  {
    code: 'D—03',
    title: 'Business Analysis & Strategy',
    summary:
      'Breaking down how companies build durable economics, allocate capital, and defend market position across changing industry conditions.',
    tags: ['Business Models', 'Unit Economics', 'Strategy'],
  },
  {
    code: 'D—04',
    title: 'Reading & Synthesis',
    summary:
      'Building mental models through books on business history, capital allocation, behavioural psychology, and decision-making under uncertainty.',
    tags: ['Books', 'Mental Models', 'Writing'],
  },
];
