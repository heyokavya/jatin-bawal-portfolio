export interface SocialProfile {
  id: string;
  platform: string;
  handle: string;
  description: string;
  url: string;
  isPrimary?: boolean;
  isConfigured: boolean;
}

export const CONNECT_CONTENT = {
  eyebrow: 'Connect',
  headline: 'Thoughtful conversations welcome.',
  intro:
    'I enjoy connecting with curious builders, investors, traders, and readers exploring business strategy and financial markets. The most reliable place to reach me right now is LinkedIn.',
  noFormNote:
    'No contact form by design—direct social channels keep communication simple and intentional.',
};

/**
 * Editable Social Profiles.
 * Update `url`, `handle`, and set `isConfigured: true` when ready to link live profiles.
 */
export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Jatin Bawal',
    description:
      'Primary social connection for professional background, discussions on finance & business strategy, and direct messages.',
    url: 'https://www.linkedin.com',
    isPrimary: true,
    isConfigured: true,
  },
  {
    id: 'x-twitter',
    platform: 'X / Twitter',
    handle: 'Profile link to be added',
    description: 'Space reserved for concise market observations and reading excerpts.',
    url: '',
    isConfigured: false,
  },
  {
    id: 'substack',
    platform: 'Long-Form Writing / Newsletter',
    handle: 'Space reserved',
    description: 'Optional future home for periodic essays and deeper business breakdowns.',
    url: '',
    isConfigured: false,
  },
  {
    id: 'email',
    platform: 'Direct Email',
    handle: 'To be added',
    description: 'Reserved for direct correspondence when shared.',
    url: '',
    isConfigured: false,
  },
];
