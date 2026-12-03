import { ownerGuides } from '../data/owner-guides';
import { records } from './landing';
export const publicPaths = [...new Set([...records.map(page => page.path), '/pricing/', '/trial/', '/audit/', '/guides/', ...ownerGuides.map(guide => `/guides/${guide.slug}/`)])];
export const searchIndexing = import.meta.env.PROD && process.env.VERCEL_ENV !== 'preview';
export const capturedTrialUrl = 'https://www.gohighlevel.com/paid-ad-fb-3224a6';
export const trialSignupUrl = '/trial/';
