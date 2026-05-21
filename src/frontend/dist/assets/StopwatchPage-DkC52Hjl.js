import { g as createLucideIcon, j as jsxRuntimeExports, r as reactExports, B as Button, I as Input } from "./index-DU2bXrvN.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-NCQYIET0.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
import { P as Pause, a as Play } from "./play-DhqIvSkS.js";
import "./index-XRQXaYTP.js";
import "./index-BmLcfXbI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode);
function fmtMs(ms) {
  const h = Math.floor(ms / 36e5);
  const m = Math.floor(ms % 36e5 / 6e4);
  const s = Math.floor(ms % 6e4 / 1e3);
  const cs = Math.floor(ms % 1e3 / 10);
  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}
function fmtCd(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor(secs % 3600 / 60);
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
      gain.gain.exponentialRampToValueAtTime(1e-3, startTime + 0.3);
      osc.start(startTime);
      osc.stop(startTime + 0.3);
      startTime += 0.35;
    }
  } catch {
  }
}
const CIRC_R = 68;
const CIRC_C = 2 * Math.PI * CIRC_R;
function StopwatchTab() {
  const [elapsed, setElapsed] = reactExports.useState(0);
  const [running, setRunning] = reactExports.useState(false);
  const [laps, setLaps] = reactExports.useState([]);
  const startRef = reactExports.useRef(0);
  const rafRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl p-8 text-center space-y-2",
        "data-ocid": "stopwatch.display_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-5xl font-bold tracking-tight",
              "data-ocid": "stopwatch.display",
              children: fmtMs(elapsed)
            }
          ),
          laps.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
            "Lap ",
            laps.length,
            ": +",
            fmtMs(elapsed - (laps[laps.length - 1] ?? 0))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "icon",
          variant: "outline",
          onClick: reset,
          "aria-label": "Reset stopwatch",
          "data-ocid": "stopwatch.reset_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: () => setRunning((r) => !r),
          className: "w-28 gradient-bg border-0 text-primary-foreground shadow-glow",
          "data-ocid": "stopwatch.play_button",
          "aria-label": running ? "Pause" : "Start",
          children: [
            running ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4 mr-1.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 mr-1.5" }),
            running ? "Pause" : "Start"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "icon",
          variant: "outline",
          onClick: lap,
          disabled: !running,
          "aria-label": "Lap",
          "data-ocid": "stopwatch.lap_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-4 w-4" })
        }
      )
    ] }),
    laps.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 max-h-56 overflow-y-auto scrollbar-thin", children: laps.map((l, i) => {
      const lapTime = l - (laps[i - 1] ?? 0);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex justify-between text-sm px-4 py-2 glass-card rounded-lg",
          "data-ocid": `stopwatch.lap.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Lap ",
              i + 1
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: fmtMs(lapTime) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: fmtMs(l) })
          ]
        },
        l.toString()
      );
    }) })
  ] });
}
function CountdownTab() {
  const [hours, setHours] = reactExports.useState("0");
  const [minutes, setMinutes] = reactExports.useState("5");
  const [seconds, setSeconds] = reactExports.useState("0");
  const [remaining, setRemaining] = reactExports.useState(0);
  const [total, setTotal] = reactExports.useState(0);
  const [running, setRunning] = reactExports.useState(false);
  const [finished, setFinished] = reactExports.useState(false);
  const intervalRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setFinished(true);
            playAlarm();
            return 0;
          }
          return r - 1;
        });
      }, 1e3);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    !running && remaining === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground text-center", children: "Set Duration" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cd-hours",
              className: "text-xs text-muted-foreground text-center block",
              children: "Hours"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cd-hours",
              type: "number",
              min: 0,
              max: 23,
              value: hours,
              onChange: (e) => setHours(e.target.value),
              className: "text-center font-mono text-lg",
              "data-ocid": "stopwatch.cd_hours"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cd-minutes",
              className: "text-xs text-muted-foreground text-center block",
              children: "Minutes"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cd-minutes",
              type: "number",
              min: 0,
              max: 59,
              value: minutes,
              onChange: (e) => setMinutes(e.target.value),
              className: "text-center font-mono text-lg",
              "data-ocid": "stopwatch.cd_minutes"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cd-seconds",
              className: "text-xs text-muted-foreground text-center block",
              children: "Seconds"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cd-seconds",
              type: "number",
              min: 0,
              max: 59,
              value: seconds,
              onChange: (e) => setSeconds(e.target.value),
              className: "text-center font-mono text-lg",
              "data-ocid": "stopwatch.cd_seconds"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl p-8 flex flex-col items-center gap-2",
        "data-ocid": "stopwatch.countdown_display",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "180",
              height: "180",
              "aria-label": "Countdown progress ring",
              role: "img",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Countdown progress ring" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: "90",
                    cy: "90",
                    r: CIRC_R,
                    stroke: "currentColor",
                    strokeWidth: "8",
                    fill: "none",
                    className: "text-border"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: "90",
                    cy: "90",
                    r: CIRC_R,
                    stroke: "var(--user-accent)",
                    strokeWidth: "8",
                    fill: "none",
                    strokeDasharray: CIRC_C,
                    strokeDashoffset: strokeOffset,
                    strokeLinecap: "round",
                    transform: "rotate(-90 90 90)",
                    className: "transition-all duration-1000"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "text",
                  {
                    x: "90",
                    y: "90",
                    textAnchor: "middle",
                    dominantBaseline: "middle",
                    className: "fill-foreground font-mono font-bold",
                    fontSize: "22",
                    children: fmtCd(remaining)
                  }
                ),
                total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "text",
                  {
                    x: "90",
                    y: "112",
                    textAnchor: "middle",
                    dominantBaseline: "middle",
                    fontSize: "11",
                    className: "fill-muted-foreground",
                    children: [
                      Math.round(progress * 100),
                      "%"
                    ]
                  }
                )
              ]
            }
          ),
          finished && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold gradient-text animate-pulse", children: "⏰ Time's up!" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "icon",
          variant: "outline",
          onClick: reset,
          "aria-label": "Reset countdown",
          "data-ocid": "stopwatch.countdown_reset_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
        }
      ),
      running ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: pause,
          className: "w-28",
          "data-ocid": "stopwatch.countdown_pause_button",
          "aria-label": "Pause countdown",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-4 w-4 mr-1.5" }),
            "Pause"
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: start,
          disabled: Number.parseInt(hours) + Number.parseInt(minutes) + Number.parseInt(seconds) === 0 && remaining === 0,
          className: "w-28 gradient-bg border-0 text-primary-foreground shadow-glow",
          "data-ocid": "stopwatch.countdown_start_button",
          "aria-label": "Start countdown",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 mr-1.5" }),
            remaining > 0 ? "Resume" : "Start"
          ]
        }
      )
    ] })
  ] });
}
function StopwatchPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 max-w-md mx-auto", "data-ocid": "stopwatch.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text mb-6", children: "Stopwatch & Timer" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "stopwatch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full mb-6", "data-ocid": "stopwatch.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsTrigger,
          {
            value: "stopwatch",
            className: "flex-1",
            "data-ocid": "stopwatch.tab.stopwatch",
            children: "Stopwatch"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsTrigger,
          {
            value: "countdown",
            className: "flex-1",
            "data-ocid": "stopwatch.tab.countdown",
            children: "Countdown"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "stopwatch", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StopwatchTab, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "countdown", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTab, {}) })
    ] })
  ] });
}
export {
  StopwatchPage as default
};
