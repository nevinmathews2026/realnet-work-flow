import { g as createLucideIcon, w as makeLocalStore, j as jsxRuntimeExports, r as reactExports, x as Timer, o as Skeleton, B as Button, y as Settings, c as cn, X } from "./index-DU2bXrvN.js";
import { f as format, A as AnimatePresence } from "./format-BGKgS9jt.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
import { P as Pause, a as Play } from "./play-DhqIvSkS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M14 2v2", key: "6buw04" }],
  [
    "path",
    {
      d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
      key: "pwadti"
    }
  ],
  ["path", { d: "M6 2v2", key: "colzsn" }]
];
const Coffee = createLucideIcon("coffee", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode);
const DEFAULT = {
  sessions: [],
  settings: {
    workDuration: 25,
    breakDuration: 5,
    longBreakDuration: 15
  }
};
const usePomodoroStore = makeLocalStore(
  "rnwf:pomodoro",
  DEFAULT
);
class PomodoroErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("PomodoroPage crashed:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "h-10 w-10 mx-auto mb-3 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold mb-2", children: "Pomodoro ran into a problem." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "text-primary underline text-sm",
            onClick: () => this.setState({ hasError: false }),
            children: "Try again"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
const MODE_LABELS = {
  work: "Focus",
  short: "Short Break",
  long: "Long Break"
};
const MODE_COLORS = {
  work: "var(--user-accent)",
  short: "oklch(0.65 0.18 150)",
  long: "oklch(0.65 0.18 200)"
};
function playCompletionSound(volume) {
  try {
    const ctx = new AudioContext();
    ctx.resume();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(
      Math.max(0, Math.min(1, volume)),
      ctx.currentTime
    );
    masterGain.connect(ctx.destination);
    const playNote = (freq, startTime, dur, type = "sine") => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(masterGain);
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.7, startTime + 0.05);
      gain.gain.setValueAtTime(0.7, startTime + dur - 0.08);
      gain.gain.exponentialRampToValueAtTime(1e-3, startTime + dur);
      osc.start(startTime);
      osc.stop(startTime + dur);
    };
    const t = ctx.currentTime;
    const notes = [523, 659, 784, 1047];
    for (let rep = 0; rep < 3; rep++) {
      notes.forEach((freq, i) => {
        playNote(freq, t + rep * 1 + i * 0.18, 0.5, "sine");
      });
    }
    playNote(523, t + 3.5, 3.5, "triangle");
    playNote(659, t + 4, 3, "triangle");
    playNote(784, t + 5, 2.5, "triangle");
    playNote(1047, t + 6.5, 2, "sine");
    playNote(1319, t + 9, 0.8, "sine");
    setTimeout(() => ctx.close(), 11e3);
  } catch {
  }
}
function SettingsPanel({
  settings,
  onChange,
  onClose
}) {
  const fields = [
    { key: "workDuration", label: "Focus", min: 1, max: 90 },
    { key: "breakDuration", label: "Short Break", min: 1, max: 30 },
    { key: "longBreakDuration", label: "Long Break", min: 1, max: 60 }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      className: "glass-card rounded-2xl p-6 w-80 absolute top-0 right-0 z-10 shadow-xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold", children: "Timer Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "h-7 w-7",
              onClick: onClose,
              "aria-label": "Close settings",
              "data-ocid": "pomodoro.settings_close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: fields.map(({ key, label, min, max }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium w-28", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onChange({
                  ...settings,
                  [key]: Math.max(min, settings[key] - 1)
                }),
                className: "w-7 h-7 rounded-full border border-border hover:bg-muted flex items-center justify-center text-sm font-bold transition-smooth",
                children: "−"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-mono font-bold", children: settings[key] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onChange({
                  ...settings,
                  [key]: Math.min(max, settings[key] + 1)
                }),
                className: "w-7 h-7 rounded-full border border-border hover:bg-muted flex items-center justify-center text-sm font-bold transition-smooth",
                children: "+"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "min" })
          ] })
        ] }, key)) })
      ]
    }
  );
}
function PomodoroPageInner() {
  const { data, loading, setData } = usePomodoroStore();
  const settings = data.settings;
  const sessions = data.sessions;
  const modeDurations = reactExports.useMemo(
    () => ({
      work: settings.workDuration,
      short: settings.breakDuration,
      long: settings.longBreakDuration
    }),
    [settings.workDuration, settings.breakDuration, settings.longBreakDuration]
  );
  const [mode, setMode] = reactExports.useState("work");
  const [seconds, setSeconds] = reactExports.useState(settings.workDuration * 60);
  const [running, setRunning] = reactExports.useState(false);
  const [timerStatus, setTimerStatus] = reactExports.useState("idle");
  const [showSettings, setShowSettings] = reactExports.useState(false);
  const [volume, setVolume] = reactExports.useState(0.6);
  const [muted, setMuted] = reactExports.useState(false);
  const volumeRef = reactExports.useRef(0.6);
  const mutedRef = reactExports.useRef(false);
  const intervalRef = reactExports.useRef(null);
  const today = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  const todaySessions = sessions.filter((s) => s.date === today);
  const sessionCount = todaySessions.length;
  const totalFocusMin = todaySessions.reduce((acc, s) => acc + s.workMins, 0);
  const totalSeconds = modeDurations[mode] * 60;
  const resetTimer = reactExports.useCallback(() => {
    setSeconds(modeDurations[mode] * 60);
    setRunning(false);
  }, [modeDurations, mode]);
  reactExports.useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);
  reactExports.useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);
  reactExports.useEffect(() => {
    setTimerStatus("idle");
    resetTimer();
  }, [mode]);
  reactExports.useEffect(() => {
    if (timerStatus !== "completed") return;
    if (!mutedRef.current) {
      playCompletionSound(volumeRef.current);
    }
    if (mode === "work") {
      const newSession = {
        date: format(/* @__PURE__ */ new Date(), "yyyy-MM-dd"),
        workMins: modeDurations.work,
        breakMins: 0
      };
      setData((prev) => ({
        ...prev,
        sessions: [...prev.sessions, newSession]
      }));
    }
  }, [timerStatus]);
  reactExports.useEffect(() => {
    if (running) {
      setTimerStatus("running");
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setRunning(false);
            setTimerStatus("completed");
            return 0;
          }
          return s - 1;
        });
      }, 1e3);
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
  const handleSettingsChange = (newSettings) => {
    setData((prev) => ({ ...prev, settings: newSettings }));
    if (!running)
      setSeconds(
        newSettings[mode === "work" ? "workDuration" : mode === "short" ? "breakDuration" : "longBreakDuration"] * 60
      );
  };
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const progress = seconds / totalSeconds;
  const circumference = 2 * Math.PI * 110;
  const dashoffset = circumference * (1 - progress);
  const modeColor = MODE_COLORS[mode];
  const dotKeys = reactExports.useMemo(
    () => Array.from(
      { length: Math.max(sessionCount, 4) },
      (_, i) => `session-dot-${i}`
    ),
    [sessionCount]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 flex flex-col items-center gap-8 max-w-lg mx-auto",
      "data-ocid": "pomodoro.page",
      children: [
        loading && /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Pomodoro Timer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8",
                onClick: () => setShowSettings((s) => !s),
                "aria-label": "Settings",
                "data-ocid": "pomodoro.settings_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSettings && /* @__PURE__ */ jsxRuntimeExports.jsx(
              SettingsPanel,
              {
                settings,
                onChange: handleSettingsChange,
                onClose: () => setShowSettings(false)
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 glass-card rounded-full p-1", children: ["work", "short", "long"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setMode(m);
              setRunning(false);
            },
            className: cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-smooth",
              mode === m ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": `pomodoro.mode.${m}`,
            children: MODE_LABELS[m]
          },
          m
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative flex items-center justify-center",
            "data-ocid": "pomodoro.timer",
            animate: { scale: running ? [1, 1.01, 1] : 1 },
            transition: {
              duration: 2,
              repeat: running ? Number.POSITIVE_INFINITY : 0
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "280",
                  height: "280",
                  className: "-rotate-90",
                  "aria-label": "Timer progress",
                  role: "img",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "140",
                        cy: "140",
                        r: "110",
                        stroke: "oklch(var(--border))",
                        strokeWidth: "10",
                        fill: "none"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "140",
                        cy: "140",
                        r: "110",
                        stroke: modeColor,
                        strokeWidth: "10",
                        fill: "none",
                        strokeOpacity: "0.15"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "140",
                        cy: "140",
                        r: "110",
                        stroke: modeColor,
                        strokeWidth: "10",
                        fill: "none",
                        strokeDasharray: circumference,
                        strokeDashoffset: dashoffset,
                        strokeLinecap: "round",
                        className: "transition-all duration-1000 ease-linear",
                        style: { filter: `drop-shadow(0 0 8px ${modeColor})` }
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute flex flex-col items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-6xl font-bold tracking-tight text-foreground", children: [
                  mins,
                  ":",
                  secs
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground mt-1 font-medium", children: MODE_LABELS[mode] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground/60 mt-0.5", children: [
                  modeDurations[mode],
                  " min"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "outline",
              className: "h-11 w-11 rounded-full",
              onClick: resetTimer,
              "aria-label": "Reset timer",
              "data-ocid": "pomodoro.reset_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileTap: { scale: 0.95 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "w-36 h-12 rounded-full text-base font-semibold",
              style: { background: modeColor },
              onClick: () => setRunning((r) => !r),
              "data-ocid": "pomodoro.play_button",
              children: running ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-5 w-5 mr-2" }),
                "Pause"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-5 w-5 mr-2" }),
                "Start"
              ] })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full glass-card rounded-xl p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setMuted((m) => !m),
              "aria-label": muted ? "Unmute alert" : "Mute alert",
              "data-ocid": "pomodoro.mute_toggle",
              className: cn(
                "shrink-0 h-8 w-8 rounded-full flex items-center justify-center border transition-smooth",
                muted ? "border-destructive/50 text-destructive bg-destructive/10" : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              ),
              children: muted ? /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              value: Math.round(volume * 100),
              onChange: (e) => {
                const v = Number(e.target.value) / 100;
                setVolume(v);
                if (v > 0) setMuted(false);
              },
              disabled: muted,
              className: "flex-1 h-1.5 rounded-full accent-primary cursor-pointer disabled:opacity-40",
              "aria-label": "Alert volume",
              "data-ocid": "pomodoro.volume_slider"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground w-8 text-right", children: muted ? "OFF" : `${Math.round(volume * 100)}%` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full glass-card rounded-xl p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Today's Sessions" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              dotKeys.map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  transition: { delay: i * 0.08 },
                  className: cn(
                    "h-3 w-3 rounded-full border-2",
                    i < sessionCount ? "border-primary bg-primary shadow-glow" : "border-border/50 bg-transparent"
                  )
                },
                k
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-lg ml-1", children: sessionCount })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coffee, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sessionCount === 0 ? "No sessions yet today — start your first!" : sessionCount < 4 ? `${4 - sessionCount} more until a long break` : `Great work! ${sessionCount} sessions completed today` })
          ] }),
          totalFocusMin > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground pt-1 border-t border-border/30", children: [
            "Total focus time today:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
              totalFocusMin,
              " min"
            ] })
          ] })
        ] }),
        sessions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full glass-card rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold mb-3", children: "Session History" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin", children: [...sessions].reverse().slice(0, 20).map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: s.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                  s.workMins,
                  " min focus"
                ] })
              ]
            },
            `${s.date}-${i}`
          )) })
        ] })
      ]
    }
  );
}
function PomodoroPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PomodoroErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PomodoroPageInner, {}) });
}
export {
  PomodoroPage as default
};
