import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, c as cn, B as Button } from "./index-DU2bXrvN.js";
import { H as History } from "./history-K4B447Kb.js";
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
      d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
      key: "1yo7s0"
    }
  ],
  ["path", { d: "m12 9 6 6", key: "anjzzh" }],
  ["path", { d: "m18 9-6 6", key: "1fp51s" }]
];
const Delete = createLucideIcon("delete", __iconNode);
function toRad(v, mode) {
  return mode === "deg" ? v * Math.PI / 180 : v;
}
function safeCompute(expr, mode) {
  try {
    const cleaned = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, String(Math.PI)).replace(new RegExp("(?<![A-Za-z])e(?![A-Za-z0-9_])", "g"), String(Math.E)).replace(/\^/g, "**").replace(/sqrt\(/g, "Math.sqrt(").replace(/abs\(/g, "Math.abs(").replace(/log\(/g, "Math.log10(").replace(/ln\(/g, "Math.log(").replace(/sin\(/g, "__sin(").replace(/cos\(/g, "__cos(").replace(/tan\(/g, "__tan(");
    const __sin = (v) => Math.sin(toRad(v, mode));
    const __cos = (v) => Math.cos(toRad(v, mode));
    const __tan = (v) => Math.tan(toRad(v, mode));
    const fn = new Function(
      "__sin",
      "__cos",
      "__tan",
      `"use strict"; return (${cleaned})`
    );
    const result = fn(__sin, __cos, __tan);
    if (!Number.isFinite(result)) return "Error";
    const rounded = Math.round(result * 1e10) / 1e10;
    return String(rounded);
  } catch {
    return "Error";
  }
}
const ROWS = [
  ["MC", "MR", "M+", "M−"],
  ["sin(", "cos(", "tan(", "log("],
  ["ln(", "sqrt(", "x²", "1/x"],
  ["π", "e", "abs(", "%"],
  ["(", ")", "±", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="]
];
function btnVariant(btn) {
  if (btn === "=") return "default";
  if (btn === "⌫") return "destructive";
  if (["MC", "MR", "M+", "M−"].includes(btn)) return "ghost";
  if (["+", "−", "×", "÷"].includes(btn)) return "secondary";
  if ([
    "sin(",
    "cos(",
    "tan(",
    "log(",
    "ln(",
    "sqrt(",
    "abs(",
    "π",
    "e",
    "(",
    ")",
    "±",
    "%",
    "x²",
    "1/x"
  ].includes(btn))
    return "secondary";
  return "outline";
}
function CalculatorPage() {
  const [expr, setExpr] = reactExports.useState("");
  const [result, setResult] = reactExports.useState("");
  const [memory, setMemory] = reactExports.useState("0");
  const [angleMode, setAngleMode] = reactExports.useState("deg");
  const [history, setHistory] = reactExports.useState([]);
  const [showHistory, setShowHistory] = reactExports.useState(false);
  const pushHistory = reactExports.useCallback((e, r) => {
    setHistory((h) => [{ expr: e, result: r }, ...h].slice(0, 10));
  }, []);
  const handle = reactExports.useCallback(
    (btn) => {
      setResult("");
      switch (btn) {
        case "⌫":
          setExpr((e) => e.slice(0, -1));
          return;
        case "AC":
          setExpr("");
          setResult("");
          return;
        case "MC":
          setMemory("0");
          return;
        case "MR":
          setExpr((e) => e + memory);
          return;
        case "M+": {
          const r = safeCompute(expr, angleMode);
          if (r !== "Error")
            setMemory(
              (m) => String(Number.parseFloat(m) + Number.parseFloat(r))
            );
          return;
        }
        case "M−": {
          const r = safeCompute(expr, angleMode);
          if (r !== "Error")
            setMemory(
              (m) => String(Number.parseFloat(m) - Number.parseFloat(r))
            );
          return;
        }
        case "x²":
          setExpr((e) => `(${e})*(${e})`);
          return;
        case "1/x":
          setExpr((e) => `1/(${e})`);
          return;
        case "±":
          setExpr((e) => e.startsWith("-") ? e.slice(1) : `-${e}`);
          return;
        case "=": {
          const r = safeCompute(expr, angleMode);
          setResult(r);
          if (r !== "Error") pushHistory(expr, r);
          return;
        }
        default:
          setExpr((e) => e + btn);
      }
    },
    [expr, memory, angleMode, pushHistory]
  );
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Enter") {
        handle("=");
        return;
      }
      if (e.key === "Backspace") {
        handle("⌫");
        return;
      }
      if (e.key === "Escape") {
        setExpr("");
        setResult("");
        return;
      }
      const charMap = { "*": "×", "/": "÷", "-": "−" };
      const mapped = charMap[e.key] ?? e.key;
      if ("/+-*.%()0123456789.".includes(e.key)) handle(mapped);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handle]);
  const display = result && result !== "Error" ? result : expr || "0";
  const subLine = result && result !== "Error" ? expr : memory !== "0" ? `M: ${memory}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 md:p-6 flex justify-center", "data-ocid": "calculator.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold gradient-text", children: "Scientific Calculator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setAngleMode((m) => m === "deg" ? "rad" : "deg"),
            className: cn(
              "text-xs px-2.5 py-1 rounded-full font-mono font-semibold transition-smooth border",
              angleMode === "deg" ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-muted-foreground border-border"
            ),
            "aria-label": "Toggle angle mode",
            "data-ocid": "calculator.angle_toggle",
            children: angleMode.toUpperCase()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "icon",
            variant: "ghost",
            className: "h-7 w-7",
            onClick: () => setShowHistory((v) => !v),
            "aria-label": "Toggle history",
            "data-ocid": "calculator.history_toggle",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-3.5 w-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl px-4 py-4 min-h-[6rem] flex flex-col items-end justify-end gap-1",
        "data-ocid": "calculator.display",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-muted-foreground font-mono w-full text-right truncate",
              "data-ocid": "calculator.sub",
              children: subLine
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "font-mono font-bold gradient-text w-full text-right break-all leading-tight",
                display.length > 14 ? "text-xl" : display.length > 9 ? "text-2xl" : "text-3xl"
              ),
              "data-ocid": "calculator.result",
              children: display
            }
          )
        ]
      }
    ),
    showHistory && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "glass-card rounded-xl p-3 max-h-36 overflow-y-auto scrollbar-thin space-y-1",
        "data-ocid": "calculator.history_panel",
        children: history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-2", children: "No history yet" }) : history.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              setExpr(h.result);
              setResult("");
            },
            className: "w-full text-right text-xs font-mono px-2 py-1 rounded hover:bg-muted/50 transition-smooth",
            "data-ocid": `calculator.history.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                h.expr,
                " = "
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text font-semibold", children: h.result })
            ]
          },
          h.expr
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: "destructive",
        className: "w-full h-9 text-sm",
        onClick: () => {
          setExpr("");
          setResult("");
        },
        "data-ocid": "calculator.clear_button",
        children: "AC — Clear All"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5", children: ROWS.flat().map((btn, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: btnVariant(btn),
        className: cn(
          "h-10 text-xs font-mono font-medium transition-smooth",
          btn === "=" && "shadow-glow"
        ),
        onClick: () => handle(btn),
        "aria-label": btn,
        "data-ocid": `calculator.btn.${i}`,
        children: btn === "⌫" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Delete, { className: "h-3.5 w-3.5" }) : btn
      },
      btn
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
      "Keyboard supported ·",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "font-mono bg-muted px-1 rounded", children: "Enter" }),
      " to evaluate · ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { className: "font-mono bg-muted px-1 rounded", children: "Esc" }),
      " ",
      "to clear"
    ] })
  ] }) });
}
export {
  CalculatorPage as default
};
