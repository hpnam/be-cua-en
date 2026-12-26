export type SectionKey = 'home' | 'theory' | 'speaking' | 'listening' | 'reading' | 'writing' | 'mock';

export type IllustrationKey =
  | 'chicken'
  | 'duck'
  | 'hat'
  | 'hat-blue'
  | 'hat-orange'
  | 'hat-color-red'
  | 'dog'
  | 'dog-brown'
  | 'car'
  | 'car-green'
  | 'cake'
  | 'cup'
  | 'cup-blue'
  | 'cup-pink'
  | 'cat'
  | 'bag'
  | 'bag-green'
  | 'bag-pink'
  | 'bag-yellow'
  | 'apple'
  | 'apple-green'
  | 'can'
  | 'can-orange'
  | 'door'
  | 'desk'
  | 'desk-red'
  | 'milk'
  | 'chips'
  | 'fish'
  | 'pen'
  | 'pencil'
  | 'bell'
  | 'bell-yellow'
  | 'garden'
  | 'gate'
  | 'girl'
  | 'goat'
  | 'hair'
  | 'hand'
  | 'head'
  | 'horse'
  | 'ball'
  | 'bike'
  | 'book'
  | 'boy-bill'
  | 'boy-chips'
  | 'boy-car'
  | 'boy-red-bell'
  | 'child-touch-hand'
  | 'girl-apple';

export interface VocabItem {
  id: string;
  word: string;
  meaning: string;
  phonetic?: string;
  illustration: IllustrationKey;
  sentence?: string;
  sentenceMeaning?: string;
}

export interface UnitData {
  id: number;
  title: string;
  viTitle: string;
  topicNote?: string;
  patterns: {
    en: string;
    vi: string;
  }[];
  words: VocabItem[];
}

export interface SpeakingWordItem {
  id: string;
  word: string;
  meaning: string;
  illustration: IllustrationKey;
}

export interface SpeakingQuestion {
  id: string;
  number: number;
  question: string;
  questionVi: string;
  sampleAnswers: string[];
  acceptedKeywords: string[];
  sampleVi: string;
  illustration: IllustrationKey;
}

export interface ChoiceOption {
  label: 'a' | 'b';
  word: string;
  meaning: string;
  illustration: IllustrationKey;
}

export interface ListeningTickItem {
  id: string;
  number: number;
  audioText: string;
  correctLabel: 'a' | 'b';
  options: [ChoiceOption, ChoiceOption];
}

export interface ListeningNumberGroup {
  id: string;
  number: number;
  items: {
    id: string;
    word: string;
    meaning: string;
    illustration: IllustrationKey;
    order: number; // 1 to 4
    audioText: string;
  }[];
}

export interface ListeningMatchItem {
  id: string;
  number: number;
  promptBefore: string;
  audioText: string;
  targetWord: string;
  matchId: string;
}

export interface ListeningMatchPicture {
  id: string;
  label: 'a' | 'b' | 'c' | 'd';
  word: string;
  meaning: string;
  illustration: IllustrationKey;
}

export interface ReadingCircleItem {
  id: string;
  number: number;
  prefix: string;
  options: [string, string];
  correctWord: string;
  meaning: string;
  illustration: IllustrationKey;
}

export interface ReadingLetterItem {
  id: string;
  number: number;
  word: string;
  meaning: string;
  letters: [string, string];
  correctLetter: string;
  illustration: IllustrationKey;
}

export interface ReadingMatchWord {
  id: string;
  number: number;
  text: string;
  meaning: string;
  matchId: string;
}

export interface ReadingMatchPicture {
  id: string;
  label: 'a' | 'b' | 'c' | 'd' | 'e' | 'f';
  word: string;
  illustration: IllustrationKey;
}

export interface ReadingTickCrossItem {
  id: string;
  number: number;
  statement: string;
  illustration: IllustrationKey;
  isTrue: boolean;
  explanation: string;
}

export interface WritingMissingItem {
  id: string;
  number: number;
  word: string;
  meaning: string;
  prefix: string;
  suffix: string;
  missingLetter: string;
  choices: string[];
  illustration: IllustrationKey;
}

export interface ProgressData {
  childName: string;
  className: string;
  stars: number;
  reviewedUnits: number[];
  soundEnabled: boolean;
  tvMode: boolean;
  bestScores: {
    speaking?: { correct: number; total: number };
    listening?: { correct: number; total: number };
    reading?: { correct: number; total: number };
    writing?: { correct: number; total: number };
    mock?: { correct: number; total: number; bestOutOf10: number };
  };
  mathScores: Record<string, { bestScore: number; correctCount: number; totalCount: number }>;
}
