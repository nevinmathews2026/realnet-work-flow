import type { backendInterface, UserPreferences, PomodoroState, GPAData, Note, Todo, CalendarEvent, Habit, FlashcardDeck, FormulaEntry, Assignment, SavedWorkspace, Course, DailyJournal, KanbanCard } from "../backend";
import { Theme, TodoPriority, AssignmentStatus } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleNote: Note = {
  id: BigInt(1),
  title: "Welcome to Smart Notes",
  content: "Start capturing your thoughts and ideas here.",
  createdAt: now,
  updatedAt: now,
};

const sampleTodo: Todo = {
  id: BigInt(1),
  title: "Review flashcards",
  completed: false,
  createdAt: now,
  priority: TodoPriority.high,
  dueDate: "2026-05-20",
};

const sampleCalendarEvent: CalendarEvent = {
  id: BigInt(1),
  title: "Study Session",
  date: "2026-05-19",
  time: "14:00",
  description: "Review chapters 3-5",
  createdAt: now,
};

const sampleHabit: Habit = {
  id: BigInt(1),
  name: "Daily Reading",
  completions: ["2026-05-17", "2026-05-18"],
  createdAt: now,
};

const sampleCourse: Course = {
  id: BigInt(1),
  name: "Mathematics",
  grade: 92,
  credits: 3,
};

const sampleDeck: FlashcardDeck = {
  id: BigInt(1),
  name: "Calculus Basics",
  cards: [
    { id: BigInt(1), front: "What is a derivative?", back: "Rate of change of a function" },
    { id: BigInt(2), front: "What is an integral?", back: "Area under a curve" },
  ],
  createdAt: now,
};

const sampleFormula: FormulaEntry = {
  id: BigInt(1),
  title: "Quadratic Formula",
  formula: "x = (-b ± √(b²-4ac)) / 2a",
  subject: "Algebra",
  createdAt: now,
};

const sampleAssignment: Assignment = {
  id: BigInt(1),
  title: "Math Problem Set",
  course: "Mathematics",
  dueDate: "2026-05-25",
  status: AssignmentStatus.pending,
  createdAt: now,
};

const sampleWorkspace: SavedWorkspace = {
  id: BigInt(1),
  name: "Study Setup",
  toolLayout: [],
  createdAt: now,
};

const defaultPrefs: UserPreferences = {
  theme: Theme.dark,
  wallpaper: "gradient-cosmos",
  accentColor: "#7c3aed",
  activeWorkspace: "Study Setup",
};

const pomodoroState: PomodoroState = {
  completedSessions: BigInt(3),
  settings: {
    workMinutes: BigInt(25),
    shortBreakMinutes: BigInt(5),
    longBreakMinutes: BigInt(15),
    sessionsBeforeLongBreak: BigInt(4),
  },
};

const gpaData: GPAData = {
  courses: [sampleCourse],
};

export const mockBackend: backendInterface = {
  addAssignment: async (title, course, dueDate) => ({ id: BigInt(2), title, course, dueDate, status: AssignmentStatus.pending, createdAt: now }),
  addCalendarEvent: async (title, date, time, description) => ({ id: BigInt(2), title, date, time, description, createdAt: now }),
  addCourse: async (name, grade, credits) => ({ id: BigInt(2), name, grade, credits }),
  addFlashcard: async (_deckId, front, back) => ({ ...sampleDeck, cards: [...sampleDeck.cards, { id: BigInt(3), front, back }] }),
  addFlashcardDeck: async (name) => ({ id: BigInt(2), name, cards: [], createdAt: now }),
  addFormula: async (title, formula, subject) => ({ id: BigInt(2), title, formula, subject, createdAt: now }),
  addHabit: async (name) => ({ id: BigInt(2), name, completions: [], createdAt: now }),
  addNote: async (title, content) => ({ id: BigInt(2), title, content, createdAt: now, updatedAt: now }),
  addSavedWorkspace: async (name, toolLayout) => ({ id: BigInt(2), name, toolLayout, createdAt: now }),
  addTodo: async (title, priority, dueDate) => ({ id: BigInt(2), title, priority, dueDate: dueDate ?? undefined, completed: false, createdAt: now }),
  deleteAssignment: async () => true,
  deleteCalendarEvent: async () => true,
  deleteCourse: async () => true,
  deleteFlashcardDeck: async () => true,
  deleteFormula: async () => true,
  deleteHabit: async () => true,
  deleteNote: async () => true,
  deleteSavedWorkspace: async () => true,
  deleteTodo: async () => true,
  getGPAData: async () => gpaData,
  getMyPreferences: async () => defaultPrefs,
  getPomodoroState: async () => pomodoroState,
  incrementPomodoroSession: async () => BigInt(4),
  getFavorites: async () => [],
  setFavorites: async () => undefined,
  getMyProfile: async () => ({ name: 'User', photoUrl: '' }),
  setMyProfile: async () => undefined,
  listQuizItems: async () => [],
  addQuizItem: async (q, a) => ({ id: BigInt(1), question: q, answer: a, needsPractice: false, createdAt: now }),
  markQuizResult: async () => true,
  deleteQuizItem: async () => true,
  listAssignments: async () => [sampleAssignment],
  listCalendarEvents: async () => [sampleCalendarEvent],
  listFlashcardDecks: async () => [sampleDeck],
  listFormulas: async () => [sampleFormula],
  listHabits: async () => [sampleHabit],
  listNotes: async () => [sampleNote],
  listSavedWorkspaces: async () => [sampleWorkspace],
  listTodos: async () => [sampleTodo],
  markHabitCompletion: async () => true,
  resetPomodoroSessions: async () => undefined,
  setMyPreferences: async () => undefined,
  toggleTodo: async () => true,
  updateAssignmentStatus: async (_id, status) => ({ ...sampleAssignment, status }),
  updateCourse: async (_id, name, grade, credits) => ({ ...sampleCourse, name, grade, credits }),
  updateNote: async (_id, title, content) => ({ ...sampleNote, title, content, updatedAt: now }),
  updatePomodoroSettings: async (settings) => ({ ...pomodoroState, settings }),
  addJournal: async (date, content, mood): Promise<DailyJournal> => ({ id: String(Date.now()), date, content, mood, createdAt: now }),
  updateJournal: async (_id, content, mood): Promise<DailyJournal | null> => ({ id: '1', date: new Date().toISOString().slice(0, 10), content, mood, createdAt: now }),
  deleteJournal: async () => true,
  listJournals: async (): Promise<DailyJournal[]> => [],
  addKanbanCard: async (title, description, column): Promise<KanbanCard> => ({ id: String(Date.now()), title, description, column, order: BigInt(0), createdAt: now }),
  updateKanbanCard: async (_id, title, description): Promise<KanbanCard | null> => ({ id: '1', title, description, column: 'todo', order: BigInt(0), createdAt: now }),
  moveKanbanCard: async (id, column): Promise<KanbanCard | null> => ({ id, title: '', description: '', column, order: BigInt(0), createdAt: now }),
  deleteKanbanCard: async () => true,
  listKanbanCards: async (): Promise<KanbanCard[]> => [],
};
