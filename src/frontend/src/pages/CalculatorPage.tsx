import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Delete, History } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────
type AngleMode = "deg" | "rad";
interface HistEntry {
  expr: string;
  result: string;
}

// ── Math eval ────────────────────────────────────────────────────
function toRad(v: number, mode: AngleMode): number {
  return mode === "deg" ? (v * Math.PI) / 180 : v;
}

function safeCompute(expr: string, mode: AngleMode): string {
  try {
    const cleaned = expr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/π/g, String(Math.PI))
      .replace(/(?<![A-Za-z])e(?![A-Za-z0-9_])/g, String(Math.E))
      .replace(/\^/g, "**")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/abs\(/g, "Math.abs(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/sin\(/g, "__sin(")
      .replace(/cos\(/g, "__cos(")
      .replace(/tan\(/g, "__tan(");
    const __sin = (v: number) => Math.sin(toRad(v, mode));
    const __cos = (v: number) => Math.cos(toRad(v, mode));
    const __tan = (v: number) => Math.tan(toRad(v, mode));
    const fn = new Function(
      "__sin",
      "__cos",
      "__tan",
      `"use strict"; return (${cleaned})`,
    );
    const result = fn(__sin, __cos, __tan) as number;
    if (!Number.isFinite(result)) return "Error";
    const rounded = Math.round(result * 1e10) / 1e10;
    return String(rounded);
  } catch {
    return "Error";
  }
}

// ── Button layout ────────────────────────────────────────────────
const ROWS = [
  ["MC", "MR", "M+", "M−"],
  ["sin(", "cos(", "tan(", "log("],
  ["ln(", "sqrt(", "x²", "1/x"],
  ["π", "e", "abs(", "%"],
  ["(", ")", "±", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="],
];

function btnVariant(
  btn: string,
): "default" | "destructive" | "secondary" | "outline" | "ghost" {
  if (btn === "=") return "default";
  if (btn === "⌫") return "destructive";
  if (["MC", "MR", "M+", "M−"].includes(btn)) return "ghost";
  if (["+", "−", "×", "÷"].includes(btn)) return "secondary";
  if (
    [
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
      "1/x",
    ].includes(btn)
  )
    return "secondary";
  return "outline";
}

// ── Main component ────────────────────────────────────────────────
export default function CalculatorPage() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");
  const [memory, setMemory] = useState("0");
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");
  const [history, setHistory] = useState<HistEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const pushHistory = useCallback((e: string, r: string) => {
    setHistory((h) => [{ expr: e, result: r }, ...h].slice(0, 10));
  }, []);

  const handle = useCallback(
    (btn: string) => {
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
            setMemory((m) =>
              String(Number.parseFloat(m) + Number.parseFloat(r)),
            );
          return;
        }
        case "M−": {
          const r = safeCompute(expr, angleMode);
          if (r !== "Error")
            setMemory((m) =>
              String(Number.parseFloat(m) - Number.parseFloat(r)),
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
          setExpr((e) => (e.startsWith("-") ? e.slice(1) : `-${e}`));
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
    [expr, memory, angleMode, pushHistory],
  );

  // Keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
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
      const charMap: Record<string, string> = { "*": "×", "/": "÷", "-": "−" };
      const mapped = charMap[e.key] ?? e.key;
      if ("/+-*.%()0123456789.".includes(e.key)) handle(mapped);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handle]);

  const display = result && result !== "Error" ? result : expr || "0";
  const subLine =
    result && result !== "Error" ? expr : memory !== "0" ? `M: ${memory}` : "";

  return (
    <div className="p-4 md:p-6 flex justify-center" data-ocid="calculator.page">
      <div className="w-full max-w-sm space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="font-display text-xl font-bold gradient-text">
            Scientific Calculator
          </h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAngleMode((m) => (m === "deg" ? "rad" : "deg"))}
              className={cn(
                "text-xs px-2.5 py-1 rounded-full font-mono font-semibold transition-smooth border",
                angleMode === "deg"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted text-muted-foreground border-border",
              )}
              aria-label="Toggle angle mode"
              data-ocid="calculator.angle_toggle"
            >
              {angleMode.toUpperCase()}
            </button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7"
              onClick={() => setShowHistory((v) => !v)}
              aria-label="Toggle history"
              data-ocid="calculator.history_toggle"
            >
              <History className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Display */}
        <div
          className="glass-card rounded-2xl px-4 py-4 min-h-[6rem] flex flex-col items-end justify-end gap-1"
          data-ocid="calculator.display"
        >
          <p
            className="text-xs text-muted-foreground font-mono w-full text-right truncate"
            data-ocid="calculator.sub"
          >
            {subLine}
          </p>
          <p
            className={cn(
              "font-mono font-bold gradient-text w-full text-right break-all leading-tight",
              display.length > 14
                ? "text-xl"
                : display.length > 9
                  ? "text-2xl"
                  : "text-3xl",
            )}
            data-ocid="calculator.result"
          >
            {display}
          </p>
        </div>

        {/* History panel */}
        {showHistory && (
          <div
            className="glass-card rounded-xl p-3 max-h-36 overflow-y-auto scrollbar-thin space-y-1"
            data-ocid="calculator.history_panel"
          >
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-2">
                No history yet
              </p>
            ) : (
              history.map((h, i) => (
                <button
                  key={h.expr}
                  type="button"
                  onClick={() => {
                    setExpr(h.result);
                    setResult("");
                  }}
                  className="w-full text-right text-xs font-mono px-2 py-1 rounded hover:bg-muted/50 transition-smooth"
                  data-ocid={`calculator.history.${i + 1}`}
                >
                  <span className="text-muted-foreground">{h.expr} = </span>
                  <span className="gradient-text font-semibold">
                    {h.result}
                  </span>
                </button>
              ))
            )}
          </div>
        )}

        {/* AC */}
        <Button
          type="button"
          variant="destructive"
          className="w-full h-9 text-sm"
          onClick={() => {
            setExpr("");
            setResult("");
          }}
          data-ocid="calculator.clear_button"
        >
          AC — Clear All
        </Button>

        {/* Numpad */}
        <div className="grid grid-cols-4 gap-1.5">
          {ROWS.flat().map((btn, i) => (
            <Button
              key={btn}
              type="button"
              variant={btnVariant(btn)}
              className={cn(
                "h-10 text-xs font-mono font-medium transition-smooth",
                btn === "=" && "shadow-glow",
              )}
              onClick={() => handle(btn)}
              aria-label={btn}
              data-ocid={`calculator.btn.${i}`}
            >
              {btn === "⌫" ? <Delete className="h-3.5 w-3.5" /> : btn}
            </Button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Keyboard supported ·{" "}
          <kbd className="font-mono bg-muted px-1 rounded">Enter</kbd> to
          evaluate · <kbd className="font-mono bg-muted px-1 rounded">Esc</kbd>{" "}
          to clear
        </p>
      </div>
    </div>
  );
}
