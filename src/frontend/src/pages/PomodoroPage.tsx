import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import usePomodoroStore from "@/stores/pomodoroStore";
import type { PomodoroSession, PomodoroSettings } from "@/stores/pomodoroStore";
import { format } from "date-fns";
import {
  Coffee,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Timer,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// ─── Error Boundary ───────────────────────────────────────────────────────────
interface EBState {
  hasError: boolean;
}
class PomodoroErrorBoundary extends Component<
  { children: ReactNode },
  EBState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): EBState {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("PomodoroPage crashed:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <Timer className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
          <p className="font-semibold mb-2">Pomodoro ran into a problem.</p>
          <button
            type="button"
            className="text-primary underline text-sm"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

type Mode = "work" | "short" | "long";

const MODE_LABELS: Record<Mode, string> = {
  work: "Focus",
  short: "Short Break",
  long: "Long Break",
};
const MODE_COLORS: Record<Mode, string> = {
  work: "var(--user-accent)",
  short: "oklch(0.65 0.18 150)",
  long: "oklch(0.65 0.18 200)",
};

// Plays a rich 10-second completion alert at the given volume (0-1)
function playCompletionSound(volume: number) {
  try {
    const ctx = new AudioContext();
    // Resume context in case browser suspended it (needed for background tabs)
    ctx.resume();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(
      Math.max(0, Math.min(1, volume)),
      ctx.currentTime,
    );
    masterGain.connect(ctx.destination);

    // Helper: play one note
    const playNote = (
      freq: number,
      startTime: number,
      dur: number,
      type: OscillatorType = "sine",
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(masterGain);
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.7, startTime + 0.05);
      gain.gain.setValueAtTime(0.7, startTime + dur - 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
      osc.start(startTime);
      osc.stop(startTime + dur);
    };

    const t = ctx.currentTime;
    // Chime sequence: ascending arpeggio × 3 with a sustained resonant tone
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    for (let rep = 0; rep < 3; rep++) {
      notes.forEach((freq, i) => {
        playNote(freq, t + rep * 1.0 + i * 0.18, 0.5, "sine");
      });
    }
    // Sustained resonant layer for the full 10 seconds
    playNote(523, t + 3.5, 3.5, "triangle");
    playNote(659, t + 4.0, 3.0, "triangle");
    playNote(784, t + 5.0, 2.5, "triangle");
    playNote(1047, t + 6.5, 2.0, "sine");
    // Final accent
    playNote(1319, t + 9.0, 0.8, "sine");

    setTimeout(() => ctx.close(), 11000);
  } catch {
    /* silently fail */
  }
}

function SettingsPanel({
  settings,
  onChange,
  onClose,
}: {
  settings: PomodoroSettings;
  onChange: (s: PomodoroSettings) => void;
  onClose: () => void;
}) {
  const fields: {
    key: keyof PomodoroSettings;
    label: string;
    min: number;
    max: number;
  }[] = [
    { key: "workDuration", label: "Focus", min: 1, max: 90 },
    { key: "breakDuration", label: "Short Break", min: 1, max: 30 },
    { key: "longBreakDuration", label: "Long Break", min: 1, max: 60 },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card rounded-2xl p-6 w-80 absolute top-0 right-0 z-10 shadow-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Timer Settings</h3>
        <Button
          size="icon"
          variant="ghost"
          className="h-7 w-7"
          onClick={onClose}
          aria-label="Close settings"
          data-ocid="pomodoro.settings_close"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="space-y-4">
        {fields.map(({ key, label, min, max }) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium w-28">{label}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...settings,
                    [key]: Math.max(min, settings[key] - 1),
                  })
                }
                className="w-7 h-7 rounded-full border border-border hover:bg-muted flex items-center justify-center text-sm font-bold transition-smooth"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-mono font-bold">
                {settings[key]}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...settings,
                    [key]: Math.min(max, settings[key] + 1),
                  })
                }
                className="w-7 h-7 rounded-full border border-border hover:bg-muted flex items-center justify-center text-sm font-bold transition-smooth"
              >
                +
              </button>
              <span className="text-xs text-muted-foreground">min</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function PomodoroPageInner() {
  const { data, loading, setData } = usePomodoroStore();
  const settings = data.settings;
  const sessions = data.sessions;

  const modeDurations = useMemo<Record<Mode, number>>(
    () => ({
      work: settings.workDuration,
      short: settings.breakDuration,
      long: settings.longBreakDuration,
    }),
    [settings.workDuration, settings.breakDuration, settings.longBreakDuration],
  );

  const [mode, setMode] = useState<Mode>("work");
  const [seconds, setSeconds] = useState(settings.workDuration * 60);
  const [running, setRunning] = useState(false);
  // 'idle' | 'running' | 'completed' — drives the reliable sound trigger
  const [timerStatus, setTimerStatus] = useState<
    "idle" | "running" | "completed"
  >("idle");
  const [showSettings, setShowSettings] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);
  const volumeRef = useRef(0.6);
  const mutedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const today = format(new Date(), "yyyy-MM-dd");

  const todaySessions = sessions.filter((s) => s.date === today);
  const sessionCount = todaySessions.length;
  const totalFocusMin = todaySessions.reduce((acc, s) => acc + s.workMins, 0);

  const totalSeconds = modeDurations[mode] * 60;

  const resetTimer = useCallback(() => {
    setSeconds(modeDurations[mode] * 60);
    setRunning(false);
  }, [modeDurations, mode]);

  // Keep refs in sync so interval callbacks can read latest values
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset when mode changes
  useEffect(() => {
    setTimerStatus("idle");
    resetTimer();
  }, [mode]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally fires only on timerStatus change; mode/modeDurations/setData read via closure
  useEffect(() => {
    if (timerStatus !== "completed") return;
    if (!mutedRef.current) {
      playCompletionSound(volumeRef.current);
    }
    // Record work session
    if (mode === "work") {
      const newSession: PomodoroSession = {
        date: format(new Date(), "yyyy-MM-dd"),
        workMins: modeDurations.work,
        breakMins: 0,
      };
      setData((prev) => ({
        ...prev,
        sessions: [...prev.sessions, newSession],
      }));
    }
    // intentional: only re-run when timerStatus changes
  }, [timerStatus]);

  useEffect(() => {
    if (running) {
      setTimerStatus("running");
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setRunning(false);
            setTimerStatus("completed"); // ← single reliable trigger point
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running]);

  const handleSettingsChange = (newSettings: PomodoroSettings) => {
    setData((prev) => ({ ...prev, settings: newSettings }));
    if (!running)
      setSeconds(
        newSettings[
          mode === "work"
            ? "workDuration"
            : mode === "short"
              ? "breakDuration"
              : "longBreakDuration"
        ] * 60,
      );
  };

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const progress = seconds / totalSeconds;
  const circumference = 2 * Math.PI * 110;
  const dashoffset = circumference * (1 - progress);
  const modeColor = MODE_COLORS[mode];

  const dotKeys = useMemo(
    () =>
      Array.from(
        { length: Math.max(sessionCount, 4) },
        (_, i) => `session-dot-${i}`,
      ),
    [sessionCount],
  );

  return (
    <div
      className="p-6 flex flex-col items-center gap-8 max-w-lg mx-auto"
      data-ocid="pomodoro.page"
    >
      {loading && <Skeleton className="h-8 w-48 rounded-xl" />}
      <div className="flex items-center justify-between w-full">
        <h1 className="font-display text-2xl font-bold gradient-text">
          Pomodoro Timer
        </h1>
        <div className="relative">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={() => setShowSettings((s) => !s)}
            aria-label="Settings"
            data-ocid="pomodoro.settings_button"
          >
            <Settings className="h-4 w-4" />
          </Button>
          <AnimatePresence>
            {showSettings && (
              <SettingsPanel
                settings={settings}
                onChange={handleSettingsChange}
                onClose={() => setShowSettings(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mode selector */}
      <div className="flex gap-1 glass-card rounded-full p-1">
        {(["work", "short", "long"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setRunning(false);
            }}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-smooth",
              mode === m
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
            data-ocid={`pomodoro.mode.${m}`}
          >
            {MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <motion.div
        className="relative flex items-center justify-center"
        data-ocid="pomodoro.timer"
        animate={{ scale: running ? [1, 1.01, 1] : 1 }}
        transition={{
          duration: 2,
          repeat: running ? Number.POSITIVE_INFINITY : 0,
        }}
      >
        <svg
          width="280"
          height="280"
          className="-rotate-90"
          aria-label="Timer progress"
          role="img"
        >
          <circle
            cx="140"
            cy="140"
            r="110"
            stroke="oklch(var(--border))"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="140"
            cy="140"
            r="110"
            stroke={modeColor}
            strokeWidth="10"
            fill="none"
            strokeOpacity="0.15"
          />
          <circle
            cx="140"
            cy="140"
            r="110"
            stroke={modeColor}
            strokeWidth="10"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
            style={{ filter: `drop-shadow(0 0 8px ${modeColor})` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-mono text-6xl font-bold tracking-tight text-foreground">
            {mins}:{secs}
          </span>
          <span className="text-sm text-muted-foreground mt-1 font-medium">
            {MODE_LABELS[mode]}
          </span>
          <span className="text-xs text-muted-foreground/60 mt-0.5">
            {modeDurations[mode]} min
          </span>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <Button
          size="icon"
          variant="outline"
          className="h-11 w-11 rounded-full"
          onClick={resetTimer}
          aria-label="Reset timer"
          data-ocid="pomodoro.reset_button"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            size="lg"
            className="w-36 h-12 rounded-full text-base font-semibold"
            style={{ background: modeColor }}
            onClick={() => setRunning((r) => !r)}
            data-ocid="pomodoro.play_button"
          >
            {running ? (
              <>
                <Pause className="h-5 w-5 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-5 w-5 mr-2" />
                Start
              </>
            )}
          </Button>
        </motion.div>
        <div className="w-11" />
      </div>

      {/* Sound controls */}
      <div className="w-full glass-card rounded-xl p-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute alert" : "Mute alert"}
          data-ocid="pomodoro.mute_toggle"
          className={cn(
            "shrink-0 h-8 w-8 rounded-full flex items-center justify-center border transition-smooth",
            muted
              ? "border-destructive/50 text-destructive bg-destructive/10"
              : "border-border text-muted-foreground hover:text-foreground hover:bg-muted",
          )}
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => {
            const v = Number(e.target.value) / 100;
            setVolume(v);
            if (v > 0) setMuted(false);
          }}
          disabled={muted}
          className="flex-1 h-1.5 rounded-full accent-primary cursor-pointer disabled:opacity-40"
          aria-label="Alert volume"
          data-ocid="pomodoro.volume_slider"
        />
        <span className="text-xs font-mono text-muted-foreground w-8 text-right">
          {muted ? "OFF" : `${Math.round(volume * 100)}%`}
        </span>
      </div>

      <div className="w-full glass-card rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Timer className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Today's Sessions</span>
          </div>
          <div className="flex items-center gap-3">
            {dotKeys.map((k, i) => (
              <motion.div
                key={k}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className={cn(
                  "h-3 w-3 rounded-full border-2",
                  i < sessionCount
                    ? "border-primary bg-primary shadow-glow"
                    : "border-border/50 bg-transparent",
                )}
              />
            ))}
            <span className="font-bold text-lg ml-1">{sessionCount}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Coffee className="h-3.5 w-3.5" />
          <span>
            {sessionCount === 0
              ? "No sessions yet today — start your first!"
              : sessionCount < 4
                ? `${4 - sessionCount} more until a long break`
                : `Great work! ${sessionCount} sessions completed today`}
          </span>
        </div>
        {totalFocusMin > 0 && (
          <div className="text-xs text-muted-foreground pt-1 border-t border-border/30">
            Total focus time today:{" "}
            <span className="font-semibold text-foreground">
              {totalFocusMin} min
            </span>
          </div>
        )}
      </div>

      {/* Session history */}
      {sessions.length > 0 && (
        <div className="w-full glass-card rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-3">Session History</h3>
          <div className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
            {[...sessions]
              .reverse()
              .slice(0, 20)
              .map((s, i) => (
                <div
                  key={`${s.date}-${i}`}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-muted-foreground">{s.date}</span>
                  <span className="font-medium">{s.workMins} min focus</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function PomodoroPage() {
  return (
    <PomodoroErrorBoundary>
      <PomodoroPageInner />
    </PomodoroErrorBoundary>
  );
}
