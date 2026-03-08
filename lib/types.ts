export type PlannerView = 'daily' | 'weekly' | 'monthly';

export type PlannerCategory = {
  slug: string;
  title: string;
  description: string;
  color: string;
  icon: string;
};

export type PlannerEntry = {
  id: string;
  plannerSlug: string;
  title: string;
  content: string;
  tags: string[];
  labelColor: string;
  isFavorite: boolean;
  view: PlannerView;
  date: string;
  time?: string;
  reminder?: string;
  createdAt: string;
  updatedAt: string;
};

export type ProfileData = {
  name: string;
  email: string;
  bio: string;
  theme: 'light' | 'dark';
};

export type SocialLinks = {
  youtube: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  linkedin: string;
};

export type AuthState = {
  isAuthenticated: boolean;
  rememberMe: boolean;
};
