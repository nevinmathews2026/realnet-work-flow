import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, I as Input, B as Button, U as ChevronDown, m as ue } from "./index-DU2bXrvN.js";
import { L as Label } from "./label-BKhEZ2OD.js";
import { S as Switch } from "./switch-B_Tv26Oi.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as ClipboardCopy } from "./clipboard-copy-CopR1dvE.js";
import { R as RefreshCw } from "./refresh-cw-CA5fSRoZ.js";
import { C as ChevronUp } from "./chevron-up-Cc5VO3ZM.js";
import "./index-XRQXaYTP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$2);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3", key: "mhlwft" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const ShieldQuestion = createLucideIcon("shield-question", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
  ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5", key: "hbey2j" }],
  ["line", { x1: "5", x2: "9", y1: "14", y2: "18", key: "1hf58s" }],
  ["line", { x1: "7", x2: "4", y1: "17", y2: "20", key: "pidxm4" }],
  ["line", { x1: "3", x2: "5", y1: "19", y2: "21", key: "1pehsh" }]
];
const Swords = createLucideIcon("swords", __iconNode);
const CHAR_SETS = {
  upper: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  upperFull: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghjkmnpqrstuvwxyz",
  lowerFull: "abcdefghijklmnopqrstuvwxyz",
  digits: "23456789",
  digitsFull: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?"
};
function buildPool(opts, excludeSimilar) {
  let pool = "";
  if (opts.upper)
    pool += excludeSimilar ? CHAR_SETS.upper : CHAR_SETS.upperFull;
  if (opts.lower)
    pool += excludeSimilar ? CHAR_SETS.lower : CHAR_SETS.lowerFull;
  if (opts.digits)
    pool += excludeSimilar ? CHAR_SETS.digits : CHAR_SETS.digitsFull;
  if (opts.symbols) pool += CHAR_SETS.symbols;
  return pool;
}
function generate(len, opts, excludeSimilar) {
  const pool = buildPool(opts, excludeSimilar);
  if (!pool) return "";
  const arr = new Uint8Array(len * 2);
  crypto.getRandomValues(arr);
  let pwd = "";
  for (const byte of arr) {
    if (pwd.length >= len) break;
    if (byte < Math.floor(256 / pool.length) * pool.length) {
      pwd += pool[byte % pool.length];
    }
  }
  while (pwd.length < len) {
    const extra = new Uint8Array(1);
    crypto.getRandomValues(extra);
    pwd += pool[extra[0] % pool.length];
  }
  return pwd;
}
function analyzeStrength(pwd) {
  let s = 0;
  if (pwd.length >= 8) s++;
  if (pwd.length >= 12) s++;
  if (pwd.length >= 16) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[a-z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  if (s <= 2)
    return {
      label: "Weak",
      score: 25,
      color: "#ef4444",
      bgClass: "bg-red-500"
    };
  if (s <= 3)
    return {
      label: "Fair",
      score: 45,
      color: "#f59e0b",
      bgClass: "bg-amber-500"
    };
  if (s <= 4)
    return {
      label: "Good",
      score: 65,
      color: "#3b82f6",
      bgClass: "bg-blue-500"
    };
  if (s <= 5)
    return {
      label: "Strong",
      score: 80,
      color: "#10b981",
      bgClass: "bg-emerald-500"
    };
  return {
    label: "Very Strong",
    score: 100,
    color: "#22c55e",
    bgClass: "bg-green-500"
  };
}
function StrengthIcon({ label }) {
  if (label === "Weak") return /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-4 w-4 text-red-500" });
  if (label === "Fair")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldQuestion, { className: "h-4 w-4 text-amber-500" });
  if (label === "Good") return /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "h-4 w-4 text-blue-500" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-emerald-500" });
}
function PasswordPage() {
  const [length, setLength] = reactExports.useState(16);
  const [opts, setOpts] = reactExports.useState({
    upper: true,
    lower: true,
    digits: true,
    symbols: true
  });
  const [excludeSimilar, setExcludeSimilar] = reactExports.useState(false);
  const [password, setPassword] = reactExports.useState(
    () => generate(
      16,
      { upper: true, lower: true, digits: true, symbols: true },
      false
    )
  );
  const [showHistory, setShowHistory] = reactExports.useState(false);
  const [history, setHistory] = reactExports.useState([]);
  const [copied, setCopied] = reactExports.useState(false);
  const regen = () => {
    const pwd = generate(length, opts, excludeSimilar);
    if (!pwd) {
      ue.error("Select at least one character type");
      return;
    }
    setPassword(pwd);
    setHistory((h) => [pwd, ...h].slice(0, 10));
    setCopied(false);
  };
  const copy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    ue.success("Password copied!");
    setTimeout(() => setCopied(false), 2e3);
  };
  const str = analyzeStrength(password);
  const OPT_LABELS = {
    upper: "Uppercase (A-Z)",
    lower: "Lowercase (a-z)",
    digits: "Numbers (0-9)",
    symbols: "Symbols (!@#$)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 max-w-lg mx-auto space-y-6",
      "data-ocid": "password.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Password Generator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: password,
                  readOnly: true,
                  className: "font-mono text-sm pr-24 bg-muted/30",
                  "data-ocid": "password.output"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-2 top-1/2 -translate-y-1/2 flex gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "icon",
                    variant: "ghost",
                    className: "h-7 w-7",
                    onClick: copy,
                    "aria-label": "Copy password",
                    "data-ocid": "password.copy_button",
                    children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "icon",
                    variant: "ghost",
                    className: "h-7 w-7",
                    onClick: regen,
                    "aria-label": "Regenerate",
                    "data-ocid": "password.regen_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-full rounded-full transition-all duration-500 ${str.bgClass}`,
                  style: { width: `${str.score}%` }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StrengthIcon, { label: str.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-medium",
                    style: { color: str.color },
                    children: str.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
                  password.length,
                  " chars"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pwd-length", className: "text-sm flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Length" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "pwd-length",
                type: "range",
                min: 8,
                max: 64,
                value: length,
                onChange: (e) => setLength(Number(e.target.value)),
                className: "w-full accent-primary",
                "data-ocid": "password.length_slider"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "8" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "64" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Character Types" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-2.5", children: [
              Object.keys(opts).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `opt-${k}`, className: "text-sm cursor-pointer", children: OPT_LABELS[k] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    id: `opt-${k}`,
                    checked: opts[k],
                    onCheckedChange: (v) => setOpts((o) => ({ ...o, [k]: v })),
                    "data-ocid": `password.opt.${k}`
                  }
                )
              ] }, k)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-border pt-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "opt-similar", className: "text-sm cursor-pointer", children: "Exclude similar chars (0/O/1/l/I)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    id: "opt-similar",
                    checked: excludeSimilar,
                    onCheckedChange: setExcludeSimilar,
                    "data-ocid": "password.opt.exclude_similar"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              className: "w-full gradient-bg border-0 text-primary-foreground shadow-glow",
              onClick: regen,
              "data-ocid": "password.generate_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4 mr-2" }),
                "Generate New Password"
              ]
            }
          )
        ] }),
        history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowHistory((v) => !v),
              className: "w-full flex items-center justify-between text-sm font-semibold text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": "password.history_toggle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "History (",
                  history.length,
                  ")"
                ] }),
                showHistory ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
              ]
            }
          ),
          showHistory && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 max-h-48 overflow-y-auto scrollbar-thin", children: history.map((pwd, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                navigator.clipboard.writeText(pwd);
                ue.success("Copied!");
              },
              className: "w-full text-left font-mono text-xs px-3 py-2 rounded-lg hover:bg-muted/60 transition-smooth flex items-center justify-between gap-2",
              "data-ocid": `password.history.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-muted-foreground", children: pwd }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "h-3 w-3 flex-shrink-0 text-muted-foreground" })
              ]
            },
            pwd
          )) })
        ] })
      ]
    }
  );
}
export {
  PasswordPage as default
};
