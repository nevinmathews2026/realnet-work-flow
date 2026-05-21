import { r as reactExports, j as jsxRuntimeExports, al as Wind, c as cn, B as Button } from "./index-DU2bXrvN.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
import { P as Pause, a as Play } from "./play-DhqIvSkS.js";
const PATTERNS = [
  {
    name: "Box Breathing",
    description: "Equal inhale, hold, exhale, hold — great for focus",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Hold", duration: 4, color: "oklch(0.68 0.22 260)" },
      { label: "Exhale", duration: 4, color: "oklch(0.68 0.22 180)" },
      { label: "Hold", duration: 4, color: "oklch(0.68 0.22 240)" }
    ]
  },
  {
    name: "4-7-8 Breathing",
    description: "Calming pattern — reduces anxiety and helps sleep",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Hold", duration: 7, color: "oklch(0.68 0.22 260)" },
      { label: "Exhale", duration: 8, color: "oklch(0.68 0.22 180)" }
    ]
  },
  {
    name: "Deep Breathing",
    description: "Simple slow inhale and long exhale — instant calm",
    phases: [
      { label: "Inhale", duration: 4, color: "oklch(0.68 0.22 210)" },
      { label: "Exhale", duration: 7, color: "oklch(0.68 0.22 180)" }
    ]
  }
];
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
function BreathingPage() {
  const [patternIdx, setPatternIdx] = reactExports.useState(0);
  const [running, setRunning] = reactExports.useState(false);
  const [phaseIdx, setPhaseIdx] = reactExports.useState(0);
  const [phaseTimer, setPhaseTimer] = reactExports.useState(0);
  const [sessionTime, setSessionTime] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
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
  reactExports.useEffect(() => {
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
    }, 1e3);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, phase.duration, pattern.phases.length]);
  reactExports.useEffect(() => {
    setPhaseTimer(0);
  }, []);
  const circleScale = phase.label === "Inhale" ? 0.7 + progress * 0.3 : phase.label === "Exhale" ? 1 - progress * 0.3 : phase.label === "Hold" && phaseIdx === 1 ? 1 : 0.7;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-2xl mx-auto flex flex-col items-center gap-8",
      "data-ocid": "breathing.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Breathing Exercise" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Guided breathing for calm and focus" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full flex flex-wrap gap-2", children: PATTERNS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setPatternIdx(i);
              reset();
            },
            className: cn(
              "px-4 py-2 rounded-xl text-sm font-medium border transition-smooth",
              patternIdx === i ? "bg-primary/15 border-primary/40 text-primary" : "border-border text-muted-foreground hover:text-foreground hover:bg-muted/60"
            ),
            "data-ocid": `breathing.pattern.${i + 1}`,
            children: p.name
          },
          p.name
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground -mt-4 self-start", children: pattern.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex items-center justify-center",
            style: { width: 260, height: 260 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute rounded-full transition-all",
                  style: {
                    width: 260,
                    height: 260,
                    background: `radial-gradient(circle, ${phase.color}22 0%, transparent 70%)`,
                    transform: `scale(${circleScale})`,
                    transition: running ? "transform 1s ease-in-out" : "none"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute rounded-full shadow-lg",
                  style: {
                    width: 200,
                    height: 200,
                    background: `radial-gradient(circle at 35% 35%, ${phase.color}cc, ${phase.color}88)`,
                    transform: `scale(${circleScale})`,
                    transition: running ? "transform 1s ease-in-out" : "none"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center z-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-white drop-shadow-md", children: phase.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/80 text-lg font-mono", children: [
                  phase.duration - phaseTimer,
                  "s"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: pattern.phases.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-2 rounded-full transition-smooth",
              i === phaseIdx ? "w-6" : "w-2 bg-muted"
            ),
            style: i === phaseIdx ? { background: p.color, width: 24 } : {}
          },
          `${p.label}-${i}`
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "icon",
              onClick: reset,
              "aria-label": "Reset",
              "data-ocid": "breathing.reset_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "lg",
              className: "px-8 rounded-xl",
              onClick: () => setRunning((r) => !r),
              "data-ocid": "breathing.start_button",
              children: [
                running ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-5 w-5 mr-2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-5 w-5 mr-2" }),
                running ? "Pause" : "Start"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-1", children: "Session Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-2xl font-bold text-foreground", children: formatTime(sessionTime) })
        ] })
      ]
    }
  );
}
export {
  BreathingPage as default
};
