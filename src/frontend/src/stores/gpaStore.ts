import { makeLocalStore } from "@/lib/useLocalStore";

export interface Course {
  name: string;
  credits: number;
  grade: string; // e.g. "A", "B+", "3.7"
}

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
}

export interface GpaState {
  semesters: Semester[];
}

const DEFAULT: GpaState = { semesters: [] };

const useGpaStore = makeLocalStore<GpaState>("rnwf:gpa", DEFAULT);
export default useGpaStore;
