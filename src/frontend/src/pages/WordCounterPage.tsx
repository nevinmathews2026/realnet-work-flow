import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Check, ClipboardCopy, RotateCcw, Type } from "lucide-react";
import { useMemo, useState } from "react";

const STOP_WORDS = new Set([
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
  "then",
]);

function analyzeText(text: string) {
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
      topWords: [] as { word: string; count: number }[],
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

  const freq: Record<string, number> = {};
  for (const w of words) {
    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (clean.length > 2 && !STOP_WORDS.has(clean)) {
      freq[clean] = (freq[clean] ?? 0) + 1;
    }
  }
  const topWords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word, count]) => ({ word, count }));

  return {
    words: words.length,
    chars,
    charsNoSpaces,
    sentences,
    paragraphs,
    readingTime,
    avgWordsPerSentence: avgWPS,
    clarityScore,
    topWords,
  };
}

const CLARITY_COLOR: Record<string, string> = {
  Excellent: "text-emerald-500",
  Clear: "text-green-500",
  Good: "text-blue-500",
  Dense: "text-amber-500",
  "Very Dense": "text-destructive",
};

export default function WordCounterPage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const stats = useMemo(() => analyzeText(text), [text]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statCards = [
    { label: "Words", value: stats.words, color: "text-primary" },
    { label: "Characters", value: stats.chars, color: "text-accent" },
    {
      label: "Chars (no spaces)",
      value: stats.charsNoSpaces,
      color: "text-chart-2",
    },
    { label: "Sentences", value: stats.sentences, color: "text-chart-3" },
    { label: "Paragraphs", value: stats.paragraphs, color: "text-chart-4" },
    {
      label: "Reading Time",
      value: stats.readingTime,
      color: "text-muted-foreground",
    },
  ];

  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="word-counter.page"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Type className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Word Counter &amp; Text Analyzer
          </h1>
          <p className="text-sm text-muted-foreground">
            Instant stats as you type or paste
          </p>
        </div>
      </div>

      {/* Input area */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Your Text</CardTitle>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={!text}
                data-ocid="word-counter.copy_button"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 mr-1.5" />
                ) : (
                  <ClipboardCopy className="h-3.5 w-3.5 mr-1.5" />
                )}
                {copied ? "Copied!" : "Copy"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setText("")}
                disabled={!text}
                data-ocid="word-counter.clear_button"
              >
                <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Clear
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text here…"
            className="min-h-[220px] font-body text-sm resize-y"
            data-ocid="word-counter.input"
          />
        </CardContent>
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statCards.map((s) => (
          <Card key={s.label} className="border-border">
            <CardContent className="pt-4 pb-3 text-center">
              <p className={`font-display text-2xl font-bold ${s.color}`}>
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                {s.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analysis row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">
              Text Clarity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-sm">
                Avg words/sentence:
              </span>
              <Badge variant="secondary">{stats.avgWordsPerSentence}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-sm">Clarity:</span>
              <span
                className={`text-sm font-semibold ${CLARITY_COLOR[stats.clarityScore] ?? ""}`}
              >
                {stats.clarityScore || "—"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Top Words</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.topWords.length === 0 ? (
              <p className="text-sm text-muted-foreground italic">
                Start typing to see top words…
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {stats.topWords.map(({ word, count }) => (
                  <Badge key={word} variant="outline" className="text-xs">
                    {word}{" "}
                    <span className="ml-1 text-primary font-bold">{count}</span>
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
