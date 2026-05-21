import { makeLocalStore } from "@/lib/useLocalStore";

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mastered: boolean;
}

export interface FlashcardDeck {
  id: string;
  name: string;
  cards: Flashcard[];
}

export interface FlashcardsState {
  decks: FlashcardDeck[];
}

const DEFAULT: FlashcardsState = { decks: [] };

const useFlashcardsStore = makeLocalStore<FlashcardsState>(
  "rnwf:flashcards",
  DEFAULT,
);
export default useFlashcardsStore;
