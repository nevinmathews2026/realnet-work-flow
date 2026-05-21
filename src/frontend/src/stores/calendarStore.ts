import { makeLocalStore } from "@/lib/useLocalStore";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date string
  time: string; // HH:MM
  color: string;
  description: string;
}

export interface CalendarState {
  events: CalendarEvent[];
}

const DEFAULT: CalendarState = { events: [] };

const useCalendarStore = makeLocalStore<CalendarState>(
  "rnwf:calendar",
  DEFAULT,
);
export default useCalendarStore;
