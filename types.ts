export interface UnlockAction {
  id: string;
  label: string;
  icon: 'youtube' | 'telegram' | 'comment';
  url: string;
  completed: boolean;
}

export interface FeatureItem {
  feature: string;
  description: string;
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
}

export enum Step {
  HOME = 0,
  INSTRUCTIONS = 1,
  PREPARATION = 2,
  DOWNLOAD = 3
}