import { Button } from "@/components/ui/button";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  Download,
  Lightbulb,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const SAMPLE = `# RealNet Work Flow

Welcome to the **Markdown Previewer** — a live, real-time editor.

## Features

- **Bold text** using double asterisks
- *Italic text* using single asterisks
- \`inline code\` with backticks
- [Hyperlinks](https://caffeine.ai) in \[text](url) format
- Ordered and unordered lists

## Code Block

\`\`\`javascript
const greet = (name) => {
  console.log(\`Hello, \${name}!\`);
};
greet("World");
\`\`\`

## Blockquote

> "The best productivity tool is the one you actually use."

## Horizontal Rule

---

### Ordered List

1. Open your workspace
2. Pick a tool from the sidebar
3. Start building something awesome

Enjoy using **RealNet Work Flow**!
`;

function renderMarkdown(md: string): string {
  return (
    md
      // Code blocks (must come before inline code)
      .replace(
        /```([\w]*)\n([\s\S]*?)```/gm,
        (_, lang, code) =>
          `<pre class="glass-card rounded-xl p-4 overflow-x-auto my-4 font-mono text-sm border border-border"><code class="language-${lang}">${code
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")}</code></pre>`,
      )
      // Horizontal rule
      .replace(/^---$/gm, "<hr class='my-6 border-border' />")
      // Headers
      .replace(
        /^### (.+)$/gm,
        "<h3 class='font-display text-base font-bold mt-5 mb-1.5 text-foreground'>$1</h3>",
      )
      .replace(
        /^## (.+)$/gm,
        "<h2 class='font-display text-xl font-bold mt-6 mb-2 text-foreground'>$1</h2>",
      )
      .replace(
        /^# (.+)$/gm,
        "<h1 class='font-display text-3xl font-bold mt-6 mb-3 gradient-text'>$1</h1>",
      )
      // Bold & italic
      .replace(/\*\*(.+?)\*\*/g, "<strong class='font-semibold'>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em class='italic text-muted-foreground'>$1</em>")
      // Inline code
      .replace(
        /`([^`]+)`/g,
        "<code class='font-mono text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20'>$1</code>",
      )
      // Blockquotes
      .replace(
        /^> (.+)$/gm,
        "<blockquote class='border-l-4 border-primary pl-4 my-3 italic text-muted-foreground'>$1</blockquote>",
      )
      // Ordered list items
      .replace(
        /^\d+\.\s(.+)$/gm,
        "<li class='ml-5 list-decimal my-0.5 text-foreground'>$1</li>",
      )
      // Unordered list items
      .replace(
        /^- (.+)$/gm,
        "<li class='ml-5 list-disc my-0.5 text-foreground'>$1</li>",
      )
      // Links
      .replace(
        /\[(.+?)\]\((.+?)\)/g,
        "<a href='$2' target='_blank' rel='noopener noreferrer' class='text-primary underline underline-offset-2 hover:opacity-80'>$1</a>",
      )
      // Paragraphs
      .replace(/\n\n/g, "</p><p class='my-2 text-foreground leading-relaxed'>")
      .replace(/^(?!<[a-z])(.+)$/gm, (line) => (line.trim() ? line : ""))
  );
}

export default function MarkdownPage() {
  const [md, setMd] = useState(SAMPLE);
  const [preview, setPreview] = useState("");
  const [showRef, setShowRef] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPreview(renderMarkdown(md));
    }, 150);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [md]);

  const exportHtml = () => {
    const html = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<title>Exported Markdown</title>\n</head>\n<body>\n${preview}\n</body>\n</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "export.html";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("HTML exported!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 flex flex-col h-[calc(100vh-3.5rem)] space-y-4"
      data-ocid="markdown.page"
    >
      <div className="flex items-center justify-between shrink-0">
        <h1 className="font-display text-2xl font-bold gradient-text">
          Markdown Previewer
        </h1>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setMd(SAMPLE)}
            data-ocid="markdown.demo_button"
          >
            <BookOpen className="h-3.5 w-3.5 mr-1.5" />
            Load Demo
          </Button>
          <Button
            size="sm"
            onClick={exportHtml}
            className="gradient-bg text-primary-foreground"
            data-ocid="markdown.export_button"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export HTML
          </Button>
        </div>
      </div>

      {/* Quick Reference */}
      <div className="shrink-0">
        <button
          type="button"
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-smooth"
          onClick={() => setShowRef((v) => !v)}
          data-ocid="markdown.ref_toggle"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          Quick Reference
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
            className="mt-2 glass-card rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono"
            data-ocid="markdown.ref_panel"
          >
            {[
              { syntax: "# H1", desc: "Heading 1" },
              { syntax: "## H2", desc: "Heading 2" },
              { syntax: "**bold**", desc: "Bold text" },
              { syntax: "*italic*", desc: "Italic text" },
              { syntax: "`code`", desc: "Inline code" },
              { syntax: "```block```", desc: "Code block" },
              { syntax: "[text](url)", desc: "Hyperlink" },
              { syntax: "> quote", desc: "Blockquote" },
              { syntax: "- item", desc: "Bullet list" },
              { syntax: "1. item", desc: "Numbered list" },
              { syntax: "---", desc: "Horizontal rule" },
              { syntax: "\\n\\n", desc: "New paragraph" },
            ].map(({ syntax, desc }) => (
              <div key={desc} className="flex items-center gap-2">
                <code className="text-primary bg-primary/10 px-1 rounded shrink-0">
                  {syntax}
                </code>
                <span className="text-muted-foreground truncate">{desc}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Editor + Preview */}
      <div className="flex-1 grid md:grid-cols-2 gap-4 min-h-0">
        <div className="flex flex-col min-h-0 gap-2">
          <label
            htmlFor="markdown-editor"
            className="text-xs font-medium text-muted-foreground shrink-0 flex items-center gap-1.5"
          >
            <Code2 className="h-3.5 w-3.5" />
            Markdown Editor
          </label>
          <textarea
            id="markdown-editor"
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="flex-1 resize-none rounded-xl border border-border bg-card/60 px-4 py-3 font-mono text-sm leading-6 text-foreground outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-smooth scrollbar-thin"
            spellCheck={false}
            data-ocid="markdown.editor"
          />
        </div>

        <div className="flex flex-col min-h-0 gap-2">
          <label
            htmlFor="markdown-preview"
            className="text-xs font-medium text-muted-foreground shrink-0 flex items-center gap-1.5"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Live Preview
          </label>
          <div
            id="markdown-preview"
            className="flex-1 overflow-y-auto scrollbar-thin glass-card rounded-xl px-5 py-4 text-sm leading-relaxed"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: markdown preview
            dangerouslySetInnerHTML={{ __html: preview }}
            data-ocid="markdown.preview"
          />
        </div>
      </div>
    </motion.div>
  );
}
