import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Check,
  Copy,
  FileInput,
  Minimize2,
  Sparkles,
  Trash2,
  WrapText,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface JSONError {
  message: string;
  line: number | null;
}

function syntaxHighlight(json: string): string {
  return json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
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
      },
    );
}

function parseJSONError(e: unknown, _input: string): JSONError {
  const msg = (e as Error).message;
  const lineMatch = msg.match(/line (\d+)/i);
  const posMatch = msg.match(/position (\d+)/i);
  let line: number | null = null;
  if (lineMatch) line = Number.parseInt(lineMatch[1]);
  else if (posMatch) {
    const pos = Number.parseInt(posMatch[1]);
    line = _input.slice(0, pos).split("\n").length;
  }
  return { message: msg, line };
}

export default function JSONPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<JSONError | null>(null);
  const [copied, setCopied] = useState(false);
  const [charCount, setCharCount] = useState({ input: 0, lines: 0 });
  const fileRef = useRef<HTMLInputElement>(null);

  const process = (mode: "format" | "minify" | "validate") => {
    if (!input.trim()) {
      toast.error("Input is empty");
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setError(null);
      if (mode === "validate") {
        toast.success("Valid JSON ✓");
        return;
      }
      const result =
        mode === "format"
          ? JSON.stringify(parsed, null, 2)
          : JSON.stringify(parsed);
      setOutput(result);
      setCharCount({
        input: input.length,
        lines: result.split("\n").length,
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
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError(null);
    setCharCount({ input: 0, lines: 0 });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setInput(ev.target?.result as string);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 max-w-7xl mx-auto space-y-5"
      data-ocid="json.page"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold gradient-text">
          JSON Formatter
        </h1>
        {output && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{charCount.input.toLocaleString()} chars</span>
            <span>·</span>
            <span>{charCount.lines.toLocaleString()} lines</span>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          onClick={() => process("format")}
          className="gradient-bg text-primary-foreground"
          data-ocid="json.format_button"
        >
          <WrapText className="h-3.5 w-3.5 mr-1.5" />
          Prettify
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => process("minify")}
          data-ocid="json.minify_button"
        >
          <Minimize2 className="h-3.5 w-3.5 mr-1.5" />
          Minify
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => process("validate")}
          data-ocid="json.validate_button"
        >
          <Sparkles className="h-3.5 w-3.5 mr-1.5" />
          Validate
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => fileRef.current?.click()}
          data-ocid="json.import_button"
        >
          <FileInput className="h-3.5 w-3.5 mr-1.5" />
          Import File
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json,text/plain"
          className="hidden"
          onChange={handleFile}
          aria-label="Import JSON file"
        />
        <Button
          size="sm"
          variant="ghost"
          onClick={handleClear}
          className="ml-auto text-muted-foreground"
          data-ocid="json.clear_button"
        >
          <Trash2 className="h-3.5 w-3.5 mr-1.5" />
          Clear
        </Button>
      </div>

      {/* Error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          data-ocid="json.error_state"
        >
          <span className="font-semibold shrink-0">
            {error.line ? `Line ${error.line}:` : "Error:"}
          </span>
          <span>{error.message}</span>
        </motion.div>
      )}

      {/* Two-pane */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Input pane */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="json-input"
              className="text-xs font-medium text-muted-foreground"
            >
              Input JSON
            </label>
            <span className="text-xs text-muted-foreground">
              {input.length > 0 ? `${input.length} chars` : ""}
            </span>
          </div>
          <div className="relative flex h-[440px] rounded-xl border border-border overflow-hidden">
            {/* Line numbers */}
            <div
              className="select-none text-right bg-muted/40 border-r border-border px-2 py-3 text-xs text-muted-foreground font-mono leading-6 overflow-hidden min-w-[2.5rem]"
              aria-hidden="true"
            >
              {input.split("\n").map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: line numbers are purely positional
                <div key={i + 1}>{i + 1}</div>
              ))}
            </div>
            <textarea
              id="json-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`{\n  "key": "value"\n}`}
              className="flex-1 resize-none bg-transparent px-3 py-3 font-mono text-sm leading-6 text-foreground outline-none scrollbar-thin"
              spellCheck={false}
              data-ocid="json.input"
            />
          </div>
        </div>

        {/* Output pane */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="json-output"
              className="text-xs font-medium text-muted-foreground"
            >
              Formatted Output
            </label>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 text-xs gap-1"
              onClick={handleCopy}
              disabled={!output}
              data-ocid="json.copy_button"
            >
              {copied ? (
                <Check className="h-3 w-3 text-green-500" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <div
            className="h-[440px] rounded-xl border border-border bg-muted/20 overflow-auto scrollbar-thin p-3"
            data-ocid="json.output"
          >
            {output ? (
              <pre
                id="json-output"
                className="font-mono text-sm leading-6 whitespace-pre"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: syntax highlighting for JSON output
                dangerouslySetInnerHTML={{ __html: syntaxHighlight(output) }}
              />
            ) : (
              <div
                className="h-full flex items-center justify-center text-muted-foreground text-sm"
                data-ocid="json.empty_state"
              >
                Formatted output will appear here
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
