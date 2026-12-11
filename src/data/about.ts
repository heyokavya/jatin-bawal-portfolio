export interface MilestoneItem {
  phase: string;
  status: 'completed' | 'active' | 'forthcoming';
  title: string;
  description: string;
}

export interface InterestCluster {
  label: string;
  items: string[];
}

export const ABOUT_CONTENT = {
  eyebrow: 'About Jatin Bawal',
  headline: 'A curious student of markets, businesses, and deliberate decisions.',
  introParagraphs: [
    'I am Jatin Bawal—an investor, trader, and aspiring business strategist currently immersed in understanding how financial markets and real-world businesses work.',
    'This space is not built to project arrival or claim expertise I am still earning. It exists as an honest digital home for how I think, what I am studying, and the questions I am trying to answer clearly.',
  ],
  backgroundTitle: 'Interests & Intellectual Curiosity',
  backgroundParagraphs: [
    'My attention naturally gravitates toward two interconnected arenas: the structured world of public markets—following NIFTY, NSE, and BSE—and the strategic mechanics behind enduring businesses.',
    'Outside screens and market hours, reading books remains my sharpest lever. Whether studying business history, capital allocation, or human decision-making, reading helps slow down reactive thinking and build context that outlasts daily market noise.',
  ],
  relationshipTitle: 'Relationship with Finance & Business',
  relationshipParagraphs: [
    'Finance, to me, is not a scoreboard of quick predictions. It is a lens for understanding how value is created, priced, and compounded—or destroyed when discipline slips.',
    'Similarly, business strategy is not abstract theory. It is the practical craft of choosing what a company will do, what it will refuse to do, and how it survives uncertainty.',
  ],
  learningTitle: 'The Learning Journey',
  learningParagraphs: [
    'I am early in my journey, and I treat that as an advantage. Learning in public—without exaggerating track records or borrowing borrowed conviction—forces intellectual honesty.',
    'Every note I publish and every framework I test is part of building independent judgement: observing closely, analysing patiently, and making decisions I can explain on paper.',
  ],
  philosophyQuote:
    'Clarity rarely comes from knowing everything. It comes from knowing what you are looking at, why it matters, and what you are willing to risk.',
};

export const INTEREST_CLUSTERS: InterestCluster[] = [
  {
    label: 'Markets',
    items: ['Stock Markets', 'NIFTY', 'NSE & BSE', 'Trading', 'Investing'],
  },
  {
    label: 'Business',
    items: ['Business Analysis', 'Business Strategies', 'Entrepreneurial Thinking'],
  },
  {
    label: 'Habits',
    items: ['Reading Books', 'Structured Note-Taking', 'Independent Observation'],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    phase: 'Foundation',
    status: 'completed',
    title: 'Establishing the Core Lens',
    description:
      'Committed to finance, stock markets, and business strategy as long-term areas of focused study—anchoring my approach around "I Observe. I Analyse. I Decide."',
  },
  {
    phase: 'Current Focus',
    status: 'active',
    title: 'Exploring NSE, BSE & NIFTY + Business Fundamentals',
    description:
      'Actively reading books, studying market behaviour, documenting observations, and building structured frameworks for analysing businesses and risk.',
  },
  {
    phase: 'In Progress',
    status: 'active',
    title: 'Launching This Digital Notebook',
    description:
      'Creating an open, uncluttered archive for selected explorations, notes, and lessons as they are earned through real study.',
  },
  {
    phase: 'Forthcoming',
    status: 'forthcoming',
    title: 'First Published Market & Business Breakdowns',
    description:
      'Gradually adding documented research notes, business model studies, and personal experiments to Selected Work as each study matures.',
  },
];
