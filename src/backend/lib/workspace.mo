import Types "../types/workspace";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

module {
  // ─── Helper: get or create user list ──────────────────────────────────────
  func getUserList<T>(
    store : Map.Map<Principal, List.List<T>>,
    caller : Principal
  ) : List.List<T> {
    switch (store.get(caller)) {
      case (?list) list;
      case null {
        let list = List.empty<T>();
        store.add(caller, list);
        list;
      };
    };
  };

  func assertAuthenticated(caller : Principal) {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
  };

  // ─── Notes ───────────────────────────────────────────────────────────────
  public func listNotes(
    store : Map.Map<Principal, List.List<Types.Note>>,
    caller : Principal
  ) : [Types.Note] {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    list.toArray();
  };

  public func addNote(
    store : Map.Map<Principal, List.List<Types.Note>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    title : Text,
    content : Text,
    textColor : ?Text
  ) : Types.Note {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let note : Types.Note = { id; title; content; textColor; createdAt = now; updatedAt = now };
    let list = getUserList(store, caller);
    list.add(note);
    note;
  };

  public func updateNote(
    store : Map.Map<Principal, List.List<Types.Note>>,
    caller : Principal,
    id : Common.Id,
    title : Text,
    content : Text,
    textColor : ?Text
  ) : ?Types.Note {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.Note = null;
    list.mapInPlace(func(n) {
      if (n.id == id) {
        let u = { n with title; content; textColor; updatedAt = Time.now() };
        updated := ?u;
        u;
      } else n;
    });
    updated;
  };

  public func deleteNote(
    store : Map.Map<Principal, List.List<Types.Note>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(n) { n.id != id });
    list.size() < before;
  };

  // ─── Todos ────────────────────────────────────────────────────────────────
  public func listTodos(
    store : Map.Map<Principal, List.List<Types.Todo>>,
    caller : Principal
  ) : [Types.Todo] {
    assertAuthenticated(caller);
    getUserList<Types.Todo>(store, caller).toArray();
  };

  public func addTodo(
    store : Map.Map<Principal, List.List<Types.Todo>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    title : Text,
    priority : Types.TodoPriority,
    dueDate : ?Text
  ) : Types.Todo {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let todo : Types.Todo = {
      id; title; priority; dueDate; completed = false; createdAt = Time.now();
    };
    getUserList<Types.Todo>(store, caller).add(todo);
    todo;
  };

  public func toggleTodo(
    store : Map.Map<Principal, List.List<Types.Todo>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var found = false;
    list.mapInPlace(func(t) {
      if (t.id == id) {
        found := true;
        { t with completed = not t.completed };
      } else t;
    });
    found;
  };

  public func deleteTodo(
    store : Map.Map<Principal, List.List<Types.Todo>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(t) { t.id != id });
    list.size() < before;
  };

  // ─── Pomodoro ─────────────────────────────────────────────────────────────
  public func getPomodoroState(
    store : Map.Map<Principal, Types.PomodoroState>,
    caller : Principal
  ) : Types.PomodoroState {
    assertAuthenticated(caller);
    switch (store.get(caller)) {
      case (?s) s;
      case null {
        let defaults : Types.PomodoroState = {
          completedSessions = 0;
          settings = {
            workMinutes = 25;
            shortBreakMinutes = 5;
            longBreakMinutes = 15;
            sessionsBeforeLongBreak = 4;
          };
        };
        store.add(caller, defaults);
        defaults;
      };
    };
  };

  public func updatePomodoroSettings(
    store : Map.Map<Principal, Types.PomodoroState>,
    caller : Principal,
    settings : Types.PomodoroSettings
  ) : Types.PomodoroState {
    assertAuthenticated(caller);
    let current = getPomodoroState(store, caller);
    let updated = { current with settings };
    store.add(caller, updated);
    updated;
  };

  public func incrementPomodoroSession(
    store : Map.Map<Principal, Types.PomodoroState>,
    caller : Principal
  ) : Nat {
    assertAuthenticated(caller);
    let current = getPomodoroState(store, caller);
    let updated = { current with completedSessions = current.completedSessions + 1 };
    store.add(caller, updated);
    updated.completedSessions;
  };

  public func resetPomodoroSessions(
    store : Map.Map<Principal, Types.PomodoroState>,
    caller : Principal
  ) {
    assertAuthenticated(caller);
    let current = getPomodoroState(store, caller);
    store.add(caller, { current with completedSessions = 0 });
  };

  // ─── Calendar ─────────────────────────────────────────────────────────────
  public func listEvents(
    store : Map.Map<Principal, List.List<Types.CalendarEvent>>,
    caller : Principal
  ) : [Types.CalendarEvent] {
    assertAuthenticated(caller);
    getUserList<Types.CalendarEvent>(store, caller).toArray();
  };

  public func addEvent(
    store : Map.Map<Principal, List.List<Types.CalendarEvent>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    title : Text,
    date : Text,
    time : Text,
    description : Text
  ) : Types.CalendarEvent {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let event : Types.CalendarEvent = {
      id; title; date; time; description; createdAt = Time.now();
    };
    getUserList<Types.CalendarEvent>(store, caller).add(event);
    event;
  };

  public func deleteEvent(
    store : Map.Map<Principal, List.List<Types.CalendarEvent>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(e) { e.id != id });
    list.size() < before;
  };

  // ─── Habits ───────────────────────────────────────────────────────────────
  public func listHabits(
    store : Map.Map<Principal, List.List<Types.Habit>>,
    caller : Principal
  ) : [Types.Habit] {
    assertAuthenticated(caller);
    getUserList<Types.Habit>(store, caller).toArray();
  };

  public func addHabit(
    store : Map.Map<Principal, List.List<Types.Habit>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    name : Text
  ) : Types.Habit {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let habit : Types.Habit = { id; name; createdAt = Time.now(); completions = [] };
    getUserList<Types.Habit>(store, caller).add(habit);
    habit;
  };

  public func markHabitCompletion(
    store : Map.Map<Principal, List.List<Types.Habit>>,
    caller : Principal,
    id : Common.Id,
    date : Text
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var found = false;
    list.mapInPlace(func(h) {
      if (h.id == id) {
        found := true;
        { h with completions = h.completions.concat([date]) };
      } else h;
    });
    found;
  };

  public func deleteHabit(
    store : Map.Map<Principal, List.List<Types.Habit>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(h) { h.id != id });
    list.size() < before;
  };

  // ─── GPA ──────────────────────────────────────────────────────────────────
  public func getGPAData(
    store : Map.Map<Principal, List.List<Types.Course>>,
    caller : Principal
  ) : Types.GPAData {
    assertAuthenticated(caller);
    { courses = getUserList<Types.Course>(store, caller).toArray() };
  };

  public func addCourse(
    store : Map.Map<Principal, List.List<Types.Course>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    name : Text,
    grade : Float,
    credits : Float
  ) : Types.Course {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let course : Types.Course = { id; name; grade; credits };
    getUserList<Types.Course>(store, caller).add(course);
    course;
  };

  public func updateCourse(
    store : Map.Map<Principal, List.List<Types.Course>>,
    caller : Principal,
    id : Common.Id,
    name : Text,
    grade : Float,
    credits : Float
  ) : ?Types.Course {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.Course = null;
    list.mapInPlace(func(c) {
      if (c.id == id) {
        let u = { c with name; grade; credits };
        updated := ?u;
        u;
      } else c;
    });
    updated;
  };

  public func deleteCourse(
    store : Map.Map<Principal, List.List<Types.Course>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(c) { c.id != id });
    list.size() < before;
  };

  // ─── Flashcards ───────────────────────────────────────────────────────────
  public func listDecks(
    store : Map.Map<Principal, List.List<Types.FlashcardDeck>>,
    caller : Principal
  ) : [Types.FlashcardDeck] {
    assertAuthenticated(caller);
    getUserList<Types.FlashcardDeck>(store, caller).toArray();
  };

  public func addDeck(
    store : Map.Map<Principal, List.List<Types.FlashcardDeck>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    name : Text
  ) : Types.FlashcardDeck {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let deck : Types.FlashcardDeck = { id; name; cards = []; createdAt = Time.now() };
    getUserList<Types.FlashcardDeck>(store, caller).add(deck);
    deck;
  };

  public func addCardToDeck(
    store : Map.Map<Principal, List.List<Types.FlashcardDeck>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    deckId : Common.Id,
    front : Text,
    back : Text
  ) : ?Types.FlashcardDeck {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let cardId = state.nextId;
    state.nextId += 1;
    let card : Types.Flashcard = { id = cardId; front; back };
    var updated : ?Types.FlashcardDeck = null;
    list.mapInPlace(func(d) {
      if (d.id == deckId) {
        let u = { d with cards = d.cards.concat([card]) };
        updated := ?u;
        u;
      } else d;
    });
    updated;
  };

  public func deleteDeck(
    store : Map.Map<Principal, List.List<Types.FlashcardDeck>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(d) { d.id != id });
    list.size() < before;
  };

  // ─── Formulas ─────────────────────────────────────────────────────────────
  public func listFormulas(
    store : Map.Map<Principal, List.List<Types.FormulaEntry>>,
    caller : Principal
  ) : [Types.FormulaEntry] {
    assertAuthenticated(caller);
    getUserList<Types.FormulaEntry>(store, caller).toArray();
  };

  public func addFormula(
    store : Map.Map<Principal, List.List<Types.FormulaEntry>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    title : Text,
    formula : Text,
    subject : Text
  ) : Types.FormulaEntry {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let entry : Types.FormulaEntry = { id; title; formula; subject; createdAt = Time.now() };
    getUserList<Types.FormulaEntry>(store, caller).add(entry);
    entry;
  };

  public func deleteFormula(
    store : Map.Map<Principal, List.List<Types.FormulaEntry>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(f) { f.id != id });
    list.size() < before;
  };

  // ─── Assignments ──────────────────────────────────────────────────────────
  public func listAssignments(
    store : Map.Map<Principal, List.List<Types.Assignment>>,
    caller : Principal
  ) : [Types.Assignment] {
    assertAuthenticated(caller);
    getUserList<Types.Assignment>(store, caller).toArray();
  };

  public func addAssignment(
    store : Map.Map<Principal, List.List<Types.Assignment>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    title : Text,
    course : Text,
    dueDate : Text
  ) : Types.Assignment {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let a : Types.Assignment = {
      id; title; course; dueDate; status = #pending; createdAt = Time.now();
    };
    getUserList<Types.Assignment>(store, caller).add(a);
    a;
  };

  public func updateAssignmentStatus(
    store : Map.Map<Principal, List.List<Types.Assignment>>,
    caller : Principal,
    id : Common.Id,
    status : Types.AssignmentStatus
  ) : ?Types.Assignment {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.Assignment = null;
    list.mapInPlace(func(a) {
      if (a.id == id) {
        let u = { a with status };
        updated := ?u;
        u;
      } else a;
    });
    updated;
  };

  public func deleteAssignment(
    store : Map.Map<Principal, List.List<Types.Assignment>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(a) { a.id != id });
    list.size() < before;
  };

  // ─── Memory Quiz ──────────────────────────────────────────────────────────
  public func listQuizItems(
    store : Map.Map<Principal, List.List<Types.QuizItem>>,
    caller : Principal
  ) : [Types.QuizItem] {
    assertAuthenticated(caller);
    getUserList<Types.QuizItem>(store, caller).toArray();
  };

  public func addQuizItem(
    store : Map.Map<Principal, List.List<Types.QuizItem>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    question : Text,
    answer : Text
  ) : Types.QuizItem {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let item : Types.QuizItem = {
      id; question; answer; needsPractice = false; createdAt = Time.now();
    };
    getUserList<Types.QuizItem>(store, caller).add(item);
    item;
  };

  public func markQuizResult(
    store : Map.Map<Principal, List.List<Types.QuizItem>>,
    caller : Principal,
    id : Common.Id,
    needsPractice : Bool
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var found = false;
    list.mapInPlace(func(q) {
      if (q.id == id) {
        found := true;
        { q with needsPractice };
      } else q;
    });
    found;
  };

  public func deleteQuizItem(
    store : Map.Map<Principal, List.List<Types.QuizItem>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(q) { q.id != id });
    list.size() < before;
  };

  // ─── Preferences ──────────────────────────────────────────────────────────
  public func getPreferences(
    store : Map.Map<Principal, Types.UserPreferences>,
    caller : Principal
  ) : Types.UserPreferences {
    assertAuthenticated(caller);
    switch (store.get(caller)) {
      case (?p) p;
      case null {
        let defaults : Types.UserPreferences = {
          theme = #dark;
          accentColor = "#6366f1";
          wallpaper = "";
          activeWorkspace = null;
        };
        store.add(caller, defaults);
        defaults;
      };
    };
  };

  public func setPreferences(
    store : Map.Map<Principal, Types.UserPreferences>,
    caller : Principal,
    prefs : Types.UserPreferences
  ) {
    assertAuthenticated(caller);
    store.add(caller, prefs);
  };

  // ─── Favorites ────────────────────────────────────────────────────────────
  public func getFavorites(
    store : Map.Map<Principal, Types.Favorites>,
    caller : Principal
  ) : Types.Favorites {
    assertAuthenticated(caller);
    switch (store.get(caller)) {
      case (?f) f;
      case null [];
    };
  };

  public func setFavorites(
    store : Map.Map<Principal, Types.Favorites>,
    caller : Principal,
    favorites : [Text]
  ) {
    assertAuthenticated(caller);
    store.add(caller, favorites);
  };

  // ─── Profile ──────────────────────────────────────────────────────────────
  public func getProfile(
    store : Map.Map<Principal, Types.UserProfile>,
    caller : Principal
  ) : Types.UserProfile {
    assertAuthenticated(caller);
    switch (store.get(caller)) {
      case (?p) p;
      case null ({ name = ""; photoUrl = "" });
    };
  };

  public func setProfile(
    store : Map.Map<Principal, Types.UserProfile>,
    caller : Principal,
    name : Text,
    photoUrl : Text
  ) {
    assertAuthenticated(caller);
    store.add(caller, { name; photoUrl });
  };

  // ─── Saved Workspaces ─────────────────────────────────────────────────────
  public func listWorkspaces(
    store : Map.Map<Principal, List.List<Types.SavedWorkspace>>,
    caller : Principal
  ) : [Types.SavedWorkspace] {
    assertAuthenticated(caller);
    getUserList<Types.SavedWorkspace>(store, caller).toArray();
  };

  public func addWorkspace(
    store : Map.Map<Principal, List.List<Types.SavedWorkspace>>,
    state : { var nextId : Common.Id },
    caller : Principal,
    name : Text,
    toolLayout : [Types.ToolLayout]
  ) : Types.SavedWorkspace {
    assertAuthenticated(caller);
    let id = state.nextId;
    state.nextId += 1;
    let ws : Types.SavedWorkspace = { id; name; toolLayout; createdAt = Time.now() };
    getUserList<Types.SavedWorkspace>(store, caller).add(ws);
    ws;
  };

  public func deleteWorkspace(
    store : Map.Map<Principal, List.List<Types.SavedWorkspace>>,
    caller : Principal,
    id : Common.Id
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(w) { w.id != id });
    list.size() < before;
  };

  // ─── Daily Journal ────────────────────────────────────────────────────────
  func makeJournalId(caller : Principal, now : Int) : Text {
    caller.toText() # "-" # debug_show(now);
  };

  public func listJournals(
    store : Map.Map<Principal, List.List<Types.DailyJournal>>,
    caller : Principal
  ) : [Types.DailyJournal] {
    assertAuthenticated(caller);
    getUserList<Types.DailyJournal>(store, caller).toArray();
  };

  public func addJournal(
    store : Map.Map<Principal, List.List<Types.DailyJournal>>,
    caller : Principal,
    date : Text,
    content : Text,
    mood : Text
  ) : Types.DailyJournal {
    assertAuthenticated(caller);
    let now = Time.now();
    let id = makeJournalId(caller, now);
    let journal : Types.DailyJournal = { id; date; content; mood; createdAt = now };
    getUserList<Types.DailyJournal>(store, caller).add(journal);
    journal;
  };

  public func updateJournal(
    store : Map.Map<Principal, List.List<Types.DailyJournal>>,
    caller : Principal,
    id : Text,
    content : Text,
    mood : Text
  ) : ?Types.DailyJournal {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.DailyJournal = null;
    list.mapInPlace(func(j) {
      if (j.id == id) {
        let u = { j with content; mood };
        updated := ?u;
        u;
      } else j;
    });
    updated;
  };

  public func deleteJournal(
    store : Map.Map<Principal, List.List<Types.DailyJournal>>,
    caller : Principal,
    id : Text
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(j) { j.id != id });
    list.size() < before;
  };

  // ─── Kanban Board ─────────────────────────────────────────────────────────
  func makeKanbanId(caller : Principal, now : Int) : Text {
    "kb-" # caller.toText() # "-" # debug_show(now);
  };

  public func listKanbanCards(
    store : Map.Map<Principal, List.List<Types.KanbanCard>>,
    caller : Principal
  ) : [Types.KanbanCard] {
    assertAuthenticated(caller);
    getUserList<Types.KanbanCard>(store, caller).toArray();
  };

  public func addKanbanCard(
    store : Map.Map<Principal, List.List<Types.KanbanCard>>,
    caller : Principal,
    title : Text,
    description : Text,
    column : Text
  ) : Types.KanbanCard {
    assertAuthenticated(caller);
    let now = Time.now();
    let id = makeKanbanId(caller, now);
    let list = getUserList(store, caller);
    let order : Int = list.size();
    let card : Types.KanbanCard = { id; title; description; column; order; createdAt = now };
    list.add(card);
    card;
  };

  public func updateKanbanCard(
    store : Map.Map<Principal, List.List<Types.KanbanCard>>,
    caller : Principal,
    id : Text,
    title : Text,
    description : Text
  ) : ?Types.KanbanCard {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.KanbanCard = null;
    list.mapInPlace(func(c) {
      if (c.id == id) {
        let u = { c with title; description };
        updated := ?u;
        u;
      } else c;
    });
    updated;
  };

  public func moveKanbanCard(
    store : Map.Map<Principal, List.List<Types.KanbanCard>>,
    caller : Principal,
    id : Text,
    column : Text
  ) : ?Types.KanbanCard {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    var updated : ?Types.KanbanCard = null;
    list.mapInPlace(func(c) {
      if (c.id == id) {
        let u = { c with column };
        updated := ?u;
        u;
      } else c;
    });
    updated;
  };

  public func deleteKanbanCard(
    store : Map.Map<Principal, List.List<Types.KanbanCard>>,
    caller : Principal,
    id : Text
  ) : Bool {
    assertAuthenticated(caller);
    let list = getUserList(store, caller);
    let before = list.size();
    list.retain(func(c) { c.id != id });
    list.size() < before;
  };
};
