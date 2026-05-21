import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { F as FileInput } from "./file-input-D2v7wRza.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as Copy } from "./copy-WJODksxX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
];
const Minimize2 = createLucideIcon("minimize-2", __iconNode$2);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 16-2 2 2 2", key: "kkc6pm" }],
  ["path", { d: "M3 12h15a3 3 0 1 1 0 6h-4", key: "1cl7v7" }],
  ["path", { d: "M3 18h7", key: "sq21v6" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }]
];
const WrapText = createLucideIcon("wrap-text", __iconNode);
function syntaxHighlight(json) {
  return json.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      if (/^"/.test(match)) {
        if (/:$/.test(match)) return `<span class="json-key">${match}</span>`;
        return `<span class="json-string">${match}</span>`;
      }
      if (/true|false/.test(match))
        return `<span class="json-bool">${match}</span>`;
      if (/null/.test(match))
        return `<span class="json-null">${match}</span>`;
      return `<span class="json-number">${match}</span>`;
    }
  );
}
function parseJSONError(e, _input) {
  const msg = e.message;
  const lineMatch = msg.match(/line (\d+)/i);
  const posMatch = msg.match(/position (\d+)/i);
  let line = null;
  if (lineMatch) line = Number.parseInt(lineMatch[1]);
  else if (posMatch) {
    const pos = Number.parseInt(posMatch[1]);
    line = _input.slice(0, pos).split("\n").length;
  }
  return { message: msg, line };
}
function JSONPage() {
  const [input, setInput] = reactExports.useState("");
  const [output, setOutput] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const [copied, setCopied] = reactExports.useState(false);
  const [charCount, setCharCount] = reactExports.useState({ input: 0, lines: 0 });
  const fileRef = reactExports.useRef(null);
  const process = (mode) => {
    if (!input.trim()) {
      ue.error("Input is empty");
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setError(null);
      if (mode === "validate") {
        ue.success("Valid JSON ✓");
        return;
      }
      const result = mode === "format" ? JSON.stringify(parsed, null, 2) : JSON.stringify(parsed);
      setOutput(result);
      setCharCount({
        input: input.length,
        lines: result.split("\n").length
      });
    } catch (e) {
      setError(parseJSONError(e, input));
      setOutput("");
    }
  };
  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    ue.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2e3);
  };
  const handleClear = () => {
    setInput("");
    setOutput("");
    setError(null);
    setCharCount({ input: 0, lines: 0 });
  };
  const handleFile = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a2;
      setInput((_a2 = ev.target) == null ? void 0 : _a2.result);
    };
    reader.readAsText(file);
    e.target.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "p-6 max-w-7xl mx-auto space-y-5",
      "data-ocid": "json.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "JSON Formatter" }),
          output && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              charCount.input.toLocaleString(),
              " chars"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              charCount.lines.toLocaleString(),
              " lines"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => process("format"),
              className: "gradient-bg text-primary-foreground",
              "data-ocid": "json.format_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(WrapText, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Prettify"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => process("minify"),
              "data-ocid": "json.minify_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize2, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Minify"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => process("validate"),
              "data-ocid": "json.validate_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Validate"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: () => {
                var _a;
                return (_a = fileRef.current) == null ? void 0 : _a.click();
              },
              "data-ocid": "json.import_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Import File"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              accept: ".json,application/json,text/plain",
              className: "hidden",
              onChange: handleFile,
              "aria-label": "Import JSON file"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: handleClear,
              className: "ml-auto text-muted-foreground",
              "data-ocid": "json.clear_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Clear"
              ]
            }
          )
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -4 },
            animate: { opacity: 1, y: 0 },
            className: "flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive",
            "data-ocid": "json.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold shrink-0", children: error.line ? `Line ${error.line}:` : "Error:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error.message })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "json-input",
                  className: "text-xs font-medium text-muted-foreground",
                  children: "Input JSON"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: input.length > 0 ? `${input.length} chars` : "" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex h-[440px] rounded-xl border border-border overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "select-none text-right bg-muted/40 border-r border-border px-2 py-3 text-xs text-muted-foreground font-mono leading-6 overflow-hidden min-w-[2.5rem]",
                  "aria-hidden": "true",
                  children: input.split("\n").map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: line numbers are purely positional
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: i + 1 }, i + 1)
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "json-input",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  placeholder: `{
  "key": "value"
}`,
                  className: "flex-1 resize-none bg-transparent px-3 py-3 font-mono text-sm leading-6 text-foreground outline-none scrollbar-thin",
                  spellCheck: false,
                  "data-ocid": "json.input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "json-output",
                  className: "text-xs font-medium text-muted-foreground",
                  children: "Formatted Output"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "h-6 text-xs gap-1",
                  onClick: handleCopy,
                  disabled: !output,
                  "data-ocid": "json.copy_button",
                  children: [
                    copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3 w-3" }),
                    copied ? "Copied!" : "Copy"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-[440px] rounded-xl border border-border bg-muted/20 overflow-auto scrollbar-thin p-3",
                "data-ocid": "json.output",
                children: output ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "pre",
                  {
                    id: "json-output",
                    className: "font-mono text-sm leading-6 whitespace-pre",
                    dangerouslySetInnerHTML: { __html: syntaxHighlight(output) }
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full flex items-center justify-center text-muted-foreground text-sm",
                    "data-ocid": "json.empty_state",
                    children: "Formatted output will appear here"
                  }
                )
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  JSONPage as default
};
