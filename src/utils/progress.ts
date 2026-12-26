import { ProgressData } from '../types/curriculum';

const STORAGE_KEY = 'english_grade1_review1_progress_v1';

export const DEFAULT_PROGRESS: ProgressData = {
  childName: '',
  className: '',
  stars: 0,
  reviewedUnits: [],
  soundEnabled: true,
  tvMode: false,
  bestScores: {},
  mathScores: {},
};

export function loadProgress(): ProgressData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      reviewedUnits: Array.isArray(parsed.reviewedUnits) ? parsed.reviewedUnits : [],
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      mathScores: parsed.mathScores && typeof parsed.mathScores === 'object' ? parsed.mathScores : {},
      tvMode: Boolean(parsed.tvMode),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(data: ProgressData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}
