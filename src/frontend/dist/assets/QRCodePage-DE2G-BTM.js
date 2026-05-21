import { r as reactExports, j as jsxRuntimeExports, B as Button, aa as QrCode, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { L as Label } from "./label-BKhEZ2OD.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { D as Download } from "./download-DE1NWej3.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as ClipboardCopy } from "./clipboard-copy-CopR1dvE.js";
const ERROR_LEVELS = ["L", "M", "Q", "H"];
function buildUrl(text, size, ecLevel) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&ecc=${ecLevel}&margin=10&bgcolor=ffffff&color=000000&format=png`;
}
function QRCodePage() {
  const [text, setText] = reactExports.useState("https://caffeine.ai");
  const [size, setSize] = reactExports.useState(250);
  const [ecLevel, setEcLevel] = reactExports.useState("M");
  const [generated, setGenerated] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [history, setHistory] = reactExports.useState([]);
  const imgRef = reactExports.useRef(null);
  const generate = () => {
    if (!text.trim()) return;
    const url = buildUrl(text.trim(), size, ecLevel);
    setGenerated(url);
    setHistory(
      (h) => [
        { text: text.trim(), size, ecLevel, url, ts: Date.now() },
        ...h.filter((e) => e.text !== text.trim())
      ].slice(0, 5)
    );
  };
  const downloadQR = async () => {
    try {
      const res = await fetch(generated);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `qrcode-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(href);
      ue.success("Downloaded!");
    } catch {
      window.open(generated, "_blank");
    }
  };
  const copyToClipboard = async () => {
    try {
      const res = await fetch(generated);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob })
      ]);
      setCopied(true);
      ue.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2e3);
    } catch {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      ue.success("URL copied!");
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 max-w-2xl mx-auto space-y-6",
      "data-ocid": "qrcode.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "QR Code Generator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "qr-text", className: "text-sm font-medium", children: "Text or URL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "qr-text",
                  value: text,
                  onChange: (e) => setText(e.target.value),
                  placeholder: "Enter text, URL, vCard, Wi-Fi credentials...",
                  className: "resize-none h-24 font-mono text-sm",
                  "data-ocid": "qrcode.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "qr-size",
                  className: "text-sm font-medium flex justify-between",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Size" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono", children: [
                      size,
                      "px"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "qr-size",
                  type: "range",
                  min: 100,
                  max: 500,
                  step: 50,
                  value: size,
                  onChange: (e) => setSize(Number(e.target.value)),
                  className: "w-full accent-primary",
                  "data-ocid": "qrcode.size_slider"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "100px" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "500px" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Error Correction" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: ERROR_LEVELS.map((lvl) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setEcLevel(lvl),
                  className: `py-1.5 rounded-lg text-sm font-mono font-semibold transition-smooth border ${ecLevel === lvl ? "gradient-bg text-primary-foreground border-primary/50 shadow-glow" : "bg-muted text-muted-foreground border-border hover:bg-muted/70"}`,
                  "data-ocid": `qrcode.ec.${lvl.toLowerCase()}`,
                  children: lvl
                },
                lvl
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                ecLevel === "L" && "Low — 7% restoration",
                ecLevel === "M" && "Medium — 15% restoration (recommended)",
                ecLevel === "Q" && "Quartile — 25% restoration",
                ecLevel === "H" && "High — 30% restoration (max)"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                className: "w-full gradient-bg border-0 text-primary-foreground shadow-glow",
                onClick: generate,
                disabled: !text.trim(),
                "data-ocid": "qrcode.generate_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4 mr-2" }),
                  "Generate QR Code"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "glass-card rounded-2xl p-6 flex flex-col items-center justify-center min-h-[280px] gap-4",
                "data-ocid": "qrcode.preview",
                children: generated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      ref: imgRef,
                      src: generated,
                      alt: "Generated QR code",
                      width: size,
                      height: size,
                      className: "rounded-xl max-w-full",
                      style: { maxWidth: "220px", maxHeight: "220px" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 w-full", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        className: "flex-1 text-xs",
                        onClick: downloadQR,
                        "data-ocid": "qrcode.download_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5 mr-1.5" }),
                          "Download"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        className: "flex-1 text-xs",
                        onClick: copyToClipboard,
                        "data-ocid": "qrcode.copy_button",
                        children: [
                          copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 mr-1.5 text-green-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "h-3.5 w-3.5 mr-1.5" }),
                          copied ? "Copied!" : "Copy"
                        ]
                      }
                    )
                  ] })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "text-center space-y-2",
                    "data-ocid": "qrcode.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-16 w-16 text-muted-foreground/30 mx-auto" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Your QR code will appear here" })
                    ]
                  }
                )
              }
            ),
            history.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground", children: "Recent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setHistory([]),
                    className: "text-xs text-muted-foreground hover:text-destructive transition-smooth",
                    "aria-label": "Clear history",
                    "data-ocid": "qrcode.clear_history",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              history.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setText(h.text);
                    setSize(h.size);
                    setEcLevel(h.ecLevel);
                    setGenerated(h.url);
                  },
                  className: "w-full text-left flex items-center gap-3 hover:bg-muted/50 transition-smooth rounded-lg px-2 py-1.5",
                  "data-ocid": `qrcode.history.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: h.url,
                        alt: "QR history",
                        width: 32,
                        height: 32,
                        className: "rounded flex-shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate flex-1", children: h.text }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: h.ecLevel })
                  ]
                },
                h.ts
              ))
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  QRCodePage as default
};
