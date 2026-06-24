export interface Student {
  id: string;
  email: string;
  name: string;
  avatar: string;
  xp: number;
  completedLevels: string[]; // e.g., 'bubble-sim', 'bubble-block-1', etc.
  badges: Badge[];
  scores: {
    bubbleSortQuiz: number;
    selectionSortQuiz: number;
    codeRearrangeBubble: number;
    codeRearrangeSelection: number;
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  email: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface QuizQuestion {
  id: string;
  type: 'concept' | 'flowchart' | 'code' | 'difference';
  algorithm: 'bubble' | 'selection' | 'both';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  flowchartUrl?: string; // Optional illustration helper if needed
}

export interface CodeBlock {
  id: string;
  code: string;
  description: string;
  correctIndex: number;
}

export interface SortingStep {
  array: number[];
  comparingIndices: [number, number] | null;
  swappingIndices: [number, number] | null;
  sortedIndices: number[];
  vars: {
    i: number;
    j: number;
    min?: number;
    sementera?: number;
    sementara?: number;
    swapHappened?: boolean;
  };
  explanation: string;
  highlightLine: number; // Index of the JS line to highlight in code trace
}
