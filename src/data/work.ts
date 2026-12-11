export type WorkCategory =
  | 'Market Research'
  | 'Business Explorations'
  | 'Trading & Investing'
  | 'Strategies & Ideas'
  | 'Personal Projects';

export type WorkStatus = 'Placeholder' | 'In Exploration' | 'Framework Draft';

export interface WorkItem {
  id: string;
  index: string;
  title: string;
  category: WorkCategory;
  status: WorkStatus;
  summary: string;
  scope: string[];
  note: string;
  motif: 'grid' | 'aperture' | 'vectors' | 'layers' | 'compass';
  featured?: boolean;
}

export const WORK_CATEGORIES: Array<'All' | WorkCategory> = [
  'All',
  'Market Research',
  'Business Explorations',
  'Trading & Investing',
  'Strategies & Ideas',
  'Personal Projects',
];

/**
 * Editable Selected Work entries.
 * Replace placeholder items with real studies, breakdowns, and projects as they are completed.
 */
export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'nifty-sector-structure',
    index: 'W—01',
    title: 'NIFTY & Indian Market Structure Notes',
    category: 'Market Research',
    status: 'Placeholder',
    summary:
      'Dedicated space for upcoming observations on sector weightings, breadth behaviour, and index cycles across NSE and BSE.',
    scope: [
      'Observation criteria & breadth context',
      'Sector rotation notes (non-advisory)',
      'Key questions to test over time',
    ],
    note: 'Placeholder slot — real market study will be added once primary notes are compiled.',
    motif: 'grid',
    featured: true,
  },
  {
    id: 'business-economics-template',
    index: 'W—02',
    title: 'Business Model & Unit Economics Breakdown',
    category: 'Business Explorations',
    status: 'In Exploration',
    summary:
      'A structured lens for dissecting how a real company makes money, reinvests capital, and protects margins against competition.',
    scope: [
      'Revenue drivers & cost structure',
      'Working capital and capital efficiency',
      'Competitive durability & key risks',
    ],
    note: 'Active template — specific company case studies will be published here without hype.',
    motif: 'layers',
    featured: true,
  },
  {
    id: 'risk-journal-experiment',
    index: 'W—03',
    title: 'Decision & Risk Journaling Framework',
    category: 'Trading & Investing',
    status: 'Framework Draft',
    summary:
      'An ongoing personal system to log thesis, entry rationale, invalidation levels, and post-decision review—separating process quality from outcome.',
    scope: [
      'Pre-decision checklist (Observe → Analyse → Decide)',
      'Downside definition before participation',
      'Post-outcome behavioural audit',
    ],
    note: 'Internal process experiment — no fabricated returns or performance claims.',
    motif: 'aperture',
    featured: true,
  },
  {
    id: 'strategic-moat-notebook',
    index: 'W—04',
    title: 'Strategic Positioning & Moat Study',
    category: 'Strategies & Ideas',
    status: 'Placeholder',
    summary:
      'Exploring why certain businesses compound quietly while similar peers stall—focusing on distribution, switching costs, and execution discipline.',
    scope: [
      'Strategic trade-offs & focus',
      'Distribution advantage in Indian markets',
      'Capital allocation patterns',
    ],
    note: 'Placeholder slot — awaiting completion of initial reading and case comparisons.',
    motif: 'vectors',
  },
  {
    id: 'reading-and-thesis-archive',
    index: 'W—05',
    title: 'Book Notes & Mental Model Index',
    category: 'Personal Projects',
    status: 'In Exploration',
    summary:
      'A growing personal index connecting insights from books on finance, strategy, and psychology back to real market and business observations.',
    scope: [
      'Core thesis per book',
      'Practical application in business & markets',
      'Ideas worth revisiting annually',
    ],
    note: 'Personal project in active refinement as reading notes accumulate.',
    motif: 'compass',
  },
];
