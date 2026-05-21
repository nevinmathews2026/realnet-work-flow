import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Pause, Play, RotateCcw, Wind } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type BreathingPattern = {
  name: string;
  description: string;
  phases: { label: string; duration: number; color: string }[];
};

const PATTERNS: BreathingPattern[] = [
  {
    name: "Box Breathing",
    description: "Equal inhale, hold, exhale, hold — great for focus",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Hold", duration: 4, color: "oklch(0.68 0.22 260)" },
      { label: "Exhale", duration: 4, color: "oklch(0.68 0.22 180)" },
      { label: "Hold", duration: 4, color: "oklch(0.68 0.22 240)" },
    ],
  },
  {
    name: "4-7-8 Breathing",
    description: "Calming pattern — reduces anxiety and helps sleep",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Hold", duration: 7, color: "oklch(0.68 0.22 260)" },
      { label: "Exhale", duration: 8, color: "oklch(0.68 0.22 180)" },
    ],
  },
  {
    name: "Deep Breathing",
    description: "Simple slow inhale and long exhale — instant calm",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Exhale", duration: 7, color: "oklch(0.68 0.22 180)" },
    ],
  },
];

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function BreathingPage() {
  const [patternIdx, setPatternIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [phaseTimer, setPhaseTimer] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pattern = PATTERNS[patternIdx];
  const phase = pattern.phases[phaseIdx];
  const progress = phaseTimer / phase.duration;

  const reset = () => {
    setRunning(false);
    setPhaseIdx(0);
    setPhaseTimer(0);
    setSessionTime(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setPhaseTimer((prev) => {
        const next = prev + 1;
        if (next >= phase.duration) {
          setPhaseIdx((pi) => (pi + 1) % pattern.phases.length);
          return 0;
        }
        return next;
      });
      setSessionTime((t) => t + 1);
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, phase.duration, pattern.phases.length]);

  // Reset phase timer when phaseIdx changes
  useEffect(() => {
    setPhaseTimer(0);
  }, []);

  const circleScale =
    phase.label === "Inhale"
      ? 0.7 + progress * 0.3
      : phase.label === "Exhale"
        ? 1.0 - progress * 0.3
        : phase.label === "Hold" && phaseIdx === 1
          ? 1.0
          : 0.7;

  return (
    <div
      className="p-6 max-w-2xl mx-auto flex flex-col items-center gap-8"
      data-ocid="breathing.page"
    >
      <div className="w-full flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Wind className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Breathing Exercise
          </h1>
          <p className="text-sm text-muted-foreground">
            Guided breathing for calm and focus
          </p>
        </div>
      </div>

      {/* Pattern selector */}
      <div className="w-full flex flex-wrap gap-2">
        {PATTERNS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setPatternIdx(i);
              reset();
            }}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium border transition-smooth",
              patternIdx === i
                ? "bg-primary/15 border-primary/40 text-primary"
                : "border-border text-muted-foreground hover:text-foreground hover:bg-muted/60",
            )}
            data-ocid={`breathing.pattern.${i + 1}`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground -mt-4 self-start">
        {pattern.description}
      </p>

      {/* Breathing circle */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: 260, height: 260 }}
      >
        {/* Outer glow ring */}
        <div
          className="absolute rounded-full transition-all"
          style={{
            width: 260,
            height: 260,
            background: `radial-gradient(circle, ${phase.color}22 0%, transparent 70%)`,
            transform: `scale(${circleScale})`,
            transition: running ? "transform 1s ease-in-out" : "none",
          }}
        />
        {/* Main circle */}
        <div
          className="absolute rounded-full shadow-lg"
          style={{
            width: 200,
            height: 200,
            background: `radial-gradient(circle at 35% 35%, ${phase.color}cc, ${phase.color}88)`,
            transform: `scale(${circleScale})`,
            transition: running ? "transform 1s ease-in-out" : "none",
          }}
        />
        {/* Phase label */}
        <div className="relative text-center z-10">
          <p className="font-display text-2xl font-bold text-white drop-shadow-md">
            {phase.label}
          </p>
          <p className="text-white/80 text-lg font-mono">
            {phase.duration - phaseTimer}s
          </p>
        </div>
      </div>

      {/* Phase dots */}
      <div className="flex gap-3">
        {pattern.phases.map((p, i) => (
          <div
            key={`${p.label}-${i}`}
            className={cn(
              "h-2 rounded-full transition-smooth",
              i === phaseIdx ? "w-6" : "w-2 bg-muted",
            )}
            style={i === phaseIdx ? { background: p.color, width: 24 } : {}}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={reset}
          aria-label="Reset"
          data-ocid="breathing.reset_button"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          size="lg"
          className="px-8 rounded-xl"
          onClick={() => setRunning((r) => !r)}
          data-ocid="breathing.start_button"
        >
          {running ? (
            <Pause className="h-5 w-5 mr-2" />
          ) : (
            <Play className="h-5 w-5 mr-2" />
          )}
          {running ? "Pause" : "Start"}
        </Button>
      </div>

      {/* Session timer */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
          Session Time
        </p>
        <p className="font-mono text-2xl font-bold text-foreground">
          {formatTime(sessionTime)}
        </p>
      </div>
    </div>
  );
}
