import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Flag, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ── Helpers ────────────────────────────────────────────────────────
function fmtMs(ms: number): string {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

function fmtCd(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playAlarm() {
  try {
    const ctx = new AudioContext();
    const freqs = [880, 1100, 880, 1100];
    let startTime = ctx.currentTime;
    for (const freq of freqs) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
      osc.start(startTime);
      osc.stop(startTime + 0.3);
      startTime += 0.35;
    }
  } catch {
    // AudioContext not available — silent fallback
  }
}

const CIRC_R = 68;
const CIRC_C = 2 * Math.PI * CIRC_R;

// ── Stopwatch ─────────────────────────────────────────────────────
function StopwatchTab() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);
  const rafRef = useRef<number>(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — elapsed is read via ref for RAF timing
  useEffect(() => {
    if (running) {
      startRef.current = performance.now() - elapsed;
      const tick = () => {
        setElapsed(performance.now() - startRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafRef.current);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  const lap = () => setLaps((l) => [...l, elapsed]);

  return (
    <div className="space-y-4">
      <div
        className="glass-card rounded-2xl p-8 text-center space-y-2"
        data-ocid="stopwatch.display_card"
      >
        <p
          className="font-mono text-5xl font-bold tracking-tight"
          data-ocid="stopwatch.display"
        >
          {fmtMs(elapsed)}
        </p>
        {laps.length > 0 && (
          <p className="text-xs text-muted-foreground font-mono">
            Lap {laps.length}: +{fmtMs(elapsed - (laps[laps.length - 1] ?? 0))}
          </p>
        )}
      </div>

      <div className="flex gap-2 justify-center">
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={reset}
          aria-label="Reset stopwatch"
          data-ocid="stopwatch.reset_button"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="w-28 gradient-bg border-0 text-primary-foreground shadow-glow"
          data-ocid="stopwatch.play_button"
          aria-label={running ? "Pause" : "Start"}
        >
          {running ? (
            <Pause className="h-4 w-4 mr-1.5" />
          ) : (
            <Play className="h-4 w-4 mr-1.5" />
          )}
          {running ? "Pause" : "Start"}
        </Button>
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={lap}
          disabled={!running}
          aria-label="Lap"
          data-ocid="stopwatch.lap_button"
        >
          <Flag className="h-4 w-4" />
        </Button>
      </div>

      {laps.length > 0 && (
        <div className="space-y-1 max-h-56 overflow-y-auto scrollbar-thin">
          {laps.map((l, i) => {
            const lapTime = l - (laps[i - 1] ?? 0);
            return (
              <div
                key={l.toString()}
                className="flex justify-between text-sm px-4 py-2 glass-card rounded-lg"
                data-ocid={`stopwatch.lap.${i + 1}`}
              >
                <span className="text-muted-foreground">Lap {i + 1}</span>
                <span className="font-mono">{fmtMs(lapTime)}</span>
                <span className="font-mono text-muted-foreground">
                  {fmtMs(l)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Countdown ─────────────────────────────────────────────────────
function CountdownTab() {
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");
  const [remaining, setRemaining] = useState(0);
  const [total, setTotal] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            setFinished(true);
            playAlarm();
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const start = () => {
    const h = Number.parseInt(hours) || 0;
    const m = Number.parseInt(minutes) || 0;
    const s = Number.parseInt(seconds) || 0;
    const totalSecs = h * 3600 + m * 60 + s;
    if (totalSecs <= 0) return;
    setTotal(totalSecs);
    setRemaining(totalSecs);
    setFinished(false);
    setRunning(true);
  };

  const pause = () => setRunning(false);

  const reset = () => {
    setRunning(false);
    setRemaining(0);
    setTotal(0);
    setFinished(false);
  };

  const progress = total > 0 ? remaining / total : 0;
  const strokeOffset = CIRC_C * (1 - progress);

  return (
    <div className="space-y-5">
      {/* Time inputs */}
      {!running && remaining === 0 && (
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <p className="text-sm font-medium text-muted-foreground text-center">
            Set Duration
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="cd-hours"
                className="text-xs text-muted-foreground text-center block"
              >
                Hours
              </label>
              <Input
                id="cd-hours"
                type="number"
                min={0}
                max={23}
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="text-center font-mono text-lg"
                data-ocid="stopwatch.cd_hours"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="cd-minutes"
                className="text-xs text-muted-foreground text-center block"
              >
                Minutes
              </label>
              <Input
                id="cd-minutes"
                type="number"
                min={0}
                max={59}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="text-center font-mono text-lg"
                data-ocid="stopwatch.cd_minutes"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="cd-seconds"
                className="text-xs text-muted-foreground text-center block"
              >
                Seconds
              </label>
              <Input
                id="cd-seconds"
                type="number"
                min={0}
                max={59}
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                className="text-center font-mono text-lg"
                data-ocid="stopwatch.cd_seconds"
              />
            </div>
          </div>
        </div>
      )}

      {/* Circle progress */}
      <div
        className="glass-card rounded-2xl p-8 flex flex-col items-center gap-2"
        data-ocid="stopwatch.countdown_display"
      >
        <svg
          width="180"
          height="180"
          aria-label="Countdown progress ring"
          role="img"
        >
          <title>Countdown progress ring</title>
          {/* Background track */}
          <circle
            cx="90"
            cy="90"
            r={CIRC_R}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-border"
          />
          {/* Progress arc */}
          <circle
            cx="90"
            cy="90"
            r={CIRC_R}
            stroke="var(--user-accent)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={CIRC_C}
            strokeDashoffset={strokeOffset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
            className="transition-all duration-1000"
          />
          <text
            x="90"
            y="90"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground font-mono font-bold"
            fontSize="22"
          >
            {fmtCd(remaining)}
          </text>
          {total > 0 && (
            <text
              x="90"
              y="112"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              className="fill-muted-foreground"
            >
              {Math.round(progress * 100)}%
            </text>
          )}
        </svg>

        {finished && (
          <p className="text-sm font-semibold gradient-text animate-pulse">
            ⏰ Time&apos;s up!
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-2 justify-center">
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={reset}
          aria-label="Reset countdown"
          data-ocid="stopwatch.countdown_reset_button"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        {running ? (
          <Button
            type="button"
            onClick={pause}
            className="w-28"
            data-ocid="stopwatch.countdown_pause_button"
            aria-label="Pause countdown"
          >
            <Pause className="h-4 w-4 mr-1.5" />
            Pause
          </Button>
        ) : (
          <Button
            type="button"
            onClick={start}
            disabled={
              Number.parseInt(hours) +
                Number.parseInt(minutes) +
                Number.parseInt(seconds) ===
                0 && remaining === 0
            }
            className="w-28 gradient-bg border-0 text-primary-foreground shadow-glow"
            data-ocid="stopwatch.countdown_start_button"
            aria-label="Start countdown"
          >
            <Play className="h-4 w-4 mr-1.5" />
            {remaining > 0 ? "Resume" : "Start"}
          </Button>
        )}
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────
export default function StopwatchPage() {
  return (
    <div className="p-4 md:p-6 max-w-md mx-auto" data-ocid="stopwatch.page">
      <h1 className="font-display text-2xl font-bold gradient-text mb-6">
        Stopwatch &amp; Timer
      </h1>
      <Tabs defaultValue="stopwatch">
        <TabsList className="w-full mb-6" data-ocid="stopwatch.tabs">
          <TabsTrigger
            value="stopwatch"
            className="flex-1"
            data-ocid="stopwatch.tab.stopwatch"
          >
            Stopwatch
          </TabsTrigger>
          <TabsTrigger
            value="countdown"
            className="flex-1"
            data-ocid="stopwatch.tab.countdown"
          >
            Countdown
          </TabsTrigger>
        </TabsList>
        <TabsContent value="stopwatch">
          <StopwatchTab />
        </TabsContent>
        <TabsContent value="countdown">
          <CountdownTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
