import { createActor } from "@/backend";
import type {
  AssignmentStatus,
  PomodoroSettings,
  TodoPriority,
  ToolLayout,
} from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useAct() {
  return useActor(createActor);
}

// ─── Notes ──────────────────────────────────────────────────────────────────
export function useNotes() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["notes"],
    queryFn: () => actor!.listNotes(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddNote() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      content,
      textColor,
    }: { title: string; content: string; textColor?: string }) =>
      actor!.addNote(title, content, textColor ?? null),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
  });
}

export function useUpdateNote() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      title,
      content,
      textColor,
    }: { id: bigint; title: string; content: string; textColor?: string }) =>
      actor!.updateNote(id, title, content, textColor ?? null),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
  });
}

export function useDeleteNote() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteNote(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
  });
}

// ─── Todos ───────────────────────────────────────────────────────────────────
export function useTodos() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["todos"],
    queryFn: () => actor!.listTodos(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddTodo() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      priority,
      dueDate,
    }: { title: string; priority: TodoPriority; dueDate: string | null }) =>
      actor!.addTodo(title, priority, dueDate),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });
}

export function useToggleTodo() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.toggleTodo(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });
}

export function useDeleteTodo() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteTodo(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });
}

// ─── Events ──────────────────────────────────────────────────────────────────
export function useEvents() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["events"],
    queryFn: () => actor!.listCalendarEvents(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddEvent() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      date,
      time,
      description,
    }: { title: string; date: string; time: string; description: string }) =>
      actor!.addCalendarEvent(title, date, time, description),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useDeleteEvent() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteCalendarEvent(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

// ─── Habits ──────────────────────────────────────────────────────────────────
export function useHabits() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["habits"],
    queryFn: () => actor!.listHabits(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddHabit() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => actor!.addHabit(name),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["habits"] }),
  });
}

export function useMarkHabit() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, date }: { id: bigint; date: string }) =>
      actor!.markHabitCompletion(id, date),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["habits"] }),
  });
}

export function useDeleteHabit() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteHabit(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["habits"] }),
  });
}

// ─── GPA / Courses ───────────────────────────────────────────────────────────
export function useGPAData() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["gpa"],
    queryFn: () => actor!.getGPAData(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddCourse() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      grade,
      credits,
    }: { name: string; grade: number; credits: number }) =>
      actor!.addCourse(name, grade, credits),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gpa"] }),
  });
}

export function useUpdateCourse() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      name,
      grade,
      credits,
    }: { id: bigint; name: string; grade: number; credits: number }) =>
      actor!.updateCourse(id, name, grade, credits),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gpa"] }),
  });
}

export function useDeleteCourse() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteCourse(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["gpa"] }),
  });
}

// ─── Flashcards ──────────────────────────────────────────────────────────────
export function useDecks() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["decks"],
    queryFn: () => actor!.listFlashcardDecks(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddDeck() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => actor!.addFlashcardDeck(name),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decks"] }),
  });
}

export function useAddCard() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      deckId,
      front,
      back,
    }: { deckId: bigint; front: string; back: string }) =>
      actor!.addFlashcard(deckId, front, back),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decks"] }),
  });
}

export function useDeleteDeck() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteFlashcardDeck(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decks"] }),
  });
}

// ─── Formulas ────────────────────────────────────────────────────────────────
export function useFormulas() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["formulas"],
    queryFn: () => actor!.listFormulas(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddFormula() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      formula,
      subject,
    }: { title: string; formula: string; subject: string }) =>
      actor!.addFormula(title, formula, subject),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["formulas"] }),
  });
}

export function useDeleteFormula() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteFormula(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["formulas"] }),
  });
}

// ─── Assignments ─────────────────────────────────────────────────────────────
export function useAssignments() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["assignments"],
    queryFn: () => actor!.listAssignments(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddAssignment() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      course,
      dueDate,
    }: { title: string; course: string; dueDate: string }) =>
      actor!.addAssignment(title, course, dueDate),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["assignments"] }),
  });
}

