import { Layout } from "@/components/Layout";
import { LoginPage } from "@/components/LoginPage";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore } from "@/store/useAppStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Component, type ReactNode, Suspense, lazy, useEffect } from "react";

const Dashboard = lazy(() => import("@/pages/Dashboard"));

// ── Lazy page imports ─────────────────────────────────────────────
const NotesPage = lazy(() => import("@/pages/NotesPage"));
const TodosPage = lazy(() => import("@/pages/TodosPage"));
const PomodoroPage = lazy(() => import("@/pages/PomodoroPage"));
const CalendarPage = lazy(() => import("@/pages/CalendarPage"));
const HabitsPage = lazy(() => import("@/pages/HabitsPage"));
const GPAPage = lazy(() => import("@/pages/GPAPage"));
const FlashcardsPage = lazy(() => import("@/pages/FlashcardsPage"));

const FormulasPage = lazy(() => import("@/pages/FormulasPage"));
const AssignmentsPage = lazy(() => import("@/pages/AssignmentsPage"));
const CalculatorPage = lazy(() => import("@/pages/CalculatorPage"));
const ConverterPage = lazy(() => import("@/pages/ConverterPage"));
const QRCodePage = lazy(() => import("@/pages/QRCodePage"));
const PasswordPage = lazy(() => import("@/pages/PasswordPage"));
const StopwatchPage = lazy(() => import("@/pages/StopwatchPage"));
const JSONPage = lazy(() => import("@/pages/JSONPage"));
const Base64Page = lazy(() => import("@/pages/Base64Page"));
const MarkdownPage = lazy(() => import("@/pages/MarkdownPage"));
const ColorPickerPage = lazy(() => import("@/pages/ColorPickerPage"));
const RegexPage = lazy(() => import("@/pages/RegexPage"));
const MemoryRecallPage = lazy(() => import("@/pages/MemoryRecallPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const WordCounterPage = lazy(() => import("@/pages/WordCounterPage"));
const BreathingPage = lazy(() => import("@/pages/BreathingPage"));
const DailyJournalPage = lazy(() => import("@/pages/DailyJournalPage"));
const KanbanPage = lazy(() => import("@/pages/KanbanPage"));
const BoardPage = lazy(() => import("@/pages/BoardPage"));

// ── Error Boundary ────────────────────────────────────────────────
interface EBState {
  hasError: boolean;
}
interface EBProps {
  children: ReactNode;
  fallback?: ReactNode;
}

class ErrorBoundary extends Component<EBProps, EBState> {
  constructor(props: EBProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): EBState {
    return { hasError: true };
  }
  componentDidCatch(err: Error, info: React.ErrorInfo) {
    console.error("[RealNet ErrorBoundary]", err, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center p-8">
            <div className="text-4xl">⚠️</div>
            <h2 className="text-xl font-semibold text-foreground">
              Something went wrong
            </h2>
            <p className="text-muted-foreground max-w-sm">
              This page encountered an error. Your data is safe — please refresh
              to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Refresh page
            </button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

// ── Query client ──────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 * 2, retry: 1 } },
});

// ── Theme applicator ──────────────────────────────────────────────
function ThemeApplicator() {
  const theme = useAppStore((s) => s.preferences.theme);
  const accentColor = useAppStore((s) => s.preferences.accentColor);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark", "night");
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--user-accent", accentColor);
  }, [accentColor]);

  return null;
}

// ── Root layout route ─────────────────────────────────────────────
function RootComponent() {
  const { isAuthenticated, login, loginStatus } = useInternetIdentity();

  if (!isAuthenticated) {
    return (
      <QueryClientProvider client={queryClient}>
        <LoginPage onLogin={login} loading={loginStatus === "logging-in"} />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeApplicator />
      <ErrorBoundary>
        <Layout>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </Layout>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

function PageSkeleton() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

// ── Routes ────────────────────────────────────────────────────────
// ── Per-route wrapper with ErrorBoundary + Suspense ───────────────
function withPageBoundary(Page: React.ComponentType) {
  return function PageWrapper() {
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageSkeleton />}>
          <Page />
        </Suspense>
      </ErrorBoundary>
    );
  };
}

const rootRoute = createRootRoute({ component: RootComponent });
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: withPageBoundary(Dashboard),
});
const notesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notes",
  component: withPageBoundary(NotesPage),
});
const todosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/todos",
  component: withPageBoundary(TodosPage),
});
const pomodoroRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pomodoro",
  component: withPageBoundary(PomodoroPage),
});
const calendarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/calendar",
  component: withPageBoundary(CalendarPage),
});
const habitsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/habits",
  component: withPageBoundary(HabitsPage),
});
const gpaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gpa",
  component: withPageBoundary(GPAPage),
});
const flashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/flashcards",
  component: withPageBoundary(FlashcardsPage),
});
const formulasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/formulas",
  component: withPageBoundary(FormulasPage),
});
const assignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/assignments",
  component: withPageBoundary(AssignmentsPage),
});
const calcRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/calculator",
  component: withPageBoundary(CalculatorPage),
});
const convRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/converter",
  component: withPageBoundary(ConverterPage),
});
const qrRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/qrcode",
  component: withPageBoundary(QRCodePage),
});
const passRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/password",
  component: withPageBoundary(PasswordPage),
});
const swRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stopwatch",
  component: withPageBoundary(StopwatchPage),
});
const jsonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/json",
  component: withPageBoundary(JSONPage),
});
const b64Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/base64",
  component: withPageBoundary(Base64Page),
});
const mdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/markdown",
  component: withPageBoundary(MarkdownPage),
});
const colorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/colorpicker",
  component: withPageBoundary(ColorPickerPage),
});
const regexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/regex",
  component: withPageBoundary(RegexPage),
});
const memoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/memory-recall",
  component: withPageBoundary(MemoryRecallPage),
});
const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: withPageBoundary(ProfilePage),
});
const wordCounterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/word-counter",
  component: withPageBoundary(WordCounterPage),
});
const breathingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/breathing",
  component: withPageBoundary(BreathingPage),
});
const journalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journal",
  component: withPageBoundary(DailyJournalPage),
});
const kanbanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/kanban",
  component: withPageBoundary(KanbanPage),
});
const boardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/board",
  component: withPageBoundary(BoardPage),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  notesRoute,
  todosRoute,
  pomodoroRoute,
  calendarRoute,
  habitsRoute,
  gpaRoute,
  flashRoute,
  formulasRoute,
  assignRoute,
  calcRoute,
  convRoute,
  qrRoute,
  passRoute,
  swRoute,
  jsonRoute,
  b64Route,
  mdRoute,
  colorRoute,
  regexRoute,
  memoryRoute,
  profileRoute,
  wordCounterRoute,
  breathingRoute,
  journalRoute,
  kanbanRoute,
  boardRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
