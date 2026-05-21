import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Lightbulb,
  RefreshCcw,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface RegexMatch {
  fullMatch: string;
  groups: string[];
  namedGroups: Record<string, string>;
  index: number;
  end: number;
}

function runRegex(
  text: string,
  pattern: string,
  flags: string,
): { matches: RegexMatch[]; error: string | null } {
  if (!pattern) return { matches: [], error: null };
  try {
    const effectiveFlags = flags.includes("g") ? flags : `${flags}g`;
    const re = new RegExp(pattern, effectiveFlags);
    const results: RegexMatch[] = [];
    let m: RegExpExecArray | null = re.exec(text);
    let safety = 0;
    while (m !== null && safety++ < 500) {
      results.push({
        fullMatch: m[0],
        groups: m.slice(1),
        namedGroups: (m.groups ?? {}) as Record<string, string>,
        index: m.index,
        end: m.index + m[0].length,
      });
      if (!flags.includes("g")) break;
      m = re.exec(text);
    }
    return { matches: results, error: null };
  } catch (e) {
    return { matches: [], error: (e as Error).message };
  }
}

function buildHighlighted(
  text: string,
  matches: RegexMatch[],
): React.ReactNode[] {
  if (!matches.length) return [text];
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of matches) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <mark
        key={m.index}
        className="bg-primary/30 text-foreground rounded-sm px-0.5 outline outline-1 outline-primary/50"
      >
        {m.fullMatch}
      </mark>,
    );
    last = m.end;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const FLAG_OPTIONS: { flag: string; desc: string }[] = [
  { flag: "g", desc: "Global" },
  { flag: "i", desc: "Case-insensitive" },
  { flag: "m", desc: "Multiline" },
  { flag: "s", desc: "Dotall" },
];

