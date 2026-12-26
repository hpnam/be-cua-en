export type AppRoute =
  | 'home'
  | 'math-hub'
  | 'math-exam'
  | 'en-home'
  | 'theory'
  | 'speaking'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'mock';

export type MathVisualSpec =
  | { type: 'items-row'; item: MathIcon; count: number; crossOut?: number; split?: number; secondItem?: MathIcon }
  | { type: 'sequence-train'; values: (number | '?')[] }
  | { type: 'sequence-caterpillar'; values: (number | '?')[] }
  | { type: 'shape-choices'; shapes: { label: string; kind: Shape2DKind | Shape3DKind | Object3DKind | CompositeKind }[] }
  | { type: 'shape-pattern'; sequence: (Shape2DKind | '?')[] }
  | { type: 'shape-row'; shapes: Shape2DKind[]; direction?: 'horizontal' | 'vertical' }
  | { type: 'compare-boxes'; boxes: { label: string; topItem: MathIcon; topCount: number; bottomItem: MathIcon; bottomCount: number }[] }
  | { type: 'item-boxes'; boxes: { label: string; item: MathIcon; count: number }[] }
  | { type: 'count-frames'; frames: { item: MathIcon; count: number }[] }
  | { type: 'compare-pair-frames'; pairs: { label: string; leftItem: MathIcon; leftCount: number; rightItem: MathIcon; rightCount: number }[] }
  | { type: 'scene-equation'; scene: SceneKind }
  | { type: 'composite-scene'; scene: 'house-trees' | 'boat' | 'robot-3d' | 'gate-3d' }
  | { type: 'grid-count'; kind: 'rect-2' | 'square-4' | 'cube-stairs' }
  | { type: 'number-chain'; start: number | '?'; ops: { label: string; target: number | '?' }[] }
  | { type: 'number-houses'; houses: { top: number | '?'; rows: [number | '?', number | '?'][] }[] }
  | { type: 'matchstick-shapes' }
  | { type: 'animal-line'; animals: ('cat' | 'duck' | 'rabbit')[]; direction: 'right' }
  | { type: 'bond-trees'; trees: { top: number | '?'; left: number | '?'; right: number | '?' }[] }
  | { type: 'match-objects'; items: { id: string; kind: 'clock' | 'book' | 'flag' | 'frame' }[] }
  | { type: 'given-numbers'; numbers: number[] };

export type MathIcon = 'apple' | 'apple-green' | 'fish' | 'star' | 'flower' | 'orange' | 'dot' | 'dot-blue';

export type Shape2DKind = 'circle' | 'square' | 'triangle' | 'rectangle';
export type Shape3DKind = 'cube-yellow' | 'cube-purple' | 'prism-orange' | 'prism-green' | 'cylinder-pink';
export type Object3DKind = 'ball-beach' | 'brick' | 'milk-box' | 'rubik';
export type CompositeKind = 'rect-2' | 'square-4' | 'rect-2-tri' | 'rect-3';

export type SceneKind =
  | 'balloons-8-minus-3'
  | 'fish-5-plus-2'
  | 'ducks-5-plus-3'
  | 'cars-7-minus-2'
  | 'birds-6-plus-2'
  | 'birds-8-minus-3'
  | 'cars-4-plus-3'
  | 'ducks-7-minus-3';

export interface MathBaseQuestion {
  id: string;
  section: 'part1' | 'part2';
  numberLabel: string; // e.g. "Câu 1" or "Bài 1"
  points: number;
  prompt: string;
  readAloud?: string;
  visual?: MathVisualSpec;
  explanation: string;
}

export interface MathMCQuestion extends MathBaseQuestion {
  kind: 'mc';
  options: { key: 'A' | 'B' | 'C' | 'D'; label: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
}

export interface MathFillBlank {
  id: string;
  before?: string;
  after?: string;
  answer: number;
}

export interface MathFillQuestion extends MathBaseQuestion {
  kind: 'fill';
  blanks: MathFillBlank[];
  columns?: 1 | 2 | 3 | 4;
  maxValue?: number;
}

export interface MathCompareItem {
  id: string;
  left: string;
  right: string;
  answer: '>' | '<' | '=';
}

export interface MathCompareQuestion extends MathBaseQuestion {
  kind: 'compare';
  items: MathCompareItem[];
}

export interface MathTFItem {
  id: string;
  label: string;
  statement: string;
  answer: 'Đ' | 'S';
}

export interface MathTFQuestion extends MathBaseQuestion {
  kind: 'true-false';
  items: MathTFItem[];
}

export interface MathSignItem {
  id: string;
  label: string;
  template: string; // e.g. "6 __ 3 = 9" or "4 __ 2 __ 1 = 7"
  answers: ('+' | '-')[];
}

export interface MathSignQuestion extends MathBaseQuestion {
  kind: 'sign';
  items: MathSignItem[];
}

export interface MathEquationQuestion extends MathBaseQuestion {
  kind: 'equation';
  operator: '+' | '-';
  expectedA: number;
  expectedB: number;
  expectedResult: number;
  commutative?: boolean; // allow B + A = C
}

export interface MathFactFamilyQuestion extends MathBaseQuestion {
  kind: 'fact-family';
  mode: 'from-three' | 'sum-to-target' | 'diff-or-sum-target';
  numbers?: [number, number, number];
  target?: number;
  slots: ('+' | '-')[]; // e.g. ['+', '+', '-', '-'] or ['+', '+', '+', '+']
}

export interface MathSortQuestion extends MathBaseQuestion {
  kind: 'sort';
  numbers: number[];
  order: 'asc' | 'desc';
  extraQuestion: { label: string; answer: number };
}

export interface MathMatchQuestion extends MathBaseQuestion {
  kind: 'match';
  leftItems: { id: string; label: string; icon: 'clock' | 'book' | 'flag' | 'frame' }[];
  rightItems: { id: string; label: string }[];
  correctPairs: Record<string, string>;
}

export type MathQuestion =
  | MathMCQuestion
  | MathFillQuestion
  | MathCompareQuestion
  | MathTFQuestion
  | MathSignQuestion
  | MathEquationQuestion
  | MathFactFamilyQuestion
  | MathSortQuestion
  | MathMatchQuestion;

export interface MathExamData {
  id: string;
  number?: number;
  title: string;
  subtitle: string;
  isRandom?: boolean;
  questions: MathQuestion[];
}

export interface MathExamRecord {
  bestScore: number; // out of 10
  correctCount: number;
  totalCount: number;
  completedAt: string;
}
