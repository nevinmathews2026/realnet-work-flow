import {
  Activity,
  ArrowRightLeft,
  Binary,
  BookOpen,
  Braces,
  Brain,
  Calculator,
  Calendar,
  CheckSquare,
  ClipboardList,
  Clock,
  FileCode2,
  FileText,
  FlaskConical,
  Hash,
  KanbanSquare,
  KeyRound,
  Layers,
  Layers2,
  NotebookPen,
  Palette,
  PenTool,
  QrCode,
  Search,
  Timer,
  Type,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ToolDef {
  id: string;
  name: string;
  description: string;
  path: string;
  icon: LucideIcon;
  section: "workspace" | "study" | "utility" | "developer" | "wellness";
}

export const ALL_TOOLS: ToolDef[] = [
  // Core Workspace
  {
    id: "board",
    name: "Board",
    description: "Draw, sketch and annotate freely",
    path: "/board",
    icon: PenTool,
    section: "workspace" as const,
  },
  {
    id: "journal",
    name: "Daily Journal",
    description: "Mood-tracked daily journaling",
    path: "/journal",
    icon: NotebookPen,
    section: "workspace",
  },
  {
    id: "kanban",
    name: "Kanban Board",
    description: "Visual task management board",
    path: "/kanban",
    icon: KanbanSquare,
    section: "workspace",
  },
  {
    id: "notes",
    name: "Smart Notes",
    description: "Rich notes with instant search",
    path: "/notes",
    icon: FileText,
    section: "workspace",
  },
  {
    id: "todos",
    name: "To-Do List",
    description: "Priority tasks with due dates",
    path: "/todos",
    icon: CheckSquare,
    section: "workspace",
  },
  {
    id: "pomodoro",
    name: "Pomodoro Timer",
    description: "Focused work sessions & breaks",
    path: "/pomodoro",
    icon: Timer,
    section: "workspace",
  },
  {
    id: "calendar",
    name: "Calendar Planner",
    description: "Schedule events and reminders",
    path: "/calendar",
    icon: Calendar,
    section: "workspace",
  },
  {
    id: "habits",
    name: "Habit Tracker",
    description: "Build streaks and consistency",
    path: "/habits",
    icon: Activity,
    section: "workspace",
  },
  // Study Tools
  {
    id: "gpa",
    name: "GPA Calculator",
    description: "Calculate weighted GPA instantly",
    path: "/gpa",
    icon: Calculator,
    section: "study",
  },
  {
    id: "flashcards",
    name: "Flashcards",
    description: "Active recall spaced repetition",
    path: "/flashcards",
    icon: Layers,
    section: "study",
  },
  {
    id: "formulas",
    name: "Formula Sheet",
    description: "Save and search formulas",
    path: "/formulas",
    icon: FlaskConical,
    section: "study",
  },
  {
    id: "assignments",
    name: "Assignment Tracker",
    description: "Track assignments and deadlines",
    path: "/assignments",
    icon: ClipboardList,
    section: "study",
  },
  {
    id: "memory-recall",
    name: "Memory Recall Quiz",
    description: "Q&A pairs with spaced repetition practice",
    path: "/memory-recall",
    icon: Brain,
    section: "study",
  },
  // Utility Tools
  {
    id: "word-counter",
    name: "Word Counter",
    description: "Analyze text: words, clarity, top words",
    path: "/word-counter",
    icon: Type,
    section: "utility",
  },
  {
    id: "calculator",
    name: "Scientific Calculator",
    description: "Advanced math and trig functions",
    path: "/calculator",
    icon: Hash,
    section: "utility",
  },
  {
    id: "converter",
    name: "Unit Converter",
    description: "Convert length, mass, temp & more",
    path: "/converter",
    icon: ArrowRightLeft,
    section: "utility",
  },
  {
    id: "qrcode",
    name: "QR Code Generator",
    description: "Generate QR codes from any text",
    path: "/qrcode",
    icon: QrCode,
    section: "utility",
  },
  {
    id: "password",
    name: "Password Generator",
    description: "Create strong secure passwords",
    path: "/password",
    icon: KeyRound,
    section: "utility",
  },
  {
    id: "stopwatch",
    name: "Stopwatch & Timer",
    description: "Precision stopwatch and countdown",
    path: "/stopwatch",
    icon: Clock,
    section: "utility",
  },
  // Wellness Tools
  {
    id: "breathing",
    name: "Breathing Exercise",
    description: "Guided breathing for calm & focus",
    path: "/breathing",
    icon: Wind,
    section: "wellness",
  },
  // Developer Tools
  {
    id: "json",
    name: "JSON Formatter",
    description: "Format, validate & minify JSON",
    path: "/json",
    icon: Braces,
    section: "developer",
  },
  {
    id: "base64",
    name: "Base64 Encoder",
    description: "Encode and decode Base64 strings",
    path: "/base64",
    icon: Binary,
    section: "developer",
  },
  {
    id: "markdown",
    name: "Markdown Previewer",
    description: "Live markdown rendering preview",
    path: "/markdown",
    icon: FileCode2,
    section: "developer",
  },
  {
    id: "colorpicker",
    name: "Color Picker",
    description: "Pick colors and generate palettes",
    path: "/colorpicker",
    icon: Palette,
    section: "developer",
  },
  {
    id: "regex",
    name: "Regex Tester",
    description: "Test and debug regular expressions",
    path: "/regex",
    icon: Search,
    section: "developer",
  },
];

export interface SectionDef {
  key: string;
  label: string;
  icon: React.ReactNode;
  tools: ToolDef[];
}

export const TOOL_SECTIONS: SectionDef[] = [
  {
    key: "workspace",
    label: "Core Workspace",
    icon: <Layers2 className="h-3.5 w-3.5" />,
    tools: ALL_TOOLS.filter((t) => t.section === "workspace"),
  },
  {
    key: "study",
    label: "Study Tools",
    icon: <BookOpen className="h-3.5 w-3.5" />,
    tools: ALL_TOOLS.filter((t) => t.section === "study"),
  },
  {
    key: "utility",
    label: "Utility Tools",
    icon: <Calculator className="h-3.5 w-3.5" />,
    tools: ALL_TOOLS.filter((t) => t.section === "utility"),
  },
  {
    key: "developer",
    label: "Developer Tools",
    icon: <Braces className="h-3.5 w-3.5" />,
    tools: ALL_TOOLS.filter((t) => t.section === "developer"),
  },
  {
    key: "wellness",
    label: "Wellness",
    icon: <Wind className="h-3.5 w-3.5" />,
    tools: ALL_TOOLS.filter((t) => t.section === "wellness"),
  },
];
