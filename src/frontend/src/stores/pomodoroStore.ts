import { makeLocalStore } from "@/lib/useLocalStore";

export interface PomodoroSession {
  date: string;
  workMins: number;
  breakMins: number;
}

export interface PomodoroSettings {
  workDuration: number; // minutes
  breakDuration: number;
  longBreakDuration: number;
}

export interface PomodoroState {
  sessions: PomodoroSession[];
  settings: PomodoroSettings;
}

const DEFAULT: PomodoroState = {
  sessions: [],
  settings: {
    workDuration: 25,
    breakDuration: 5,
    longBreakDuration: 15,
  },
};

const usePomodoroStore = makeLocalStore<PomodoroState>(
  "rnwf:pomodoro",
  DEFAULT,
);
export default usePomodoroStore;