const QUICK_PATTERNS: { name: string; pattern: string; flags: string }[] = [
  {
    name: "Email",
    pattern: "[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}",
    flags: "gi",
  },
  { name: "URL", pattern: "https?:\\/\\/[^\\s/$.?#].[^\\s]*", flags: "gi" },
  { name: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", flags: "g" },
  { name: "Date (YYYY-MM-DD)", pattern: "\\d{4}-\\d{2}-\\d{2}", flags: "g" },
  {
    name: "Hex Color",
    pattern: "#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b",
    flags: "gi",
  },
  {
    name: "Phone (US)",
    pattern: "(\\+1[-.\\s]?)?\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}",
    flags: "g",
  },
  { name: "5-letter words", pattern: "\\b\\w{5}\\b", flags: "gi" },
  { name: "Numbers", pattern: "-?\\d+(\\.\\d+)?", flags: "g" },
];

const DEMO_TEXT = `Contact us at support@realnet.ai or visit https://realnet.ai for more info.
Server IP: 192.168.1.100, Date: 2026-05-18.
Colors: #ff5733 and #1a2b3c.
Call: +1 (555) 123-4567 or 555-987-6543.`;

export default function RegexPage() {
  const [pattern, setPattern] = useState("\\b\\w{5}\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState(DEMO_TEXT);
  const [replaceWith, setReplaceWith] = useState("");
  const [showRef, setShowRef] = useState(false);

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f));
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
    toast.success("Pattern copied!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="regex.page"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold gradient-text">
          Regex Tester
        </h1>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setPattern("\\b\\w{5}\\b");
            setFlags("gi");
            setText(DEMO_TEXT);
          }}
          data-ocid="regex.demo_button"
        >
          <BookOpen className="h-3.5 w-3.5 mr-1.5" />
          Load Demo
        </Button>
      </div>

      {/* Pattern input */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <label
              htmlFor="regex-pattern"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Pattern
            </label>
            <div className="flex">
              <span className="flex items-center px-3 border border-r-0 border-border rounded-l-lg bg-muted/50 text-muted-foreground text-sm font-mono">
                /
              </span>
              <Input
                id="regex-pattern"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="rounded-none border-x-0 font-mono text-sm"
                placeholder="Enter regex pattern..."
                data-ocid="regex.pattern_input"
              />
              <span className="flex items-center px-3 border border-l-0 border-border rounded-r-lg bg-muted/50 text-muted-foreground text-sm font-mono">
                /
              </span>
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            className="h-9 text-xs shrink-0"
            onClick={copyPattern}
            data-ocid="regex.copy_pattern_button"
          >
            <Copy className="h-3.5 w-3.5 mr-1.5" />
            Copy
          </Button>
        </div>

        {/* Flag checkboxes */}
        <div className="flex flex-wrap gap-3">
          <span className="text-xs text-muted-foreground self-center">
            Flags:
          </span>
          {FLAG_OPTIONS.map(({ flag, desc }) => (
            <label
              key={flag}
              htmlFor={`flag-${flag}`}
              className="flex items-center gap-1.5 cursor-pointer select-none"
            >
              <input
                id={`flag-${flag}`}
                type="checkbox"
                checked={flags.includes(flag)}
                onChange={() => toggleFlag(flag)}
                className="rounded border-border accent-primary"
                data-ocid={`regex.flag_${flag}`}
              />
              <span className="text-xs">
                <code className="font-mono text-primary">{flag}</code>
                <span className="text-muted-foreground ml-1">{desc}</span>
              </span>
            </label>
          ))}
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          {error ? (
            <Badge variant="destructive" data-ocid="regex.error_state">
              Invalid: {error}
            </Badge>
          ) : (
            <Badge
              className="bg-primary/15 text-primary border-primary/30"
              data-ocid="regex.match_count"
            >
              <Check className="h-3 w-3 mr-1" />
              {matches.length} match{matches.length !== 1 ? "es" : ""}
            </Badge>
          )}
        </div>
      </div>

      {/* Test string */}
      <div>
        <label
          htmlFor="regex-test"
          className="text-xs font-medium text-muted-foreground block mb-1.5"
        >
          Test String
        </label>
        <Textarea
          id="regex-test"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          className="resize-none font-mono text-sm"
          data-ocid="regex.test_input"
        />
      </div>

      {/* Highlighted preview */}
      {matches.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-2xl p-5"
          data-ocid="regex.highlighted_panel"
        >
          <p className="text-xs font-medium text-muted-foreground mb-3">
            Highlighted Matches ({matches.length})
          </p>
          <p
            className="text-sm leading-7 whitespace-pre-wrap font-mono"
            data-ocid="regex.highlighted_result"
          >
            {highlighted}
          </p>
        </motion.div>
      )}

      {/* Match details */}
      {matches.length > 0 && (
        <div className="glass-card rounded-2xl p-5 space-y-3">
          <p className="text-xs font-medium text-muted-foreground">
            Match Details
          </p>
          <div className="space-y-2 max-h-52 overflow-y-auto scrollbar-thin">
            {matches.map((m) => (
              <div
                key={m.index}
                className="flex items-start gap-3 rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs font-mono"
                data-ocid={`regex.match.${m.index}`}
              >
                <span className="text-primary shrink-0">@{m.index}</span>
                <span className="text-foreground font-semibold">
                  "{m.fullMatch}"
                </span>
                {m.groups.length > 0 && (
                  <span className="text-muted-foreground">
                    groups: [{m.groups.map((g) => `"${g ?? ""}"`).join(", ")}]
                  </span>
                )}
                {Object.keys(m.namedGroups).length > 0 && (
                  <span className="text-muted-foreground">
                    named: {JSON.stringify(m.namedGroups)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Replace */}
      <div className="glass-card rounded-2xl p-5 space-y-3">
        <h3 className="text-sm font-semibold">Replace</h3>
        <div className="flex gap-2">
          <Input
            value={replaceWith}
            onChange={(e) => setReplaceWith(e.target.value)}
            placeholder="Replace with..."
            className="font-mono text-sm"
            data-ocid="regex.replace_input"
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              navigator.clipboard.writeText(replaced);
              toast.success("Replaced text copied!");
            }}
            data-ocid="regex.replace_copy_button"
          >
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setText(replaced)}
            data-ocid="regex.apply_replace_button"
          >
            <RefreshCcw className="h-3.5 w-3.5 mr-1" />
            Apply
          </Button>
        </div>
        <div
          className="rounded-xl bg-muted/30 border border-border p-3 text-sm font-mono whitespace-pre-wrap max-h-40 overflow-y-auto scrollbar-thin"
          data-ocid="regex.replace_result"
        >
          {replaced}
        </div>
      </div>

      {/* Quick reference */}
      <div>
        <button
          type="button"
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-smooth"
          onClick={() => setShowRef((v) => !v)}
          data-ocid="regex.ref_toggle"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          Quick Patterns
          {showRef ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
        </button>
        {showRef && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-3 glass-card rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-2"
            data-ocid="regex.ref_panel"
          >
            {QUICK_PATTERNS.map(({ name, pattern: p, flags: f }) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  setPattern(p);
                  setFlags(f);
                }}
                className="flex items-center gap-3 rounded-lg border border-border bg-background/50 px-3 py-2 text-left hover:bg-muted/40 transition-smooth"
                data-ocid={`regex.quick_pattern.${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
              >
                <span className="text-xs font-medium text-foreground shrink-0 w-32">
                  {name}
                </span>
                <code className="text-xs font-mono text-muted-foreground truncate">
                  /{p}/{f}
                </code>
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
