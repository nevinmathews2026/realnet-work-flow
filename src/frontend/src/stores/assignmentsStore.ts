import { makeLocalStore } from "@/lib/useLocalStore";

export type AssignmentStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "overdue";
export type AssignmentPriority = "low" | "medium" | "high";

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string; // ISO date string
  priority: AssignmentPriority;
  status: AssignmentStatus;
  notes: string;
}

export interface AssignmentsState {
  assignments: Assignment[];
}

const DEFAULT: AssignmentsState = { assignments: [] };

const useAssignmentsStore = makeLocalStore<AssignmentsState>(
  "rnwf:assignments",
  DEFAULT,
);
export default useAssignmentsStore;
