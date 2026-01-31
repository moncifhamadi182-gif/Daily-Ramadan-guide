
export enum Category {
  STUDENT = 'STUDENT',
  WORKER = 'WORKER',
  HOME = 'HOME'
}

export interface ScheduleItem {
  time: string;
  activity: string;
  icon: string;
}

export interface DailyAdvice {
  title: string;
  content: string;
  icon: string;
}

export interface CountryInfo {
  name: string;
  flag: string;
  food: string;
  tradition: string;
}

export interface QuranPlan {
  title: string;
  intensity: string;
  description: string;
  totalDailyPages: number;
  distribution: { prayer: string; amount: string }[];
}

export interface Hadith {
  text: string;
  source: string;
}

export interface SportPlan {
  name: string;
  bestTime: string;
  intensity: string;
  description: string;
  tips: string[];
  image: string;
}

export interface Dhikr {
  text: string;
  count: number;
  reward?: string;
}

export type Page = 'home' | 'categories' | 'tips' | 'schedule' | 'countries' | 'khatam' | 'hadith' | 'sports' | 'adhkar';
