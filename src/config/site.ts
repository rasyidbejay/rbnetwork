export const SITE = {
  name: 'rbnetwork',
  url: 'https://rbnetwork.my',
  description: 'News and analysis on SEO, AI search and web development.',
  defaultOg: '/og-default.png',
  perPage: 10,
  // Paste the ID from your Formspree form (the part after formspree.io/f/).
  formspreeId: 'xjygjlzn',
  // The person who runs rbnetwork. Shown on the About page and in Organization schema.
  founder: {
    name: 'Mohammad Rashid',
    jobTitle: 'Web developer and SEO specialist',
    location: 'Kuala Lumpur, Malaysia',
    sameAs: ['https://www.linkedin.com/in/rasyidbejay/', 'https://github.com/rasyidbejay'],
  },
};

export const LANGS = ['en', 'ms'] as const;
export type Lang = (typeof LANGS)[number];

export const TOPICS = ['seo', 'ai-search', 'web-development'] as const;
export type Topic = (typeof TOPICS)[number];

export const ARTICLE_TYPES = ['news', 'analysis', 'explainer', 'guide'] as const;
export type ArticleType = (typeof ARTICLE_TYPES)[number];
