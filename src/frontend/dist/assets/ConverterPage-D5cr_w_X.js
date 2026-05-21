import { r as reactExports, j as jsxRuntimeExports, B as Button, I as Input, a9 as ArrowRightLeft } from "./index-DU2bXrvN.js";
import { R as RefreshCw } from "./refresh-cw-CA5fSRoZ.js";
const CATS = {
  length: {
    label: "Length",
    units: [
      { label: "Millimeter", symbol: "mm", factor: 1e-3 },
      { label: "Centimeter", symbol: "cm", factor: 0.01 },
      { label: "Meter", symbol: "m", factor: 1 },
      { label: "Kilometer", symbol: "km", factor: 1e3 },
      { label: "Inch", symbol: "in", factor: 0.0254 },
      { label: "Foot", symbol: "ft", factor: 0.3048 },
      { label: "Yard", symbol: "yd", factor: 0.9144 },
      { label: "Mile", symbol: "mi", factor: 1609.344 }
    ]
  },
  weight: {
    label: "Weight",
    units: [
      { label: "Milligram", symbol: "mg", factor: 1e-6 },
      { label: "Gram", symbol: "g", factor: 1e-3 },
      { label: "Kilogram", symbol: "kg", factor: 1 },
      { label: "Metric Ton", symbol: "t", factor: 1e3 },
      { label: "Ounce", symbol: "oz", factor: 0.0283495 },
      { label: "Pound", symbol: "lb", factor: 0.453592 },
      { label: "Stone", symbol: "st", factor: 6.35029 }
    ]
  },
  temperature: {
    label: "Temperature",
    units: [
      {
        label: "Celsius",
        symbol: "°C",
        toBase: (v) => v,
        fromBase: (v) => v
      },
      {
        label: "Fahrenheit",
        symbol: "°F",
        toBase: (v) => (v - 32) * 5 / 9,
        fromBase: (v) => v * 9 / 5 + 32
      },
      {
        label: "Kelvin",
        symbol: "K",
        toBase: (v) => v - 273.15,
        fromBase: (v) => v + 273.15
      }
    ]
  },
  volume: {
    label: "Volume",
    units: [
      { label: "Milliliter", symbol: "mL", factor: 1e-3 },
      { label: "Liter", symbol: "L", factor: 1 },
      { label: "Cubic Meter", symbol: "m³", factor: 1e3 },
      { label: "Fluid Ounce", symbol: "fl oz", factor: 0.0295735 },
      { label: "Cup", symbol: "cup", factor: 0.236588 },
      { label: "Pint", symbol: "pt", factor: 0.473176 },
      { label: "Quart", symbol: "qt", factor: 0.946353 },
      { label: "Gallon", symbol: "gal", factor: 3.78541 }
    ]
  },
  speed: {
    label: "Speed",
    units: [
      { label: "m/s", symbol: "m/s", factor: 1 },
      { label: "km/h", symbol: "km/h", factor: 1 / 3.6 },
      { label: "mph", symbol: "mph", factor: 0.44704 },
      { label: "Knot", symbol: "kn", factor: 0.514444 },
      { label: "ft/s", symbol: "ft/s", factor: 0.3048 },
      { label: "Mach", symbol: "M", factor: 340.29 }
    ]
  },
  area: {
    label: "Area",
    units: [
      { label: "sq mm", symbol: "mm²", factor: 1e-6 },
      { label: "sq cm", symbol: "cm²", factor: 1e-4 },
      { label: "sq meter", symbol: "m²", factor: 1 },
      { label: "sq km", symbol: "km²", factor: 1e6 },
      { label: "sq inch", symbol: "in²", factor: 64516e-8 },
      { label: "sq foot", symbol: "ft²", factor: 0.092903 },
      { label: "Acre", symbol: "ac", factor: 4046.86 },
      { label: "Hectare", symbol: "ha", factor: 1e4 }
    ]
  },
  time: {
    label: "Time",
    units: [
      { label: "Millisecond", symbol: "ms", factor: 1e-3 },
      { label: "Second", symbol: "s", factor: 1 },
      { label: "Minute", symbol: "min", factor: 60 },
      { label: "Hour", symbol: "h", factor: 3600 },
      { label: "Day", symbol: "d", factor: 86400 },
      { label: "Week", symbol: "wk", factor: 604800 },
      { label: "Month", symbol: "mo", factor: 2629800 },
      { label: "Year", symbol: "yr", factor: 31557600 }
    ]
  }
};
function doConvert(value, from, to) {
  if (from.toBase && to.fromBase) return to.fromBase(from.toBase(value));
  return value * (from.factor ?? 1) / (to.factor ?? 1);
}
function fmt(n) {
  if (!Number.isFinite(n)) return "N/A";
  if (Math.abs(n) >= 1e10 || Math.abs(n) < 1e-4 && n !== 0) {
    return n.toExponential(6);
  }
  return String(Number.parseFloat(n.toFixed(10)));
}
const CAT_KEYS = Object.keys(CATS);
function ConverterPage() {
  const [cat, setCat] = reactExports.useState("length");
  const [fromIdx, setFromIdx] = reactExports.useState(0);
  const [toIdx, setToIdx] = reactExports.useState(1);
  const [fromVal, setFromVal] = reactExports.useState("");
  const [toVal, setToVal] = reactExports.useState("");
  const units = CATS[cat].units;
  reactExports.useEffect(() => {
    setFromIdx(0);
    setToIdx(1);
    setFromVal("");
    setToVal("");
  }, [cat]);
  const onFromChange = (v) => {
    setFromVal(v);
    if (v === "" || Number.isNaN(Number(v))) {
      setToVal("");
      return;
    }
    setToVal(fmt(doConvert(Number(v), units[fromIdx], units[toIdx])));
  };
  const onToChange = (v) => {
    setToVal(v);
    if (v === "" || Number.isNaN(Number(v))) {
      setFromVal("");
      return;
    }
    setFromVal(fmt(doConvert(Number(v), units[toIdx], units[fromIdx])));
  };
  const onFromUnit = (i) => {
    setFromIdx(i);
    if (fromVal !== "")
      setToVal(fmt(doConvert(Number(fromVal), units[i], units[toIdx])));
  };
  const onToUnit = (i) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 max-w-2xl mx-auto space-y-6",
      "data-ocid": "converter.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Unit Converter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "icon",
              variant: "ghost",
              onClick: () => {
                setFromVal("");
                setToVal("");
              },
              "aria-label": "Reset values",
              "data-ocid": "converter.reset_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: CAT_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setCat(k),
            className: `px-3.5 py-1.5 rounded-full text-sm font-medium transition-smooth ${cat === k ? "gradient-bg text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground hover:bg-muted/70"}`,
            "data-ocid": `converter.cat.${k}`,
            children: CATS[k].label
          },
          k
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_1fr] gap-3 items-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "text-xs font-medium text-muted-foreground",
                  htmlFor: "from-unit",
                  children: "From"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "from-unit",
                  value: fromIdx,
                  onChange: (e) => onFromUnit(Number(e.target.value)),
                  className: "w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none",
                  "data-ocid": "converter.from_select",
                  children: units.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i, children: [
                    u.label,
                    " (",
                    u.symbol,
                    ")"
                  ] }, `from-${u.symbol}`))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  placeholder: "Enter value",
                  value: fromVal,
                  onChange: (e) => onFromChange(e.target.value),
                  className: "text-lg font-mono",
                  "data-ocid": "converter.from_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "icon",
                onClick: swap,
                "aria-label": "Swap units",
                className: "mb-0.5",
                "data-ocid": "converter.swap_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "text-xs font-medium text-muted-foreground",
                  htmlFor: "to-unit",
                  children: "To"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "to-unit",
                  value: toIdx,
                  onChange: (e) => onToUnit(Number(e.target.value)),
                  className: "w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none",
                  "data-ocid": "converter.to_select",
                  children: units.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: i, children: [
                    u.label,
                    " (",
                    u.symbol,
                    ")"
                  ] }, `to-${u.symbol}`))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  placeholder: "Result",
                  value: toVal,
                  onChange: (e) => onToChange(e.target.value),
                  className: "text-lg font-mono",
                  "data-ocid": "converter.to_input"
                }
              )
            ] })
          ] }),
          fromVal !== "" && toVal !== "" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl bg-primary/10 border border-primary/20 px-5 py-4 text-center",
              "data-ocid": "converter.result",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  fromVal,
                  " ",
                  units[fromIdx].symbol
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-3xl font-bold gradient-text my-1", children: [
                  toVal,
                  " ",
                  units[toIdx].symbol
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "1 ",
                  units[fromIdx].symbol,
                  " =",
                  " ",
                  fmt(doConvert(1, units[fromIdx], units[toIdx])),
                  " ",
                  units[toIdx].symbol
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground mb-3", children: "Quick Reference" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-2", children: units.map((u, i) => {
            if (i === fromIdx) return null;
            const ref = fromVal !== "" ? fmt(doConvert(Number(fromVal), units[fromIdx], u)) : "—";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => onToUnit(i),
                className: "text-left px-3 py-2 rounded-lg bg-muted/40 hover:bg-muted/70 transition-smooth",
                "data-ocid": `converter.ref.${i}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: u.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-semibold text-foreground truncate", children: [
                    ref,
                    " ",
                    u.symbol
                  ] })
                ]
              },
              `ref-${u.symbol}`
            );
          }) })
        ] })
      ]
    }
  );
}
export {
  ConverterPage as default
};
