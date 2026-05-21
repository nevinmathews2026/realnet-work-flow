import { makeLocalStore } from "@/lib/useLocalStore";

export interface Habit {
  id: string;
  name: string;
  color: string;
  icon: string;
  completedDates: string[]; // ISO date strings
}

export interface HabitsState {
  habits: Habit[];
}

const DEFAULT: HabitsState = { habits: [] };

const useHabitsStore = makeLocalStore<HabitsState>("rnwf:habits", DEFAULT);
export default useHabitsStore;
