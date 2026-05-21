import Common "common";

module {
  // Profile
  public type UserProfile = {
    name : Text;
    photoUrl : Text;
  };

  // Memory Quiz
  public type QuizItem = {
    id : Common.Id;
    question : Text;
    answer : Text;
    needsPractice : Bool;
    createdAt : Common.Timestamp;
  };
  // Notes
  public type Note = {
    id : Common.Id;
    title : Text;
    content : Text;
    textColor : ?Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Todos
  public type TodoPriority = { #low; #medium; #high };
  public type TodoStatus = { #pending; #completed };
  public type Todo = {
    id : Common.Id;
    title : Text;
    priority : TodoPriority;
    dueDate : ?Text;
    completed : Bool;
    createdAt : Common.Timestamp;
  };

  // Pomodoro
  public type PomodoroSettings = {
    workMinutes : Nat;
    shortBreakMinutes : Nat;
    longBreakMinutes : Nat;
    sessionsBeforeLongBreak : Nat;
  };
  public type PomodoroState = {
    completedSessions : Nat;
    settings : PomodoroSettings;
  };

  // Calendar
  public type CalendarEvent = {
    id : Common.Id;
    title : Text;
    date : Text;
    time : Text;
    description : Text;
    createdAt : Common.Timestamp;
  };

  // Habits
  public type Habit = {
    id : Common.Id;
    name : Text;
    createdAt : Common.Timestamp;
    completions : [Text];
  };

  // GPA
  public type Course = {
    id : Common.Id;
    name : Text;
    grade : Float;
    credits : Float;
  };
  public type GPAData = {
    courses : [Course];
  };

  // Flashcards
  public type Flashcard = {
    id : Common.Id;
    front : Text;
    back : Text;
  };
  public type FlashcardDeck = {
    id : Common.Id;
    name : Text;
    cards : [Flashcard];
    createdAt : Common.Timestamp;
  };

  // Formula sheets
  public type FormulaEntry = {
    id : Common.Id;
    title : Text;
    formula : Text;
    subject : Text;
    createdAt : Common.Timestamp;
  };

  // Assignments
  public type AssignmentStatus = { #pending; #inProgress; #completed };
  public type Assignment = {
    id : Common.Id;
    title : Text;
    course : Text;
    dueDate : Text;
    status : AssignmentStatus;
    createdAt : Common.Timestamp;
  };

  // Preferences
  public type Theme = { #dark; #light; #night };
  public type UserPreferences = {
    theme : Theme;
    accentColor : Text;
    wallpaper : Text;
    activeWorkspace : ?Text;
  };

  // Favorites
  public type Favorites = [Text];

  // Daily Journal
  public type DailyJournal = {
    id : Text;
    date : Text;
    content : Text;
    mood : Text;
    createdAt : Int;
  };

  // Kanban Board
  public type KanbanCard = {
    id : Text;
    title : Text;
    description : Text;
    column : Text;
    order : Int;
    createdAt : Int;
  };

  // Saved Workspaces
  public type ToolLayout = {
    toolId : Text;
    x : Nat;
    y : Nat;
    w : Nat;
    h : Nat;
  };
  public type SavedWorkspace = {
    id : Common.Id;
    name : Text;
    toolLayout : [ToolLayout];
    createdAt : Common.Timestamp;
  };
};
