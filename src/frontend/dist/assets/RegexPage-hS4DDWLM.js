import { r as reactExports, j as jsxRuntimeExports, B as Button, R as BookOpen, I as Input, m as ue, U as ChevronDown } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { C as Copy } from "./copy-WJODksxX.js";
import { C as Check } from "./check-CULmAUyO.js";
import { R as RefreshCcw } from "./refresh-ccw-CjHnolMd.js";
import { L as Lightbulb } from "./lightbulb-BaVMeKGO.js";
import { C as ChevronUp } from "./chevron-up-Cc5VO3ZM.js";
function runRegex(text, pattern, flags) {
  if (!pattern) return { matches: [], error: null };
  try {
    const effectiveFlags = flags.includes("g") ? flags : `${flags}g`;
    const re = new RegExp(pattern, effectiveFlags);
    const results = [];
    let m = re.exec(text);
    let safety = 0;
    while (m !== null && safety++ < 500) {
      results.push({
        fullMatch: m[0],
        groups: m.slice(1),
        namedGroups: m.groups ?? {},
        index: m.index,
        end: m.index + m[0].length
      });
      if (!flags.includes("g")) break;
      m = re.exec(text);
    }
    return { matches: results, error: null };
  } catch (e) {
    return { matches: [], error: e.message };
  }
}
function buildHighlighted(text, matches) {
  if (!matches.length) return [text];
  const parts = [];
  let last = 0;
  for (const m of matches) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "mark",
        {
          className: "bg-primary/30 text-foreground rounded-sm px-0.5 outline outline-1 outline-primary/50",
          children: m.fullMatch
        },
        m.index
      )
    );
    last = m.end;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
