import Types "../types/workspace";
import Common "../types/common";
import Lib "../lib/workspace";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

mixin (
  notes : Map.Map<Principal, List.List<Types.Note>>,
  todos : Map.Map<Principal, List.List<Types.Todo>>,
  calendarEvents : Map.Map<Principal, List.List<Types.CalendarEvent>>,
  habits : Map.Map<Principal, List.List<Types.Habit>>,
  courses : Map.Map<Principal, List.List<Types.Course>>,
  flashcardDecks : Map.Map<Principal, List.List<Types.FlashcardDeck>>,
  formulas : Map.Map<Principal, List.List<Types.FormulaEntry>>,
  assignments : Map.Map<Principal, List.List<Types.Assignment>>,
  quizItems : Map.Map<Principal, List.List<Types.QuizItem>>,
  userPreferences : Map.Map<Principal, Types.UserPreferences>,
  favorites : Map.Map<Principal, Types.Favorites>,
  profiles : Map.Map<Principal, Types.UserProfile>,
  savedWorkspaces : Map.Map<Principal, List.List<Types.SavedWorkspace>>,
  pomodoroStates : Map.Map<Principal, Types.PomodoroState>,
  journals : Map.Map<Principal, List.List<Types.DailyJournal>>,
  kanbanCards : Map.Map<Principal, List.List<Types.KanbanCard>>,
  state : { var nextId : Common.Id }
) {

  // ─── Notes ──────────────────────────────────────────────────────────
  public shared ({ caller }) func listNotes() : async [Types.Note] {
    Lib.listNotes(notes, caller);
  };
  public shared ({ caller }) func addNote(title : Text, content : Text, textColor : ?Text) : async Types.Note {
    Lib.addNote(notes, state, caller, title, content, textColor);
  };
  public shared ({ caller }) func updateNote(id : Common.Id, title : Text, content : Text, textColor : ?Text) : async ?Types.Note {
    Lib.updateNote(notes, caller, id, title, content, textColor);
  };
  public shared ({ caller }) func deleteNote(id : Common.Id) : async Bool {
    Lib.deleteNote(notes, caller, id);
  };

  // ─── Todos ──────────────────────────────────────────────────────────
  public shared ({ caller }) func listTodos() : async [Types.Todo] {
    Lib.listTodos(todos, caller);
  };
  public shared ({ caller }) func addTodo(title : Text, priority : Types.TodoPriority, dueDate : ?Text) : async Types.Todo {
    Lib.addTodo(todos, state, caller, title, priority, dueDate);
  };
  public shared ({ caller }) func toggleTodo(id : Common.Id) : async Bool {
    Lib.toggleTodo(todos, caller, id);
  };
  public shared ({ caller }) func deleteTodo(id : Common.Id) : async Bool {
    Lib.deleteTodo(todos, caller, id);
  };

  // ─── Pomodoro ─────────────────────────────────────────────────────────
  public shared ({ caller }) func getPomodoroState() : async Types.PomodoroState {
    Lib.getPomodoroState(pomodoroStates, caller);
  };
  public shared ({ caller }) func updatePomodoroSettings(settings : Types.PomodoroSettings) : async Types.PomodoroState {
    Lib.updatePomodoroSettings(pomodoroStates, caller, settings);
  };
  public shared ({ caller }) func incrementPomodoroSession() : async Nat {
    Lib.incrementPomodoroSession(pomodoroStates, caller);
  };
  public shared ({ caller }) func resetPomodoroSessions() : async () {
    Lib.resetPomodoroSessions(pomodoroStates, caller);
  };

  // ─── Calendar ─────────────────────────────────────────────────────────
  public shared ({ caller }) func listCalendarEvents() : async [Types.CalendarEvent] {
    Lib.listEvents(calendarEvents, caller);
  };
  public shared ({ caller }) func addCalendarEvent(title : Text, date : Text, time : Text, description : Text) : async Types.CalendarEvent {
    Lib.addEvent(calendarEvents, state, caller, title, date, time, description);
  };
  public shared ({ caller }) func deleteCalendarEvent(id : Common.Id) : async Bool {
    Lib.deleteEvent(calendarEvents, caller, id);
  };

  // ─── Habits ───────────────────────────────────────────────────────────
  public shared ({ caller }) func listHabits() : async [Types.Habit] {
    Lib.listHabits(habits, caller);
  };
  public shared ({ caller }) func addHabit(name : Text) : async Types.Habit {
    Lib.addHabit(habits, state, caller, name);
  };
  public shared ({ caller }) func markHabitCompletion(id : Common.Id, date : Text) : async Bool {
    Lib.markHabitCompletion(habits, caller, id, date);
  };
  public shared ({ caller }) func deleteHabit(id : Common.Id) : async Bool {
    Lib.deleteHabit(habits, caller, id);
  };

  // ─── GPA ───────────────────────────────────────────────────────────────
  public shared ({ caller }) func getGPAData() : async Types.GPAData {
    Lib.getGPAData(courses, caller);
  };
  public shared ({ caller }) func addCourse(name : Text, grade : Float, credits : Float) : async Types.Course {
    Lib.addCourse(courses, state, caller, name, grade, credits);
  };
  public shared ({ caller }) func updateCourse(id : Common.Id, name : Text, grade : Float, credits : Float) : async ?Types.Course {
    Lib.updateCourse(courses, caller, id, name, grade, credits);
  };
  public shared ({ caller }) func deleteCourse(id : Common.Id) : async Bool {
    Lib.deleteCourse(courses, caller, id);
  };

  // ─── Flashcards ─────────────────────────────────────────────────────────
  public shared ({ caller }) func listFlashcardDecks() : async [Types.FlashcardDeck] {
    Lib.listDecks(flashcardDecks, caller);
  };
  public shared ({ caller }) func addFlashcardDeck(name : Text) : async Types.FlashcardDeck {
    Lib.addDeck(flashcardDecks, state, caller, name);
  };
  public shared ({ caller }) func addFlashcard(deckId : Common.Id, front : Text, back : Text) : async ?Types.FlashcardDeck {
    Lib.addCardToDeck(flashcardDecks, state, caller, deckId, front, back);
  };
  public shared ({ caller }) func deleteFlashcardDeck(id : Common.Id) : async Bool {
    Lib.deleteDeck(flashcardDecks, caller, id);
  };

  // ─── Formulas ──────────────────────────────────────────────────────────
  public shared ({ caller }) func listFormulas() : async [Types.FormulaEntry] {
    Lib.listFormulas(formulas, caller);
  };
  public shared ({ caller }) func addFormula(title : Text, formula : Text, subject : Text) : async Types.FormulaEntry {
    Lib.addFormula(formulas, state, caller, title, formula, subject);
  };
  public shared ({ caller }) func deleteFormula(id : Common.Id) : async Bool {
    Lib.deleteFormula(formulas, caller, id);
  };

  // ─── Assignments ─────────────────────────────────────────────────────────
  public shared ({ caller }) func listAssignments() : async [Types.Assignment] {
    Lib.listAssignments(assignments, caller);
  };
  public shared ({ caller }) func addAssignment(title : Text, course : Text, dueDate : Text) : async Types.Assignment {
    Lib.addAssignment(assignments, state, caller, title, course, dueDate);
  };
  public shared ({ caller }) func updateAssignmentStatus(id : Common.Id, status : Types.AssignmentStatus) : async ?Types.Assignment {
    Lib.updateAssignmentStatus(assignments, caller, id, status);
  };
  public shared ({ caller }) func deleteAssignment(id : Common.Id) : async Bool {
    Lib.deleteAssignment(assignments, caller, id);
  };

  // ─── Memory Quiz ─────────────────────────────────────────────────────────
  public shared ({ caller }) func listQuizItems() : async [Types.QuizItem] {
    Lib.listQuizItems(quizItems, caller);
  };
  public shared ({ caller }) func addQuizItem(question : Text, answer : Text) : async Types.QuizItem {
    Lib.addQuizItem(quizItems, state, caller, question, answer);
  };
  public shared ({ caller }) func markQuizResult(id : Common.Id, needsPractice : Bool) : async Bool {
    Lib.markQuizResult(quizItems, caller, id, needsPractice);
  };
  public shared ({ caller }) func deleteQuizItem(id : Common.Id) : async Bool {
    Lib.deleteQuizItem(quizItems, caller, id);
  };

  // ─── Preferences ─────────────────────────────────────────────────────────
  public shared ({ caller }) func getMyPreferences() : async Types.UserPreferences {
    Lib.getPreferences(userPreferences, caller);
  };
  public shared ({ caller }) func setMyPreferences(prefs : Types.UserPreferences) : async () {
    Lib.setPreferences(userPreferences, caller, prefs);
  };

  // ─── Favorites ─────────────────────────────────────────────────────────
  public shared ({ caller }) func getFavorites() : async Types.Favorites {
    Lib.getFavorites(favorites, caller);
  };
  public shared ({ caller }) func setFavorites(toolIds : [Text]) : async () {
    Lib.setFavorites(favorites, caller, toolIds);
  };

  // ─── Profile ────────────────────────────────────────────────────────────
  public shared ({ caller }) func getMyProfile() : async Types.UserProfile {
    Lib.getProfile(profiles, caller);
  };
  public shared ({ caller }) func setMyProfile(name : Text, photoUrl : Text) : async () {
    Lib.setProfile(profiles, caller, name, photoUrl);
  };

  // ─── Saved Workspaces ────────────────────────────────────────────────────
  public shared ({ caller }) func listSavedWorkspaces() : async [Types.SavedWorkspace] {
    Lib.listWorkspaces(savedWorkspaces, caller);
  };
  public shared ({ caller }) func addSavedWorkspace(name : Text, toolLayout : [Types.ToolLayout]) : async Types.SavedWorkspace {
    Lib.addWorkspace(savedWorkspaces, state, caller, name, toolLayout);
  };
  public shared ({ caller }) func deleteSavedWorkspace(id : Common.Id) : async Bool {
    Lib.deleteWorkspace(savedWorkspaces, caller, id);
  };

  // ─── Daily Journal ───────────────────────────────────────────────────────
  public shared ({ caller }) func listJournals() : async [Types.DailyJournal] {
    Lib.listJournals(journals, caller);
  };
  public shared ({ caller }) func addJournal(date : Text, content : Text, mood : Text) : async Types.DailyJournal {
    Lib.addJournal(journals, caller, date, content, mood);
  };
  public shared ({ caller }) func updateJournal(id : Text, content : Text, mood : Text) : async ?Types.DailyJournal {
    Lib.updateJournal(journals, caller, id, content, mood);
  };
  public shared ({ caller }) func deleteJournal(id : Text) : async Bool {
    Lib.deleteJournal(journals, caller, id);
  };

  // ─── Kanban Board ────────────────────────────────────────────────────────
  public shared ({ caller }) func listKanbanCards() : async [Types.KanbanCard] {
    Lib.listKanbanCards(kanbanCards, caller);
  };
  public shared ({ caller }) func addKanbanCard(title : Text, description : Text, column : Text) : async Types.KanbanCard {
    Lib.addKanbanCard(kanbanCards, caller, title, description, column);
  };
  public shared ({ caller }) func updateKanbanCard(id : Text, title : Text, description : Text) : async ?Types.KanbanCard {
    Lib.updateKanbanCard(kanbanCards, caller, id, title, description);
  };
  public shared ({ caller }) func moveKanbanCard(id : Text, column : Text) : async ?Types.KanbanCard {
    Lib.moveKanbanCard(kanbanCards, caller, id, column);
  };
  public shared ({ caller }) func deleteKanbanCard(id : Text) : async Bool {
    Lib.deleteKanbanCard(kanbanCards, caller, id);
  };
};