export function useUpdateAssignment() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: AssignmentStatus }) =>
      actor!.updateAssignmentStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["assignments"] }),
  });
}

export function useDeleteAssignment() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteAssignment(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["assignments"] }),
  });
}

// ─── Preferences ─────────────────────────────────────────────────────────────
export function usePreferences() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["preferences"],
    queryFn: () => actor!.getMyPreferences(),
    enabled: !!actor && !isFetching,
  });
}

export function useSetPreferences() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (
      prefs: Parameters<NonNullable<typeof actor>["setMyPreferences"]>[0],
    ) => actor!.setMyPreferences(prefs),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["preferences"] }),
  });
}

// ─── Workspaces ──────────────────────────────────────────────────────────────
export function useWorkspaces() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["workspaces"],
    queryFn: () => actor!.listSavedWorkspaces(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddWorkspace() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      toolLayout,
    }: { name: string; toolLayout: ToolLayout[] }) =>
      actor!.addSavedWorkspace(name, toolLayout),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

export function useDeleteWorkspace() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteSavedWorkspace(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workspaces"] }),
  });
}

// ─── Pomodoro ────────────────────────────────────────────────────────────────
export function usePomodoroState() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["pomodoro"],
    queryFn: () => actor!.getPomodoroState(),
    enabled: !!actor && !isFetching,
  });
}

export function useUpdatePomodoroSettings() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (settings: PomodoroSettings) =>
      actor!.updatePomodoroSettings(settings),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pomodoro"] }),
  });
}

// ─── Profile ─────────────────────────────────────────────────────────────────
export function useProfile() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetProfile() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ name, photoUrl }: { name: string; photoUrl: string }) =>
      actor!.setMyProfile(name, photoUrl),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

// ─── Favorites ───────────────────────────────────────────────────────────────
export function useFavorites() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      if (!actor) return [] as string[];
      return actor.getFavorites() as Promise<string[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetFavorites() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (favorites: string[]) => actor!.setFavorites(favorites),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["favorites"] }),
  });
}

// ─── Journals ────────────────────────────────────────────────────────────────
export function useJournals() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["journals"],
    queryFn: () => actor!.listJournals(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddJournal() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      date,
      content,
      mood,
    }: { date: string; content: string; mood: string }) =>
      actor!.addJournal(date, content, mood),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

export function useUpdateJournal() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      content,
      mood,
    }: { id: string; content: string; mood: string }) =>
      actor!.updateJournal(id, content, mood),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

export function useDeleteJournal() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteJournal(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

// ─── Kanban ───────────────────────────────────────────────────────────────────
export function useKanbanCards() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["kanban"],
    queryFn: () => actor!.listKanbanCards(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddKanbanCard() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      description,
      column,
    }: { title: string; description: string; column: string }) =>
      actor!.addKanbanCard(title, description, column),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["kanban"] }),
  });
}

export function useUpdateKanbanCard() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      title,
      description,
    }: { id: string; title: string; description: string }) =>
      actor!.updateKanbanCard(id, title, description),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["kanban"] }),
  });
}

export function useMoveKanbanCard() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, column }: { id: string; column: string }) =>
      actor!.moveKanbanCard(id, column),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["kanban"] }),
  });
}

export function useDeleteKanbanCard() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => actor!.deleteKanbanCard(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["kanban"] }),
  });
}

// ─── Quiz / Memory Recall ─────────────────────────────────────────────────────
export function useQuizItems() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["quizItems"],
    queryFn: () => actor!.listQuizItems(),
    enabled: !!actor && !isFetching,
  });
}

export function useAddQuizItem() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ question, answer }: { question: string; answer: string }) =>
      actor!.addQuizItem(question, answer),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quizItems"] }),
  });
}

export function useMarkQuizResult() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      needsPractice,
    }: { id: bigint; needsPractice: boolean }) =>
      actor!.markQuizResult(id, needsPractice),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quizItems"] }),
  });
}

export function useDeleteQuizItem() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteQuizItem(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quizItems"] }),
  });
}
