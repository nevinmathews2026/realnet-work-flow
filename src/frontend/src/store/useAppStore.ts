import type {
  Assignment,
  CalendarEvent,
  Course,
  FlashcardDeck,
  FormulaEntry,
  Habit,
  Note,
  SavedWorkspace,
  Todo,
} from "@/lib/backend";
import { encryptedStorage } from "@/lib/storage";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { StorageValue } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "night";

export interface AppPreferences {
  theme: ThemeMode;
  accentColor: string;
  wallpaper: string;
  favorites: string[];
  activeWorkspace?: string;
}

export interface AppState {
  notes: Note[];
  todos: Todo[];
  events: CalendarEvent[];
  habits: Habit[];
  courses: Course[];
  decks: FlashcardDeck[];
  formulas: FormulaEntry[];
  assignments: Assignment[];
  workspaces: SavedWorkspace[];
  preferences: AppPreferences;
  sidebarCollapsed: boolean;
  settingsOpen: boolean;

  setNotes: (notes: Note[]) => void;
  setTodos: (todos: Todo[]) => void;
  setEvents: (events: CalendarEvent[]) => void;
  setHabits: (habits: Habit[]) => void;
  setCourses: (courses: Course[]) => void;
  setDecks: (decks: FlashcardDeck[]) => void;
  setFormulas: (formulas: FormulaEntry[]) => void;
  setAssignments: (assignments: Assignment[]) => void;
  setWorkspaces: (workspaces: SavedWorkspace[]) => void;
  setPreferences: (prefs: Partial<AppPreferences>) => void;
  toggleFavorite: (toolId: string) => void;
  setSidebarCollapsed: (v: boolean) => void;
  setSettingsOpen: (v: boolean) => void;
}

// Encrypted custom storage adapter that satisfies Zustand's PersistStorage interface.
// Zustand serializes its StorageValue internally as JSON; we wrap that JSON string
// with AES-GCM encryption via encryptedStorage.
type PersistedState = Pick<AppState, "preferences">;

const encryptedZustandStorage = {
  async getItem(name: string): Promise<StorageValue<PersistedState> | null> {
    const value =
      await encryptedStorage.get<StorageValue<PersistedState>>(name);
    return value ?? null;
  },
  async setItem(
    name: string,
    value: StorageValue<PersistedState>,
  ): Promise<void> {
    await encryptedStorage.set(name, value);
  },
  async removeItem(name: string): Promise<void> {
    encryptedStorage.remove(name);
  },
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      notes: [],
      todos: [],
      events: [],
      habits: [],
      courses: [],
      decks: [],
      formulas: [],
      assignments: [],
      workspaces: [],
      preferences: {
        theme: "dark",
        accentColor: "#5b8dee",
        wallpaper: "wallpaper-cosmic",
        favorites: [],
      },
      sidebarCollapsed: false,
      settingsOpen: false,

      setNotes: (notes) => set({ notes }),
      setTodos: (todos) => set({ todos }),
      setEvents: (events) => set({ events }),
      setHabits: (habits) => set({ habits }),
      setCourses: (courses) => set({ courses }),
      setDecks: (decks) => set({ decks }),
      setFormulas: (formulas) => set({ formulas }),
      setAssignments: (assignments) => set({ assignments }),
      setWorkspaces: (workspaces) => set({ workspaces }),
      setPreferences: (prefs) =>
        set((s) => ({ preferences: { ...s.preferences, ...prefs } })),
      toggleFavorite: (toolId) =>
        set((s) => {
          const favs = s.preferences.favorites;
          const updated = favs.includes(toolId)
            ? favs.filter((f) => f !== toolId)
            : [...favs, toolId];
          return { preferences: { ...s.preferences, favorites: updated } };
        }),
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      setSettingsOpen: (v) => set({ settingsOpen: v }),
    }),
    {
      name: "rnwf-app-store",
      storage: encryptedZustandStorage,
      partialize: (s): PersistedState => ({ preferences: s.preferences }),
    },
  ),
);
