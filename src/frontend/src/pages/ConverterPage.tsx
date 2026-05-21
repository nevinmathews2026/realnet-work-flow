import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRightLeft, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────
type CatKey =
  | "length"
  | "weight"
  | "temperature"
  | "volume"
  | "speed"
  | "area"
  | "time";
interface UnitDef {
  label: string;
  symbol: string;
  factor?: number;
  toBase?: (v: number) => number;
  fromBase?: (v: number) => number;
}

// ── Unit definitions ──────────────────────────────────────────────
const CATS: Record<CatKey, { label: string; units: UnitDef[] }> = {
  length: {
    label: "Length",
    units: [
      { label: "Millimeter", symbol: "mm", factor: 0.001 },
      { label: "Centimeter", symbol: "cm", factor: 0.01 },
      { label: "Meter", symbol: "m", factor: 1 },
      { label: "Kilometer", symbol: "km", factor: 1000 },
      { label: "Inch", symbol: "in", factor: 0.0254 },
      { label: "Foot", symbol: "ft", factor: 0.3048 },
      { label: "Yard", symbol: "yd", factor: 0.9144 },
      { label: "Mile", symbol: "mi", factor: 1609.344 },
    ],
  },
  weight: {
    label: "Weight",
    units: [
      { label: "Milligram", symbol: "mg", factor: 0.000001 },
      { label: "Gram", symbol: "g", factor: 0.001 },
      { label: "Kilogram", symbol: "kg", factor: 1 },
      { label: "Metric Ton", symbol: "t", factor: 1000 },
      { label: "Ounce", symbol: "oz", factor: 0.0283495 },
      { label: "Pound", symbol: "lb", factor: 0.453592 },
      { label: "Stone", symbol: "st", factor: 6.35029 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      {
        label: "Celsius",
        symbol: "°C",
        toBase: (v) => v,
        fromBase: (v) => v,
      },
      {
        label: "Fahrenheit",
        symbol: "°F",
        toBase: (v) => ((v - 32) * 5) / 9,
        fromBase: (v) => (v * 9) / 5 + 32,
      },
      {
        label: "Kelvin",
        symbol: "K",
        toBase: (v) => v - 273.15,
        fromBase: (v) => v + 273.15,
      },
    ],
  },
  volume: {
    label: "Volume",
    units: [
      { label: "Milliliter", symbol: "mL", factor: 0.001 },
      { label: "Liter", symbol: "L", factor: 1 },
      { label: "Cubic Meter", symbol: "m\u00b3", factor: 1000 },
      { label: "Fluid Ounce", symbol: "fl oz", factor: 0.0295735 },
      { label: "Cup", symbol: "cup", factor: 0.236588 },
      { label: "Pint", symbol: "pt", factor: 0.473176 },
      { label: "Quart", symbol: "qt", factor: 0.946353 },
      { label: "Gallon", symbol: "gal", factor: 3.78541 },
    ],
  },
  speed: {
    label: "Speed",
    units: [
      { label: "m/s", symbol: "m/s", factor: 1 },
      { label: "km/h", symbol: "km/h", factor: 1 / 3.6 },
      { label: "mph", symbol: "mph", factor: 0.44704 },
      { label: "Knot", symbol: "kn", factor: 0.514444 },
      { label: "ft/s", symbol: "ft/s", factor: 0.3048 },
      { label: "Mach", symbol: "M", factor: 340.29 },
    ],
  },
  area: {
    label: "Area",
    units: [
      { label: "sq mm", symbol: "mm\u00b2", factor: 0.000001 },
      { label: "sq cm", symbol: "cm\u00b2", factor: 0.0001 },
      { label: "sq meter", symbol: "m\u00b2", factor: 1 },
      { label: "sq km", symbol: "km\u00b2", factor: 1_000_000 },
      { label: "sq inch", symbol: "in\u00b2", factor: 0.00064516 },
      { label: "sq foot", symbol: "ft\u00b2", factor: 0.092903 },
      { label: "Acre", symbol: "ac", factor: 4046.86 },
      { label: "Hectare", symbol: "ha", factor: 10_000 },
    ],
  },
  time: {
    label: "Time",
    units: [
      { label: "Millisecond", symbol: "ms", factor: 0.001 },
      { label: "Second", symbol: "s", factor: 1 },
      { label: "Minute", symbol: "min", factor: 60 },
      { label: "Hour", symbol: "h", factor: 3600 },
      { label: "Day", symbol: "d", factor: 86400 },
      { label: "Week", symbol: "wk", factor: 604800 },
      { label: "Month", symbol: "mo", factor: 2629800 },
      { label: "Year", symbol: "yr", factor: 31557600 },
    ],
  },
};

function doConvert(value: number, from: UnitDef, to: UnitDef): number {
  if (from.toBase && to.fromBase) return to.fromBase(from.toBase(value));
  return (value * (from.factor ?? 1)) / (to.factor ?? 1);
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return "N/A";
  if (Math.abs(n) >= 1e10 || (Math.abs(n) < 0.0001 && n !== 0)) {
    return n.toExponential(6);
  }
  return String(Number.parseFloat(n.toFixed(10)));
}

const CAT_KEYS = Object.keys(CATS) as CatKey[];

export default function ConverterPage() {
  const [cat, setCat] = useState<CatKey>("length");
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);
  const [fromVal, setFromVal] = useState("");
  const [toVal, setToVal] = useState("");

  const units = CATS[cat].units;

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally reset on cat change only
  useEffect(() => {
    setFromIdx(0);
    setToIdx(1);
    setFromVal("");
    setToVal("");
  }, [cat]);

  const onFromChange = (v: string) => {
    setFromVal(v);
    if (v === "" || Number.isNaN(Number(v))) {
      setToVal("");
      return;
    }
    setToVal(fmt(doConvert(Number(v), units[fromIdx], units[toIdx])));
  };

  const onToChange = (v: string) => {
    setToVal(v);
    if (v === "" || Number.isNaN(Number(v))) {
      setFromVal("");
      return;
    }
    setFromVal(fmt(doConvert(Number(v), units[toIdx], units[fromIdx])));
  };

  const onFromUnit = (i: number) => {
    setFromIdx(i);
    if (fromVal !== "")
      setToVal(fmt(doConvert(Number(fromVal), units[i], units[toIdx])));
  };

  const onToUnit = (i: number) => {
    setToIdx(i);
    if (fromVal !== "")
      setToVal(fmt(doConvert(Number(fromVal), units[fromIdx], units[i])));
  };

  const swap = () => {
    setFromIdx(toIdx);
    setToIdx(fromIdx);
    setFromVal(toVal);
    setToVal(fromVal);
  };

  return (
    <div
      className="p-4 md:p-6 max-w-2xl mx-auto space-y-6"
      data-ocid="converter.page"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold gradient-text">
          Unit Converter
        </h1>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={() => {
            setFromVal("");
            setToVal("");
          }}
          aria-label="Reset values"
          data-ocid="converter.reset_button"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {CAT_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCat(k)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-smooth ${
              cat === k
                ? "gradient-bg text-primary-foreground shadow-glow"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            }`}
            data-ocid={`converter.cat.${k}`}
          >
            {CATS[k].label}
          </button>
        ))}
      </div>

      {/* Converter card */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end">
          {/* From */}
          <div className="space-y-2">
            <label
              className="text-xs font-medium text-muted-foreground"
              htmlFor="from-unit"
            >
              From
            </label>
            <select
              id="from-unit"
              value={fromIdx}
              onChange={(e) => onFromUnit(Number(e.target.value))}
              className="w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none"
              data-ocid="converter.from_select"
            >
              {units.map((u, i) => (
                <option key={`from-${u.symbol}`} value={i}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
            <Input
              type="number"
              placeholder="Enter value"
              value={fromVal}
              onChange={(e) => onFromChange(e.target.value)}
              className="text-lg font-mono"
              data-ocid="converter.from_input"
            />
          </div>

          {/* Swap */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={swap}
            aria-label="Swap units"
            className="mb-0.5"
            data-ocid="converter.swap_button"
          >
            <ArrowRightLeft className="h-4 w-4" />
          </Button>

          {/* To */}
          <div className="space-y-2">
            <label
              className="text-xs font-medium text-muted-foreground"
              htmlFor="to-unit"
            >
              To
            </label>
            <select
              id="to-unit"
              value={toIdx}
              onChange={(e) => onToUnit(Number(e.target.value))}
              className="w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none"
              data-ocid="converter.to_select"
            >
              {units.map((u, i) => (
                <option key={`to-${u.symbol}`} value={i}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
            <Input
              type="number"
              placeholder="Result"
              value={toVal}
              onChange={(e) => onToChange(e.target.value)}
              className="text-lg font-mono"
              data-ocid="converter.to_input"
            />
          </div>
        </div>

        {/* Result banner */}
        {fromVal !== "" && toVal !== "" && (
          <div
            className="rounded-xl bg-primary/10 border border-primary/20 px-5 py-4 text-center"
            data-ocid="converter.result"
          >
            <p className="text-sm text-muted-foreground">
              {fromVal} {units[fromIdx].symbol}
            </p>
            <p className="font-display text-3xl font-bold gradient-text my-1">
              {toVal} {units[toIdx].symbol}
            </p>
            <p className="text-xs text-muted-foreground">
              1 {units[fromIdx].symbol} ={" "}
              {fmt(doConvert(1, units[fromIdx], units[toIdx]))}{" "}
              {units[toIdx].symbol}
            </p>
          </div>
        )}
      </div>

      {/* Quick reference */}
      <div className="glass-card rounded-2xl p-4">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">
          Quick Reference
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {units.map((u, i) => {
            if (i === fromIdx) return null;
            const ref =
              fromVal !== ""
                ? fmt(doConvert(Number(fromVal), units[fromIdx], u))
                : "—";
            return (
              <button
                key={`ref-${u.symbol}`}
                type="button"
                onClick={() => onToUnit(i)}
                className="text-left px-3 py-2 rounded-lg bg-muted/40 hover:bg-muted/70 transition-smooth"
                data-ocid={`converter.ref.${i}`}
              >
                <p className="text-xs text-muted-foreground">{u.label}</p>
                <p className="text-sm font-mono font-semibold text-foreground truncate">
                  {ref} {u.symbol}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
