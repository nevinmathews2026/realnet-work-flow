import { makeLocalStore } from "@/lib/useLocalStore";

export interface QuizPair {
  id: string;
  question: string;
  answer: string;
  needsPractice: boolean;
  practiceCount: number;
  lastAsked: string | null; // ISO date string
}

export interface MemoryQuizState {
  pairs: QuizPair[];
}

const DEFAULT: MemoryQuizState = { pairs: [] };

const useMemoryQuizStore = makeLocalStore<MemoryQuizState>(
  "rnwf:memoryquiz",
  DEFAULT,
);
export default useMemoryQuizStore;
