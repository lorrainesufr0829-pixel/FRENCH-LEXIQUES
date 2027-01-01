export interface Vocabulary {
  id: string;
  word: string;
  meaningZh: string;
  meaningFr?: string;
  meaningEn?: string;
  partOfSpeech?: string;
  exampleFr?: string;
  exampleTranslation?: string;
  topic?: string;
  isMastered?: boolean;
  lastReviewedDate?: string;
  categoryIds?: number[];
  categoryNames?: string[];
}

export interface StudyProgress {
  learnedToday: number;
  reviewedToday: number;
  streak: number;
  masteredWords: number;
  dailyGoal: number;
  lastStudyDate?: string;
}