const FLAG_OPTIONS = [
  { flag: "g", desc: "Global" },
  { flag: "i", desc: "Case-insensitive" },
  { flag: "m", desc: "Multiline" },
  { flag: "s", desc: "Dotall" }
];
const QUICK_PATTERNS = [
  {
    name: "Email",
    pattern: "[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}",
    flags: "gi"
  },
  { name: "URL", pattern: "https?:\\/\\/[^\\s/$.?#].[^\\s]*", flags: "gi" },
  { name: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", flags: "g" },
  { name: "Date (YYYY-MM-DD)", pattern: "\\d{4}-\\d{2}-\\d{2}", flags: "g" },
  {
    name: "Hex Color",
    pattern: "#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b",
    flags: "gi"
  },
  {
    name: "Phone (US)",
    pattern: "(\\+1[-.\\s]?)?\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}",
    flags: "g"
  },
  { name: "5-letter words", pattern: "\\b\\w{5}\\b", flags: "gi" },
  { name: "Numbers", pattern: "-?\\d+(\\.\\d+)?", flags: "g" }
];
const DEMO_TEXT = `Contact us at support@realnet.ai or visit https://realnet.ai for more info.
Server IP: 192.168.1.100, Date: 2026-05-18.
Colors: #ff5733 and #1a2b3c.
Call: +1 (555) 123-4567 or 555-987-6543.`;
function RegexPage() {
  const [pattern, setPattern] = reactExports.useState("\\b\\w{5}\\b");
  const [flags, setFlags] = reactExports.useState("gi");
  const [text, setText] = reactExports.useState(DEMO_TEXT);
  const [replaceWith, setReplaceWith] = reactExports.useState("");
  const [showRef, setShowRef] = reactExports.useState(false);
  const toggleFlag = (f) => {
    setFlags((prev) => prev.includes(f) ? prev.replace(f, "") : prev + f);
  };
  const { matches, error } = runRegex(text, pattern, flags);
  const highlighted = buildHighlighted(text, matches);
  const replaced = (() => {
    if (!pattern || error) return text;
    try {
      const effectiveFlags = flags.includes("g") ? flags : `${flags}g`;
      return text.replace(new RegExp(pattern, effectiveFlags), replaceWith);
    } catch {
      return text;
    }
  })();
  const copyPattern = () => {
    navigator.clipboard.writeText(`/${pattern}/${flags}`);
    ue.success("Pattern copied!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "regex.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Regex Tester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => {
                setPattern("\\b\\w{5}\\b");
                setFlags("gi");
                setText(DEMO_TEXT);
              },
              "data-ocid": "regex.demo_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Load Demo"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "regex-pattern",
                  className: "text-xs font-medium text-muted-foreground block mb-1.5",
                  children: "Pattern"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center px-3 border border-r-0 border-border rounded-l-lg bg-muted/50 text-muted-foreground text-sm font-mono", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "regex-pattern",
                    value: pattern,
                    onChange: (e) => setPattern(e.target.value),
                    className: "rounded-none border-x-0 font-mono text-sm",
                    placeholder: "Enter regex pattern...",
                    "data-ocid": "regex.pattern_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center px-3 border border-l-0 border-border rounded-r-lg bg-muted/50 text-muted-foreground text-sm font-mono", children: "/" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-9 text-xs shrink-0",
                onClick: copyPattern,
                "data-ocid": "regex.copy_pattern_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Copy"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground self-center", children: "Flags:" }),
            FLAG_OPTIONS.map(({ flag, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: `flag-${flag}`,
                className: "flex items-center gap-1.5 cursor-pointer select-none",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: `flag-${flag}`,
                      type: "checkbox",
                      checked: flags.includes(flag),
                      onChange: () => toggleFlag(flag),
                      className: "rounded border-border accent-primary",
                      "data-ocid": `regex.flag_${flag}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-primary", children: flag }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground ml-1", children: desc })
                  ] })
                ]
              },
              flag
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: error ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", "data-ocid": "regex.error_state", children: [
            "Invalid: ",
            error
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              className: "bg-primary/15 text-primary border-primary/30",
              "data-ocid": "regex.match_count",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 mr-1" }),
                matches.length,
                " match",
                matches.length !== 1 ? "es" : ""
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "regex-test",
              className: "text-xs font-medium text-muted-foreground block mb-1.5",
              children: "Test String"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "regex-test",
              value: text,
              onChange: (e) => setText(e.target.value),
              rows: 5,
              className: "resize-none font-mono text-sm",
              "data-ocid": "regex.test_input"
            }
          )
        ] }),
        matches.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "glass-card rounded-2xl p-5",
            "data-ocid": "regex.highlighted_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground mb-3", children: [
                "Highlighted Matches (",
                matches.length,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm leading-7 whitespace-pre-wrap font-mono",
                  "data-ocid": "regex.highlighted_result",
                  children: highlighted
                }
              )
            ]
          }
        ),
        matches.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: "Match Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-52 overflow-y-auto scrollbar-thin", children: matches.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs font-mono",
              "data-ocid": `regex.match.${m.index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary shrink-0", children: [
                  "@",
                  m.index
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-semibold", children: [
                  '"',
                  m.fullMatch,
                  '"'
                ] }),
                m.groups.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "groups: [",
                  m.groups.map((g) => `"${g ?? ""}"`).join(", "),
                  "]"
                ] }),
                Object.keys(m.namedGroups).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "named: ",
                  JSON.stringify(m.namedGroups)
                ] })
              ]
            },
            m.index
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Replace" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: replaceWith,
                onChange: (e) => setReplaceWith(e.target.value),
                placeholder: "Replace with...",
                className: "font-mono text-sm",
                "data-ocid": "regex.replace_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => {
                  navigator.clipboard.writeText(replaced);
                  ue.success("Replaced text copied!");
                },
                "data-ocid": "regex.replace_copy_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => setText(replaced),
                "data-ocid": "regex.apply_replace_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "h-3.5 w-3.5 mr-1" }),
                  "Apply"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-xl bg-muted/30 border border-border p-3 text-sm font-mono whitespace-pre-wrap max-h-40 overflow-y-auto scrollbar-thin",
              "data-ocid": "regex.replace_result",
              children: replaced
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-smooth",
              onClick: () => setShowRef((v) => !v),
              "data-ocid": "regex.ref_toggle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "h-3.5 w-3.5" }),
                "Quick Patterns",
                showRef ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" })
              ]
            }
          ),
          showRef && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, height: 0 },
              animate: { opacity: 1, height: "auto" },
              className: "mt-3 glass-card rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-2",
              "data-ocid": "regex.ref_panel",
              children: QUICK_PATTERNS.map(({ name, pattern: p, flags: f }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setPattern(p);
                    setFlags(f);
                  },
                  className: "flex items-center gap-3 rounded-lg border border-border bg-background/50 px-3 py-2 text-left hover:bg-muted/40 transition-smooth",
                  "data-ocid": `regex.quick_pattern.${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground shrink-0 w-32", children: name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("code", { className: "text-xs font-mono text-muted-foreground truncate", children: [
                      "/",
                      p,
                      "/",
                      f
                    ] })
                  ]
                },
                name
              ))
            }
          )
        ] })
      ]
    }
  );
}
export {
  RegexPage as default
};
