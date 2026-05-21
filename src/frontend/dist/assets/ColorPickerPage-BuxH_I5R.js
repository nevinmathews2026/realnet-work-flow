import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, P as Plus, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as Copy } from "./copy-WJODksxX.js";
import { H as History } from "./history-K4B447Kb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
  [
    "path",
    { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
  ],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "M10 14h.01", key: "ssrbsk" }],
  ["path", { d: "M15 6h.01", key: "cblpky" }],
  ["path", { d: "M18 9h.01", key: "2061c0" }]
];
const Dices = createLucideIcon("dices", __iconNode);
function hexToRgbParts(hex) {
  return [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16)
  ];
}
function hexToRgb(hex) {
  const [r, g, b] = hexToRgbParts(hex);
  return `rgb(${r}, ${g}, ${b})`;
}
function hexToHsl(hex) {
  let [r, g, b] = hexToRgbParts(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) / 6 : max === g ? ((b - r) / d + 2) / 6 : ((r - g) / d + 4) / 6;
  }
  return `hsl(${Math.round(h * 360)}°, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}
function hueShift(hex, degrees) {
  const [r, g, b] = hexToRgbParts(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = max === min ? 0 : l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === min ? 0 : max === r ? ((g - b) / d + (g < b ? 6 : 0)) / 6 : max === g ? ((b - r) / d + 2) / 6 : ((r - g) / d + 4) / 6;
  h = (h * 360 + degrees) % 360 / 360;
  if (h < 0) h += 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const toRgb = (t) => {
    let tv = t;
    if (tv < 0) tv += 1;
    if (tv > 1) tv -= 1;
    if (tv < 1 / 6) return p + (q - p) * 6 * tv;
    if (tv < 1 / 2) return q;
    if (tv < 2 / 3) return p + (q - p) * (2 / 3 - tv) * 6;
    return p;
  };
  const toHex = (v) => Math.round(v * 255).toString(16).padStart(2, "0");
  return `#${toHex(toRgb(h + 1 / 3))}${toHex(toRgb(h))}${toHex(toRgb(h - 1 / 3))}`;
}
function generateHarmonyPalette(hex) {
  return [
    { name: "Base", color: hex },
    { name: "Complementary", color: hueShift(hex, 180) },
    { name: "Triadic 1", color: hueShift(hex, 120) },
    { name: "Triadic 2", color: hueShift(hex, 240) },
    { name: "Analogous 1", color: hueShift(hex, 30) },
    { name: "Analogous 2", color: hueShift(hex, -30) }
  ];
}
function randomHex() {
  return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`;
}
const HISTORY_KEY = "color_picker_history";
function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function saveHistory(colors) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(colors.slice(0, 8)));
}
function ColorPickerPage() {
  const [color, setColor] = reactExports.useState("#5b8dee");
  const [palette, setPalette] = reactExports.useState([]);
  const [history, setHistory] = reactExports.useState(loadHistory);
  const [copied, setCopied] = reactExports.useState(null);
  const addToHistory = reactExports.useCallback(
    (hex) => {
      const next = [hex, ...history.filter((c) => c !== hex)].slice(0, 8);
      setHistory(next);
      saveHistory(next);
    },
    [history]
  );
  reactExports.useEffect(() => {
    addToHistory(color);
  }, [color, addToHistory]);
  const copy = (val) => {
    navigator.clipboard.writeText(val);
    ue.success(`Copied: ${val}`);
    setCopied(val);
    setTimeout(() => setCopied(null), 2e3);
  };
  const formats = [
    { label: "HEX", id: "hex", val: color },
    { label: "RGB", id: "rgb", val: hexToRgb(color) },
    { label: "HSL", id: "hsl", val: hexToHsl(color) }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "p-6 max-w-2xl mx-auto space-y-6",
      "data-ocid": "colorpicker.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Color Picker & Palette" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-20 w-20 rounded-2xl shadow-glow border border-border",
                  style: { background: color }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: color,
                  onChange: (e) => setColor(e.target.value),
                  className: "absolute inset-0 opacity-0 cursor-pointer w-full h-full rounded-2xl",
                  "aria-label": "Pick a color",
                  "data-ocid": "colorpicker.picker"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 space-y-2", children: formats.map(({ label, id, val }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => copy(val),
                className: "flex w-full items-center gap-3 rounded-lg border border-border bg-background/50 px-3 py-2 hover:bg-muted/40 transition-smooth group",
                "data-ocid": `colorpicker.copy_${id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground w-8 shrink-0", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-sm flex-1 text-left text-foreground", children: val }),
                  copied === val ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-green-500 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 shrink-0 transition-smooth" })
                ]
              },
              label
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-10 w-full rounded-xl border border-border",
              style: {
                background: `linear-gradient(135deg, ${color}, ${hueShift(color, 180)})`
              },
              "aria-label": "Color gradient preview"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: () => setPalette(generateHarmonyPalette(color)),
                variant: "outline",
                className: "flex-1",
                "data-ocid": "colorpicker.palette_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Generate Palette"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                onClick: () => setColor(randomHex()),
                "data-ocid": "colorpicker.random_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Dices, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Random"
                ]
              }
            )
          ] })
        ] }),
        palette.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            className: "glass-card rounded-2xl p-5",
            "data-ocid": "colorpicker.palette_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mb-3", children: "Color Harmony Palette" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 md:grid-cols-6 gap-3", children: palette.map(({ name, color: c }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setColor(c),
                  className: "flex flex-col items-center gap-1.5 group",
                  "data-ocid": `colorpicker.palette_color.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-12 w-full rounded-xl border border-border group-hover:scale-105 transition-smooth shadow-sm",
                        style: { background: c }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-muted-foreground", children: c }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground/70", children: name })
                  ]
                },
                name
              )) })
            ]
          }
        ),
        history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-2xl p-5",
            "data-ocid": "colorpicker.history_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-3.5 w-3.5" }),
                  "Recent Colors"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setHistory([]);
                      saveHistory([]);
                    },
                    className: "text-xs text-muted-foreground hover:text-destructive transition-smooth",
                    "data-ocid": "colorpicker.clear_history_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: history.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setColor(c),
                  title: c,
                  className: "h-8 w-8 rounded-lg border-2 border-transparent hover:border-primary transition-smooth",
                  style: { background: c },
                  "aria-label": `Select color ${c}`,
                  "data-ocid": `colorpicker.history.${i + 1}`
                },
                c
              )) })
            ]
          }
        )
      ]
    }
  );
}
export {
  ColorPickerPage as default
};
