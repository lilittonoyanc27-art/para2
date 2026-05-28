/**
 * Types and interfaces for the Spanish learning application from Armenian.
 */

export interface LessonSection {
  id: string;
  title: string;
  content: string;
  examples: {
    spanish: string;
    armenian: string;
    literal?: string;
    note?: string;
  }[];
}

export type ArticleType = 'el' | 'la' | 'los' | 'las' | 'al' | 'del';

export interface VocabularyItem {
  id: string;
  spanish: string;
  armenian: string;
  article: ArticleType;
  isException?: boolean;
  explanation?: string;
}

// Game 1: Category Sort Game Definition
export interface SortableNoun {
  id: string;
  spanishNounOnly: string; // e.g. "libro", "sistema"
  correctArticle: ArticleType;
  armenian: string;
  isException?: boolean;
}

// Game 2: Matching pairs
export interface MatchingPair {
  id: string;
  spanish: string;
  armenian: string;
}

// Game 3: Fill in the blanks
export interface FillBlankQuestion {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswer: string; // e.g. "el", "la", "al", "del"
  options: string[];
  armenianTranslation: string;
  explanation: string;
}

// Game 4: Speed Article Drill
export interface SpeedDrillNoun {
  id: string;
  spanish: string; // full with article, e.g. "el coche"
  nounOnly: string; // e.g. "coche"
  article: ArticleType;
  armenian: string;
}

// Game 5: Sentence Builder
export interface SentenceBuildQuestion {
  id: string;
  armenian: string;
  correctSentence: string; // e.g. "Me lavo las manos"
  wordsPool: string[]; // shuffled words
}

// Game 6: Quiz Multiple Choice
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface UserStats {
  score: number;
  starsGained: number;
  gamesCompleted: Record<string, boolean>;
  streak: number;
}
