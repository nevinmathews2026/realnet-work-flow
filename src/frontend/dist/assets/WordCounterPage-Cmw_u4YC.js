import { r as reactExports, j as jsxRuntimeExports, ak as Type, B as Button } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-B-k_XwUh.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as ClipboardCopy } from "./clipboard-copy-CopR1dvE.js";
import { R as RotateCcw } from "./rotate-ccw-C-5pzg5f.js";
const STOP_WORDS = /* @__PURE__ */ new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "but",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "by",
  "from",
  "is",
  "it",
  "its",
  "as",
  "be",
  "was",
  "are",
  "were",
  "has",
  "have",
  "had",
  "do",
  "does",
  "did",
  "not",
  "that",
  "this",
  "these",
  "those",
  "i",
  "you",
  "he",
  "she",
  "we",
  "they",
  "my",
  "your",
  "his",
  "her",
  "our",
  "their",
  "can",
  "will",
  "would",
  "could",
  "should",
  "may",
  "might",
  "so",
  "if",
  "then"
]);
function analyzeText(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0,
      chars: 0,
      charsNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingTime: "< 1 min",
      avgWordsPerSentence: 0,
      clarityScore: "",
      topWords: []
    };
  }
  const words = trimmed.split(/\s+/).filter(Boolean);
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, "").length;
  const sentences = (trimmed.match(/[^.!?]+[.!?]+/g) ?? [trimmed]).length;
  const paragraphs = trimmed.split(/\n\s*\n/).filter(Boolean).length || 1;
  const wpm = 200;
  const minutes = Math.ceil(words.length / wpm);
  const readingTime = minutes < 1 ? "< 1 min" : `${minutes} min`;
  const avgWPS = sentences > 0 ? +(words.length / sentences).toFixed(1) : 0;
  let clarityScore = "Excellent";
  if (avgWPS > 30) clarityScore = "Very Dense";
  else if (avgWPS > 20) clarityScore = "Dense";
  else if (avgWPS > 14) clarityScore = "Good";
  else if (avgWPS > 8) clarityScore = "Clear";
  const freq = {};
  for (const w of words) {
    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (clean.length > 2 && !STOP_WORDS.has(clean)) {
      freq[clean] = (freq[clean] ?? 0) + 1;
    }
  }
  const topWords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([word, count]) => ({ word, count }));
  return {
    words: words.length,
    chars,
    charsNoSpaces,
    sentences,
    paragraphs,
    readingTime,
    avgWordsPerSentence: avgWPS,
    clarityScore,
    topWords
  };
}
const CLARITY_COLOR = {
  Excellent: "text-emerald-500",
  Clear: "text-green-500",
  Good: "text-blue-500",
  Dense: "text-amber-500",
  "Very Dense": "text-destructive"
};
function WordCounterPage() {
  const [text, setText] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const stats = reactExports.useMemo(() => analyzeText(text), [text]);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const statCards = [
    { label: "Words", value: stats.words, color: "text-primary" },
    { label: "Characters", value: stats.chars, color: "text-accent" },
    {
      label: "Chars (no spaces)",
      value: stats.charsNoSpaces,
      color: "text-chart-2"
    },
    { label: "Sentences", value: stats.sentences, color: "text-chart-3" },
    { label: "Paragraphs", value: stats.paragraphs, color: "text-chart-4" },
    {
      label: "Reading Time",
      value: stats.readingTime,
      color: "text-muted-foreground"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "word-counter.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Type, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Word Counter & Text Analyzer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Instant stats as you type or paste" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Your Text" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: handleCopy,
                  disabled: !text,
                  "data-ocid": "word-counter.copy_button",
                  children: [
                    copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 mr-1.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCopy, { className: "h-3.5 w-3.5 mr-1.5" }),
                    copied ? "Copied!" : "Copy"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => setText(""),
                  disabled: !text,
                  "data-ocid": "word-counter.clear_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5 mr-1.5" }),
                    " Clear"
                  ]
                }
              )
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: text,
              onChange: (e) => setText(e.target.value),
              placeholder: "Paste or type your text here…",
              className: "min-h-[220px] font-body text-sm resize-y",
              "data-ocid": "word-counter.input"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3", children: statCards.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display text-2xl font-bold ${s.color}`, children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: s.label })
        ] }) }, s.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Text Clarity" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Avg words/sentence:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: stats.avgWordsPerSentence })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Clarity:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-sm font-semibold ${CLARITY_COLOR[stats.clarityScore] ?? ""}`,
                    children: stats.clarityScore || "—"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Top Words" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: stats.topWords.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "Start typing to see top words…" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: stats.topWords.map(({ word, count }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
              word,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-primary font-bold", children: count })
            ] }, word)) }) })
          ] })
        ] })
      ]
    }
  );
}
export {
  WordCounterPage as default
};
