import { g as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { S as Switch } from "./switch-B_Tv26Oi.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-NCQYIET0.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { F as FileInput } from "./file-input-D2v7wRza.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as Copy } from "./copy-WJODksxX.js";
import { R as RefreshCcw } from "./refresh-ccw-CjHnolMd.js";
import "./index-XRQXaYTP.js";
import "./index-BmLcfXbI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function toBase64(str, urlSafe) {
  try {
    let encoded = btoa(unescape(encodeURIComponent(str)));
    if (urlSafe) encoded = encoded.replace(/\+/g, "-").replace(/=/g, "_");
    return encoded;
  } catch {
    return "Invalid input";
  }
}
function fromBase64(str, urlSafe) {
  try {
    let s = str.trim();
    if (urlSafe) s = s.replace(/-/g, "+").replace(/_/g, "=");
    return decodeURIComponent(escape(atob(s)));
  } catch {
    return "Invalid Base64 input";
  }
}
function isLikelyBase64(str) {
  return /^[A-Za-z0-9+/\-_]+=*$/.test(str.trim()) && str.length % 4 === 0;
}
function Base64Page() {
  const [encodeIn, setEncodeIn] = reactExports.useState("");
  const [decodeIn, setDecodeIn] = reactExports.useState("");
  const [urlSafe, setUrlSafe] = reactExports.useState(false);
  const [autoDetect, setAutoDetect] = reactExports.useState(true);
  const [copiedEncode, setCopiedEncode] = reactExports.useState(false);
  const [copiedDecode, setCopiedDecode] = reactExports.useState(false);
  const [activeTab, setActiveTab] = reactExports.useState("encode");
  const fileRef = reactExports.useRef(null);
  const encoded = toBase64(encodeIn, urlSafe);
  const decoded = fromBase64(decodeIn, urlSafe);
  const isBase64Input = autoDetect && encodeIn.length > 0 && isLikelyBase64(encodeIn);
  const copy = (val, which) => {
    navigator.clipboard.writeText(val);
    ue.success("Copied!");
    if (which === "encode") {
      setCopiedEncode(true);
      setTimeout(() => setCopiedEncode(false), 2e3);
    } else {
      setCopiedDecode(true);
      setTimeout(() => setCopiedDecode(false), 2e3);
    }
  };
  const handleFile = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a2;
      const result = (_a2 = ev.target) == null ? void 0 : _a2.result;
      const base64 = result.split(",")[1] ?? result;
      setActiveTab("decode");
      setDecodeIn(base64);
      ue.success(`File encoded: ${file.name}`);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35 },
      className: "p-6 max-w-3xl mx-auto space-y-6",
      "data-ocid": "base64.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Base64 Encoder / Decoder" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                id: "url-safe",
                checked: urlSafe,
                onCheckedChange: setUrlSafe,
                "data-ocid": "base64.urlsafe_toggle"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "url-safe",
                className: "text-sm text-muted-foreground cursor-pointer",
                children: "URL-safe mode"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                id: "auto-detect",
                checked: autoDetect,
                onCheckedChange: setAutoDetect,
                "data-ocid": "base64.autodetect_toggle"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "auto-detect",
                className: "text-sm text-muted-foreground cursor-pointer",
                children: "Auto-detect"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => {
                var _a;
                return (_a = fileRef.current) == null ? void 0 : _a.click();
              },
              "data-ocid": "base64.file_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Encode File"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileRef,
              type: "file",
              className: "hidden",
              onChange: handleFile,
              "aria-label": "Select file to encode as Base64"
            }
          )
        ] }),
        isBase64Input && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.97 },
            animate: { opacity: 1, scale: 1 },
            className: "flex items-center justify-between rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Looks like Base64 — did you mean to decode?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "h-6 text-xs",
                  onClick: () => {
                    setDecodeIn(encodeIn);
                    setEncodeIn("");
                    setActiveTab("decode");
                  },
                  "data-ocid": "base64.switch_to_decode_button",
                  children: "Switch to Decode"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: activeTab, onValueChange: setActiveTab, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { "data-ocid": "base64.tabs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "encode", "data-ocid": "base64.tab.encode", children: "Encode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "decode", "data-ocid": "base64.tab.decode", children: "Decode" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "encode", className: "mt-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "encode-input",
                  className: "text-xs font-medium text-muted-foreground block mb-1.5",
                  children: "Plain Text"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "encode-input",
                  value: encodeIn,
                  onChange: (e) => setEncodeIn(e.target.value),
                  placeholder: "Type or paste text to encode...",
                  rows: 6,
                  className: "resize-none font-mono text-sm",
                  "data-ocid": "base64.encode_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "encode-output",
                    className: "text-xs font-medium text-muted-foreground",
                    children: [
                      "Base64 Output",
                      " ",
                      urlSafe && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "(URL-safe)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-xs gap-1",
                      onClick: () => copy(encoded, "encode"),
                      disabled: !encodeIn,
                      "data-ocid": "base64.encode_copy_button",
                      children: [
                        copiedEncode ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3 w-3" }),
                        copiedEncode ? "Copied!" : "Copy"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-xs gap-1 text-muted-foreground",
                      onClick: () => {
                        setEncodeIn("");
                      },
                      "data-ocid": "base64.encode_clear_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
                        "Clear"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "encode-output",
                  value: encodeIn ? encoded : "",
                  readOnly: true,
                  placeholder: "Encoded output will appear here...",
                  className: "font-mono text-xs bg-muted/30 resize-none",
                  rows: 6,
                  "data-ocid": "base64.encode_output"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "decode", className: "mt-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "decode-input",
                  className: "text-xs font-medium text-muted-foreground block mb-1.5",
                  children: [
                    "Base64 Input",
                    " ",
                    urlSafe && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "(URL-safe)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "decode-input",
                  value: decodeIn,
                  onChange: (e) => setDecodeIn(e.target.value),
                  placeholder: "Paste Base64 string to decode...",
                  rows: 6,
                  className: "font-mono text-sm resize-none",
                  "data-ocid": "base64.decode_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "decode-output",
                    className: "text-xs font-medium text-muted-foreground",
                    children: "Decoded Text"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-xs gap-1",
                      onClick: () => copy(decoded, "decode"),
                      disabled: !decodeIn,
                      "data-ocid": "base64.decode_copy_button",
                      children: [
                        copiedDecode ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3 w-3" }),
                        copiedDecode ? "Copied!" : "Copy"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-xs gap-1 text-muted-foreground",
                      onClick: () => {
                        setDecodeIn("");
                        document.querySelector(
                          "[data-ocid='base64.switch_to_decode_button']"
                        );
                      },
                      "data-ocid": "base64.decode_clear_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
                        "Clear"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-xs gap-1 text-muted-foreground",
                      onClick: () => {
                        setEncodeIn(decoded);
                        setDecodeIn("");
                        setActiveTab("encode");
                      },
                      "data-ocid": "base64.re_encode_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCcw, { className: "h-3 w-3" }),
                        "Re-encode"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "decode-output",
                  value: decodeIn ? decoded : "",
                  readOnly: true,
                  placeholder: "Decoded output will appear here...",
                  className: "bg-muted/30 resize-none",
                  rows: 6,
                  "data-ocid": "base64.decode_output"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  Base64Page as default
};
