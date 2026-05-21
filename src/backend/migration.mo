import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import NewTypes "types/workspace";
import Common "types/common";

module {
  // ── Old type definitions (from previous deployed version) ──────────────────
  type OldNote = {
    id : Common.Id;
    title : Text;
    content : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // All other types are unchanged between versions
  type OldTodo = NewTypes.Todo;
  type OldCalendarEvent = NewTypes.CalendarEvent;
  type OldHabit = NewTypes.Habit;
  type OldCourse = NewTypes.Course;
  type OldFlashcardDeck = NewTypes.FlashcardDeck;
  type OldFormulaEntry = NewTypes.FormulaEntry;
  type OldAssignment = NewTypes.Assignment;
  type OldQuizItem = NewTypes.QuizItem;
  type OldUserPreferences = NewTypes.UserPreferences;
  type OldFavorites = NewTypes.Favorites;
  type OldUserProfile = NewTypes.UserProfile;
  type OldSavedWorkspace = NewTypes.SavedWorkspace;
  type OldPomodoroState = NewTypes.PomodoroState;
  type OldDailyJournal = NewTypes.DailyJournal;
  type OldKanbanCard = NewTypes.KanbanCard;
  type OldState = { var nextId : Common.Id };

  // ── Old actor stable state ─────────────────────────────────────────────────
  type OldActor = {
    state : OldState;
    notes : Map.Map<Principal, List.List<OldNote>>;
    todos : Map.Map<Principal, List.List<OldTodo>>;
    calendarEvents : Map.Map<Principal, List.List<OldCalendarEvent>>;
    habits : Map.Map<Principal, List.List<OldHabit>>;
    courses : Map.Map<Principal, List.List<OldCourse>>;
    flashcardDecks : Map.Map<Principal, List.List<OldFlashcardDeck>>;
    formulas : Map.Map<Principal, List.List<OldFormulaEntry>>;
    assignments : Map.Map<Principal, List.List<OldAssignment>>;
    quizItems : Map.Map<Principal, List.List<OldQuizItem>>;
    userPreferences : Map.Map<Principal, OldUserPreferences>;
    favorites : Map.Map<Principal, OldFavorites>;
    profiles : Map.Map<Principal, OldUserProfile>;
    savedWorkspaces : Map.Map<Principal, List.List<OldSavedWorkspace>>;
    pomodoroStates : Map.Map<Principal, OldPomodoroState>;
    journals : Map.Map<Principal, List.List<OldDailyJournal>>;
    kanbanCards : Map.Map<Principal, List.List<OldKanbanCard>>;
  };

  // ── New actor stable state ─────────────────────────────────────────────────
  type NewActor = {
    state : { var nextId : Common.Id };
    notes : Map.Map<Principal, List.List<NewTypes.Note>>;
    todos : Map.Map<Principal, List.List<NewTypes.Todo>>;
    calendarEvents : Map.Map<Principal, List.List<NewTypes.CalendarEvent>>;
    habits : Map.Map<Principal, List.List<NewTypes.Habit>>;
    courses : Map.Map<Principal, List.List<NewTypes.Course>>;
    flashcardDecks : Map.Map<Principal, List.List<NewTypes.FlashcardDeck>>;
    formulas : Map.Map<Principal, List.List<NewTypes.FormulaEntry>>;
    assignments : Map.Map<Principal, List.List<NewTypes.Assignment>>;
    quizItems : Map.Map<Principal, List.List<NewTypes.QuizItem>>;
    userPreferences : Map.Map<Principal, NewTypes.UserPreferences>;
    favorites : Map.Map<Principal, NewTypes.Favorites>;
    profiles : Map.Map<Principal, NewTypes.UserProfile>;
    savedWorkspaces : Map.Map<Principal, List.List<NewTypes.SavedWorkspace>>;
    pomodoroStates : Map.Map<Principal, NewTypes.PomodoroState>;
    journals : Map.Map<Principal, List.List<NewTypes.DailyJournal>>;
    kanbanCards : Map.Map<Principal, List.List<NewTypes.KanbanCard>>;
  };

  // ── Migration: map OldNote → NewNote by setting textColor = null ──────────
  func migrateNote(old : OldNote) : NewTypes.Note {
    { old with textColor = null }
  };

  func migrateNoteList(oldList : List.List<OldNote>) : List.List<NewTypes.Note> {
    oldList.map<OldNote, NewTypes.Note>(func(n) { migrateNote(n) })
  };

  public func run(old : OldActor) : NewActor {
    let notes = old.notes.map<Principal, List.List<OldNote>, List.List<NewTypes.Note>>(
      func(_p, oldList) { migrateNoteList(oldList) }
    );
    {
      state = old.state;
      notes;
      todos = old.todos;
      calendarEvents = old.calendarEvents;
      habits = old.habits;
      courses = old.courses;
      flashcardDecks = old.flashcardDecks;
      formulas = old.formulas;
      assignments = old.assignments;
      quizItems = old.quizItems;
      userPreferences = old.userPreferences;
      favorites = old.favorites;
      profiles = old.profiles;
      savedWorkspaces = old.savedWorkspaces;
      pomodoroStates = old.pomodoroStates;
      journals = old.journals;
      kanbanCards = old.kanbanCards;
    };
  };
};
