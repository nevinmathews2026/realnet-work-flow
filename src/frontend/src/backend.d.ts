import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
    photoUrl: string;
}
export interface UserPreferences {
    theme: Theme;
    wallpaper: string;
    accentColor: string;
    activeWorkspace?: string;
}
export type Timestamp = bigint;
export interface GPAData {
    courses: Array<Course>;
}
export type Favorites = Array<string>;
export interface FlashcardDeck {
    id: Id;
    cards: Array<Flashcard>;
    name: string;
    createdAt: Timestamp;
}
export interface ToolLayout {
    h: bigint;
    w: bigint;
    x: bigint;
    y: bigint;
    toolId: string;
}
export interface Habit {
    id: Id;
    completions: Array<string>;
    name: string;
    createdAt: Timestamp;
}
export interface SavedWorkspace {
    id: Id;
    name: string;
    createdAt: Timestamp;
    toolLayout: Array<ToolLayout>;
}
export interface FormulaEntry {
    id: Id;
    title: string;
    subject: string;
    createdAt: Timestamp;
    formula: string;
}
export interface Course {
    id: Id;
    credits: number;
    name: string;
    grade: number;
}
export interface DailyJournal {
    id: string;
    content: string;
    date: string;
    mood: string;
    createdAt: bigint;
}
export interface PomodoroSettings {
    sessionsBeforeLongBreak: bigint;
    workMinutes: bigint;
    longBreakMinutes: bigint;
    shortBreakMinutes: bigint;
}
export interface CalendarEvent {
    id: Id;
    title: string;
    date: string;
    createdAt: Timestamp;
    time: string;
    description: string;
}
export interface Flashcard {
    id: Id;
    front: string;
    back: string;
}
export type Id = bigint;
export interface Assignment {
    id: Id;
    status: AssignmentStatus;
    title: string;
    createdAt: Timestamp;
    dueDate: string;
    course: string;
}
export interface QuizItem {
    id: Id;
    needsPractice: boolean;
    question: string;
    createdAt: Timestamp;
    answer: string;
}
export interface Todo {
    id: Id;
    title: string;
    createdAt: Timestamp;
    completed: boolean;
    dueDate?: string;
    priority: TodoPriority;
}
export interface KanbanCard {
    id: string;
    title: string;
    order: bigint;
    createdAt: bigint;
    description: string;
    column: string;
}
export interface PomodoroState {
    completedSessions: bigint;
    settings: PomodoroSettings;
}
export interface Note {
    id: Id;
    title: string;
    content: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    textColor?: string;
}
export enum AssignmentStatus {
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress"
}
export enum Theme {
    dark = "dark",
    light = "light",
    night = "night"
}
export enum TodoPriority {
    low = "low",
    high = "high",
    medium = "medium"
}
export interface backendInterface {
    addAssignment(title: string, course: string, dueDate: string): Promise<Assignment>;
    addCalendarEvent(title: string, date: string, time: string, description: string): Promise<CalendarEvent>;
    addCourse(name: string, grade: number, credits: number): Promise<Course>;
    addFlashcard(deckId: Id, front: string, back: string): Promise<FlashcardDeck | null>;
    addFlashcardDeck(name: string): Promise<FlashcardDeck>;
    addFormula(title: string, formula: string, subject: string): Promise<FormulaEntry>;
    addHabit(name: string): Promise<Habit>;
    addJournal(date: string, content: string, mood: string): Promise<DailyJournal>;
    addKanbanCard(title: string, description: string, column: string): Promise<KanbanCard>;
    addNote(title: string, content: string, textColor: string | null): Promise<Note>;
    addQuizItem(question: string, answer: string): Promise<QuizItem>;
    addSavedWorkspace(name: string, toolLayout: Array<ToolLayout>): Promise<SavedWorkspace>;
    addTodo(title: string, priority: TodoPriority, dueDate: string | null): Promise<Todo>;
    deleteAssignment(id: Id): Promise<boolean>;
    deleteCalendarEvent(id: Id): Promise<boolean>;
    deleteCourse(id: Id): Promise<boolean>;
    deleteFlashcardDeck(id: Id): Promise<boolean>;
    deleteFormula(id: Id): Promise<boolean>;
    deleteHabit(id: Id): Promise<boolean>;
    deleteJournal(id: string): Promise<boolean>;
    deleteKanbanCard(id: string): Promise<boolean>;
    deleteNote(id: Id): Promise<boolean>;
    deleteQuizItem(id: Id): Promise<boolean>;
    deleteSavedWorkspace(id: Id): Promise<boolean>;
    deleteTodo(id: Id): Promise<boolean>;
    getFavorites(): Promise<Favorites>;
    getGPAData(): Promise<GPAData>;
    getMyPreferences(): Promise<UserPreferences>;
    getMyProfile(): Promise<UserProfile>;
    getPomodoroState(): Promise<PomodoroState>;
    incrementPomodoroSession(): Promise<bigint>;
    listAssignments(): Promise<Array<Assignment>>;
    listCalendarEvents(): Promise<Array<CalendarEvent>>;
    listFlashcardDecks(): Promise<Array<FlashcardDeck>>;
    listFormulas(): Promise<Array<FormulaEntry>>;
    listHabits(): Promise<Array<Habit>>;
    listJournals(): Promise<Array<DailyJournal>>;
    listKanbanCards(): Promise<Array<KanbanCard>>;
    listNotes(): Promise<Array<Note>>;
    listQuizItems(): Promise<Array<QuizItem>>;
    listSavedWorkspaces(): Promise<Array<SavedWorkspace>>;
    listTodos(): Promise<Array<Todo>>;
    markHabitCompletion(id: Id, date: string): Promise<boolean>;
    markQuizResult(id: Id, needsPractice: boolean): Promise<boolean>;
    moveKanbanCard(id: string, column: string): Promise<KanbanCard | null>;
    resetPomodoroSessions(): Promise<void>;
    setFavorites(toolIds: Array<string>): Promise<void>;
    setMyPreferences(prefs: UserPreferences): Promise<void>;
    setMyProfile(name: string, photoUrl: string): Promise<void>;
    toggleTodo(id: Id): Promise<boolean>;
    updateAssignmentStatus(id: Id, status: AssignmentStatus): Promise<Assignment | null>;
    updateCourse(id: Id, name: string, grade: number, credits: number): Promise<Course | null>;
    updateJournal(id: string, content: string, mood: string): Promise<DailyJournal | null>;
    updateKanbanCard(id: string, title: string, description: string): Promise<KanbanCard | null>;
    updateNote(id: Id, title: string, content: string, textColor: string | null): Promise<Note | null>;
    updatePomodoroSettings(settings: PomodoroSettings): Promise<PomodoroState>;
}
