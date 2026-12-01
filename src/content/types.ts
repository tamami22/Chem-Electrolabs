/**
 * Chem-ElectroLabs - Content Types
 * Definisi tipe data untuk Modul Pembelajaran (Triple Representation), Latihan, Kuis, dan Glosarium.
 */

export type TripleRepLevel = 'makroskopik' | 'submikroskopik' | 'simbolik';

export type StepVisualType =
  | 'volta-macro'
  | 'volta-submicro'
  | 'volta-series'
  | 'redox-apple-nail-macro'
  | 'redox-apple-nail-submicro'
  | 'redox-electron-transfer'
  | 'corrosion-nail-experiment';

export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface MacroscopicContent {
  title: string;
  description: string;
  visualAlt: string;
  visualType?: StepVisualType;
  observations: string[];
}

export interface SubmicroscopicContent {
  title: string;
  description: string;
  visualAlt: string;
  visualType?: StepVisualType;
  particles: string[];
}

export interface SymbolicContent {
  title: string;
  latexFormulas: string[];
  explanation: string;
  visualType?: StepVisualType;
  rules?: string[];
  stepsList?: string[];
  table?: ContentTable;
  reactions: string[];
}

export interface TripleRepContent {
  macroscopic: MacroscopicContent;
  submicroscopic: SubmicroscopicContent;
  symbolic: SymbolicContent;
}

export interface QuickCheck {
  question: string;
  options: string[];
  correctAnswer: number;
  correctIndex?: number;
  explanation: string;
}

export interface ModuleStep {
  stepNumber: number;
  title: string;
  summary: string;
  starterQuestion?: string;
  keyConcept?: string;
  cautionNote?: string;
  tripleRep: TripleRepContent;
  showSimulation?: boolean;
  quickCheck?: QuickCheck;
  miniQuiz?: QuickCheck[];
}

export interface PracticeProblem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'short_answer';
  tpCode: string;
  tripleRepLevel: TripleRepLevel;
  question: string;
  options?: string[];
  correctAnswer: number | string;
  correctIndex?: number;
  explanation: string; // Umpan balik konsep mendalam
}

export interface InteractiveExerciseItem {
  id: string;
  prompt: string;
  targetCategory: string;
}

export interface InteractiveExercise {
  id: string;
  title: string;
  instruction: string;
  type: 'matching' | 'labeling' | 'classification';
  categories: string[];
  items: InteractiveExerciseItem[];
}

export interface ModuleContent {
  id: string;
  moduleNumber: number;
  slug: string;
  title: string;
  subtitle: string;
  tpCodes: string[];
  learningObjectives: string[];
  estimatedMinutes: number;
  simulationType?: 'volta' | 'electrolysis' | 'faraday';
  steps: ModuleStep[];
  summaryPoints?: string[];
  practiceProblems?: PracticeProblem[];
  exercises: InteractiveExercise[];
  quiz: QuizQuestion[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'redoks' | 'volta' | 'elektrolisis' | 'faraday' | 'korosi' | 'umum';
  definition: string;
  tripleRepRole?: string;
  relatedModuleId: string;
}

