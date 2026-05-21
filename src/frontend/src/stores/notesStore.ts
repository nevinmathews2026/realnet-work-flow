import { makeLocalStore } from "@/lib/useLocalStore";

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  textColor?: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotesState {
  notes: Note[];
}

const DEFAULT: NotesState = { notes: [] };

const useNotesStore = makeLocalStore<NotesState>("rnwf:notes", DEFAULT);
export default useNotesStore;
