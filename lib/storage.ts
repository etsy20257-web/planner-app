'use client';

import { AuthState, PlannerEntry, ProfileData, SocialLinks } from './types';

const KEYS = {
  auth: 'plannerhub-auth',
  entries: 'plannerhub-entries',
  draft: 'plannerhub-draft',
  profile: 'plannerhub-profile',
  socials: 'plannerhub-socials',
};

const defaultProfile: ProfileData = {
  name: 'Planner User',
  email: 'hello@example.com',
  bio: 'Create calm, structure, and momentum every day.',
  theme: 'light',
};

const defaultSocials: SocialLinks = {
  youtube: '',
  facebook: '',
  instagram: '',
  tiktok: '',
  linkedin: '',
};

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getAuth: () => getItem<AuthState>(KEYS.auth, { isAuthenticated: false, rememberMe: false }),
  setAuth: (value: AuthState) => setItem(KEYS.auth, value),
  getEntries: () => getItem<PlannerEntry[]>(KEYS.entries, []),
  setEntries: (value: PlannerEntry[]) => setItem(KEYS.entries, value),
  getDraft: () => getItem<Record<string, string>>(KEYS.draft, {}),
  setDraft: (value: Record<string, string>) => setItem(KEYS.draft, value),
  getProfile: () => getItem<ProfileData>(KEYS.profile, defaultProfile),
  setProfile: (value: ProfileData) => setItem(KEYS.profile, value),
  getSocials: () => getItem<SocialLinks>(KEYS.socials, defaultSocials),
  setSocials: (value: SocialLinks) => setItem(KEYS.socials, value),
};
