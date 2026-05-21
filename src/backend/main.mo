import Map "mo:core/Map";
import List "mo:core/List";
import WorkspaceTypes "types/workspace";
import Common "types/common";
import WorkspaceApi "mixins/workspace-api";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
  // ── Shared ID counter ───────────────────────────────────────────────────────
  let state = { var nextId : Common.Id = 0 };

  // ── Per-Principal domain stores ─────────────────────────────────────────────
  let notes = Map.empty<Principal, List.List<WorkspaceTypes.Note>>();
  let todos = Map.empty<Principal, List.List<WorkspaceTypes.Todo>>();
  let calendarEvents = Map.empty<Principal, List.List<WorkspaceTypes.CalendarEvent>>();
  let habits = Map.empty<Principal, List.List<WorkspaceTypes.Habit>>();
  let courses = Map.empty<Principal, List.List<WorkspaceTypes.Course>>();
  let flashcardDecks = Map.empty<Principal, List.List<WorkspaceTypes.FlashcardDeck>>();
  let formulas = Map.empty<Principal, List.List<WorkspaceTypes.FormulaEntry>>();
  let assignments = Map.empty<Principal, List.List<WorkspaceTypes.Assignment>>();
  let quizItems = Map.empty<Principal, List.List<WorkspaceTypes.QuizItem>>();
  let userPreferences = Map.empty<Principal, WorkspaceTypes.UserPreferences>();
  let favorites = Map.empty<Principal, WorkspaceTypes.Favorites>();
  let profiles = Map.empty<Principal, WorkspaceTypes.UserProfile>();
  let savedWorkspaces = Map.empty<Principal, List.List<WorkspaceTypes.SavedWorkspace>>();
  let pomodoroStates = Map.empty<Principal, WorkspaceTypes.PomodoroState>();
  let journals = Map.empty<Principal, List.List<WorkspaceTypes.DailyJournal>>();
  let kanbanCards = Map.empty<Principal, List.List<WorkspaceTypes.KanbanCard>>();

  // ── Mixins ─────────────────────────────────────────────────────────────────
  include WorkspaceApi(
    notes,
    todos,
    calendarEvents,
    habits,
    courses,
    flashcardDecks,
    formulas,
    assignments,
    quizItems,
    userPreferences,
    favorites,
    profiles,
    savedWorkspaces,
    pomodoroStates,
    journals,
    kanbanCards,
    state
  );
};

