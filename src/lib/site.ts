export const publicPaths = ['/', '/contact/', '/privacy-policy/'] as const;
export type PublicPath = typeof publicPaths[number];

export const capturedTrialUrl = 'https://www.gohighlevel.com/paid-ad-fb-3224a6';
export const trialSignupUrl = process.env.BMON_TRIAL_URL || capturedTrialUrl;
export const searchIndexing = import.meta.env.PROD && process.env.VERCEL_ENV !== 'preview';

export const metadata: Record<PublicPath, { title: string; description: string }> = {
  '/': {
    title: 'Get Found by AI and Google | BMON',
    description: 'BMON helps local businesses show up in search, build websites that generate inquiries, and follow up with leads. Start with a free website audit.',
  },
  '/contact/': {
    title: 'Contact BMON',
    description: 'Contact BMON by email or phone, book a walkthrough, or get help with your website and how your team handles inquiries.',
  },
  '/privacy-policy/': {
    title: 'Privacy Policy | BMON',
    description: 'Learn how BMON handles information from website visits, audit requests, contact inquiries, and walkthrough bookings.',
  },
};
