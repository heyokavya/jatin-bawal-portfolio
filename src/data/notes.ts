export type NoteCategory =
  | 'Market Notes'
  | 'Business Perspectives'
  | 'Lessons & Experiences'
  | 'Personal Principles';

export interface NoteArticle {
  slug: string;
  index: string;
  title: string;
  category: NoteCategory;
  publishedLabel: string;
  readingTime: string;
  excerpt: string;
  takeaway: string;
  sections: Array<{
    heading?: string;
    paragraphs: string[];
  }>;
  featured?: boolean;
}

export const NOTE_CATEGORIES: Array<'All' | NoteCategory> = [
  'All',
  'Market Notes',
  'Business Perspectives',
  'Lessons & Experiences',
  'Personal Principles',
];

/**
 * Editable Thoughts & Notes entries.
 * Add new articles to this array to publish them automatically in the archive and reader.
 */
export const NOTES_ARTICLES: NoteArticle[] = [
  {
    slug: 'observe-analyse-decide',
    index: 'N—01',
    title: 'I Observe. I Analyse. I Decide.',
    category: 'Personal Principles',
    publishedLabel: 'Foundational Note',
    readingTime: '3 min read',
    excerpt:
      'Why separating observation from judgement—and judgement from action—matters when studying markets and building conviction.',
    takeaway:
      'Most unforced errors happen when we jump straight from a headline to a decision, skipping patient observation and honest analysis.',
    featured: true,
    sections: [
      {
        paragraphs: [
          'It is surprisingly easy to mistake reaction for thinking. In markets and business, information arrives faster than context. Without a deliberate filter, every price move feels urgent and every opinion sounds convincing.',
          'The sequence I try to hold myself to is simple: Observe first. Analyse second. Decide last.',
        ],
      },
      {
        heading: '01 / Observation without premature labels',
        paragraphs: [
          'Observation means looking at what is actually happening before deciding what it ought to mean. Whether watching index behaviour on the NSE and BSE or reading how a company treats its customers, jumping to conclusions too early blinds you to nuance.',
        ],
      },
      {
        heading: '02 / Analysis as friction against impulse',
        paragraphs: [
          'Analysis slows the mind down on purpose. It asks what the underlying drivers are, what could prove a thesis wrong, and whether an idea survives simple arithmetic. Good analysis does not eliminate uncertainty—it clarifies what kind of uncertainty you are dealing with.',
        ],
      },
      {
        heading: '03 / Decision as ownership',
        paragraphs: [
          'Eventually, thinking has to meet reality. Deciding means choosing a course of action—or deliberately choosing to pass—and recording the reason clearly enough that future-you cannot rewrite history.',
        ],
      },
    ],
  },
  {
    slug: 'learning-markets-without-shortcuts',
    index: 'N—02',
    title: 'Approaching NIFTY, NSE & BSE as a Student First',
    category: 'Market Notes',
    publishedLabel: 'Initial Reflection',
    readingTime: '4 min read',
    excerpt:
      'Notes on resisting prediction culture and focusing instead on market structure, liquidity, and risk discipline while learning.',
    takeaway:
      'A learner’s edge is not predicting tomorrow’s level—it is building patience, tracking behaviour carefully, and respecting downside first.',
    featured: true,
    sections: [
      {
        paragraphs: [
          'Anyone spending time around Indian stock markets quickly notices how loud commentary can get. Every session brings confident forecasts around NIFTY, sector narratives, and short-term calls.',
          'When you are actively learning, the temptation is to borrow certainty from louder voices. Yet borrowed conviction rarely survives the first unexpected drawdown.',
        ],
      },
      {
        heading: 'Studying structure over noise',
        paragraphs: [
          'Instead of chasing constant predictions, I am focusing on understanding market mechanics: how breadth shifts, how liquidity concentrates across NSE and BSE segments, and how different market environments reward or punish specific behaviours.',
        ],
      },
      {
        heading: 'Process before outcome',
        paragraphs: [
          'Early on, protecting curiosity and capital matters more than looking clever. Writing observations down forces clarity: what did I actually see, what risk was present, and what did the market teach me regardless of the outcome?',
        ],
      },
    ],
  },
  {
    slug: 'what-makes-a-business-worth-studying',
    index: 'N—03',
    title: 'What Makes a Business Worth Studying Closely',
    category: 'Business Perspectives',
    publishedLabel: 'Initial Reflection',
    readingTime: '4 min read',
    excerpt:
      'Looking past surface growth stories to examine unit economics, strategic trade-offs, and management clarity.',
    takeaway:
      'Revenue growth gets attention, but business quality reveals itself in capital efficiency, customer retention, and deliberate strategic focus.',
    featured: true,
    sections: [
      {
        paragraphs: [
          'A compelling story can attract capital for a quarter, or even a few years, but durable businesses are built on quieter foundations. When I study a company or business idea, I try to strip away buzzwords and ask basic questions.',
        ],
      },
      {
        heading: 'Three questions that clarify almost any business',
        paragraphs: [
          'First: why does the customer choose this business instead of the next-best alternative—and would they notice if it disappeared? Second: does growth require proportionally more capital every year, or does scale improve underlying economics? Third: what is the business willing to say no to?',
          'Strategy is visible in refusals. Companies that chase every adjacent trend often dilute the very advantage that made them strong.',
        ],
      },
    ],
  },
  {
    slug: 'why-keep-a-public-notebook',
    index: 'N—04',
    title: 'Why Keep a Written Notebook While Still Learning',
    category: 'Lessons & Experiences',
    publishedLabel: 'Initial Reflection',
    readingTime: '3 min read',
    excerpt:
      'Writing exposes vague thinking immediately. Documenting ideas early creates an honest trail of growth over time.',
    takeaway:
      'You do not write only after you have all the answers; you write to discover where your thinking still has gaps.',
    sections: [
      {
        paragraphs: [
          'In your head, almost every thesis feels coherent. It is only when you try to put an idea into plain sentences that hidden assumptions surface.',
          'Keeping this notebook is a commitment to clarity over polish. Some notes will evolve, and some perspectives will look naive a few years from now—which is exactly the point. An honest record shows how judgement actually compounds.',
        ],
      },
      {
        heading: 'Books as quiet mentors',
        paragraphs: [
          'Reading across business, markets, and history constantly reminds me how few ideas are truly new. Pairing active reading with written notes turns passive consumption into a working toolkit.',
        ],
      },
    ],
  },
];
