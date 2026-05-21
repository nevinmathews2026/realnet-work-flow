import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddNote,
  useDeleteNote,
  useNotes,
  useUpdateNote,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  Check,
  FileText,
  Loader2,
  Pin,
  PinOff,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const NOTE_COLORS = [
  "bg-background",
  "bg-amber-500/10",
  "bg-violet-500/10",
  "bg-emerald-500/10",
  "bg-rose-500/10",
  "bg-cyan-500/10",
  "bg-blue-500/10",
];

const COLOR_DOT_STYLES = [
  "bg-muted-foreground/30",
  "bg-amber-400",
  "bg-violet-400",
  "bg-emerald-400",
  "bg-rose-400",
  "bg-cyan-400",
  "bg-blue-400",
];

function stripHtml(html: string) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent ?? tmp.innerText ?? "";
}

type LocalNote = {
  id: bigint;
  title: string;
  content: string;
  textColor?: string;
  createdAt: bigint;
  updatedAt: bigint;
  // local-only UI state
  pinned: boolean;
  color: string;
};

function NoteEditor({
  note,
  onSave,
  onCancel,
}: {
  note: { title: string; content: string; color: string; textColor?: string };
  onSave: (
    title: string,
    content: string,
    color: string,
    textColor: string,
  ) => void;
  onCancel?: () => void;
}) {
  const [title, setTitle] = useState(note.title);
  const [color, setColor] = useState(note.color ?? "bg-background");
  const [textColor, setTextColor] = useState(note.textColor ?? "inherit");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">(
    "idle",
  );
  const editorRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only run once on mount
  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = note.content;
  }, []);

  const triggerSave = useCallback(
    (t: string, html: string, c: string, tc: string) => {
      if (!t.trim()) return;
      setSaveState("saving");
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onSave(t, html, c, tc);
        setSaveState("saved");
        setTimeout(() => setSaveState("idle"), 2000);
      }, 500);
    },
    [onSave],
  );

  const handleInput = () => {
    const html = editorRef.current?.innerHTML ?? "";
    triggerSave(title, html, color, textColor);
  };

  const handleTitleChange = (v: string) => {
    setTitle(v);
    const html = editorRef.current?.innerHTML ?? "";
    triggerSave(v, html, color, textColor);
  };

  const applyTextColor = (hex: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      // No selection — just update the color picker state
      setTextColor(hex);
      editorRef.current?.focus();
      return;
    }
    const range = selection.getRangeAt(0);
    const span = document.createElement("span");
    span.style.color = hex;
    try {
      const fragment = range.extractContents();
      span.appendChild(fragment);
      range.insertNode(span);
      // Restore selection
      selection.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      selection.addRange(newRange);
    } catch {
      // fallback: do nothing
    }
    setTextColor(hex);
    const html = editorRef.current?.innerHTML ?? "";
    triggerSave(title, html, color, hex);
    editorRef.current?.focus();
  };

  const applyFormat = (tag: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      editorRef.current?.focus();
      return;
    }
    const range = selection.getRangeAt(0);
    const el = document.createElement(tag);
    try {
      const fragment = range.extractContents();
      el.appendChild(fragment);
      range.insertNode(el);
      selection.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(el);
      selection.addRange(newRange);
    } catch {
      /* ignore */
    }
    const html = editorRef.current?.innerHTML ?? "";
    triggerSave(title, html, color, textColor);
    editorRef.current?.focus();
  };

  // Predefined text colors
  const TEXT_COLORS = [
    { hex: "#e2e8f0", label: "Default" },
    { hex: "#f87171", label: "Red" },
    { hex: "#fb923c", label: "Orange" },
    { hex: "#facc15", label: "Yellow" },
    { hex: "#4ade80", label: "Green" },
    { hex: "#60a5fa", label: "Blue" },
    { hex: "#a78bfa", label: "Purple" },
    { hex: "#f472b6", label: "Pink" },
  ];

  return (
    <div className="flex flex-col h-full gap-3">
      <Input
        placeholder="Note title..."
        value={title}
        onChange={(e) => handleTitleChange(e.target.value)}
        className="text-base font-semibold bg-transparent border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary"
        data-ocid="notes.title_input"
      />
      <div className="flex items-center gap-2 flex-wrap">
        {/* Format buttons */}
        {(["b", "i", "u", "s"] as const).map((tag, i) => (
          <button
            key={tag}
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat(tag);
            }}
            className={cn(
              "w-7 h-7 rounded text-xs font-medium border border-border/60 hover:bg-muted transition-smooth",
              i === 0 && "font-bold",
              i === 1 && "italic",
              i === 2 && "underline",
              i === 3 && "line-through",
            )}
          >
            {["B", "I", "U", "S"][i]}
          </button>
        ))}

        {/* Text color swatches */}
        <div className="flex items-center gap-1 border-l border-border/40 pl-2">
          {TEXT_COLORS.map(({ hex, label }) => (
            <button
              key={hex}
              type="button"
              title={label}
              onMouseDown={(e) => {
                e.preventDefault();
                applyTextColor(hex);
              }}
              className={cn(
                "w-4 h-4 rounded-full border-2 transition-smooth hover:scale-125",
                textColor === hex
                  ? "border-primary scale-125"
                  : "border-transparent",
              )}
              style={{ backgroundColor: hex }}
              aria-label={`Text color: ${label}`}
            />
          ))}
          {/* Custom color picker */}
          <label
            className="w-5 h-5 rounded border border-border/60 overflow-hidden cursor-pointer hover:scale-110 transition-smooth flex items-center justify-center"
            title="Custom color"
          >
            <input
              type="color"
              value={textColor}
              onChange={(e) => applyTextColor(e.target.value)}
              className="opacity-0 absolute w-1 h-1"
            />
            <span className="text-[10px] font-bold text-muted-foreground select-none">
              A
            </span>
          </label>
        </div>

        {/* Save indicator */}
        <div className="ml-auto flex items-center gap-1 text-xs">
          {saveState === "saving" && (
            <span className="flex items-center gap-1 text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" /> Saving...
            </span>
          )}
          {saveState === "saved" && (
            <span className="flex items-center gap-1 text-emerald-500">
              <Check className="h-3 w-3" /> Saved
            </span>
          )}
        </div>

        {/* Note background color */}
        <div className="flex items-center gap-1">
          {NOTE_COLORS.map((c, idx) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={cn(
                "w-4 h-4 rounded-full border-2 transition-smooth",
                COLOR_DOT_STYLES[idx],
                color === c
                  ? "border-primary scale-125"
                  : "border-transparent hover:scale-110",
              )}
              aria-label={`Background color ${idx}`}
            />
          ))}
        </div>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className="flex-1 min-h-[200px] outline-none text-sm leading-relaxed text-foreground p-3 rounded-lg border border-border/40 focus:border-primary/50 overflow-y-auto scrollbar-thin"
        data-ocid="notes.content_input"
        style={{ whiteSpace: "pre-wrap" }}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() =>
            onSave(
              title.trim(),
              editorRef.current?.innerHTML ?? "",
              color,
              textColor,
            )
          }
          disabled={!title.trim()}
          data-ocid="notes.save_button"
        >
          <Save className="h-3.5 w-3.5 mr-1" /> Save
        </Button>
        {onCancel && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onCancel}
            data-ocid="notes.cancel_button"
          >
            <X className="h-3.5 w-3.5 mr-1" /> Cancel
          </Button>
        )}
      </div>
    </div>
  );
}

export default function NotesPage() {
  const { data: rawNotes = [], isLoading } = useNotes();
  const addNote = useAddNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  // Local UI state for pin/color (not persisted to backend)
  const [localPins, setLocalPins] = useState<Record<string, boolean>>({});
  const [localColors, setLocalColors] = useState<Record<string, string>>({});

  const notes: LocalNote[] = rawNotes.map((n) => ({
    ...n,
    textColor: n.textColor ?? undefined,
    pinned: localPins[String(n.id)] ?? false,
    color: localColors[String(n.id)] ?? "bg-background",
  }));

  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const [creating, setCreating] = useState(false);

  const selected = notes.find((n) => n.id === selectedId) ?? null;

  const sorted = [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return Number(b.updatedAt - a.updatedAt);
  });

  const filtered = sorted.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      stripHtml(n.content).toLowerCase().includes(search.toLowerCase()),
  );

  const handleCreate = useCallback(
    (title: string, content: string, _color: string, textColor: string) => {
      if (!title.trim()) return;
      const tc = textColor === "inherit" ? undefined : textColor;
      addNote.mutate(
        { title, content, textColor: tc },
        {
          onSuccess: () => {
            setCreating(false);
            toast.success("Note created");
          },
        },
      );
    },
    [addNote],
  );

  const handleUpdate = useCallback(
    (title: string, content: string, color: string, textColor: string) => {
      if (!selected) return;
      const tc = textColor === "inherit" ? undefined : textColor;
      updateNote.mutate(
        { id: selected.id, title, content, textColor: tc },
        {
          onSuccess: () => {
            setLocalColors((prev) => ({
              ...prev,
              [String(selected.id)]: color,
            }));
            toast.success("Note saved", { duration: 1500 });
          },
        },
      );
    },
    [selected, updateNote],
  );

  const handleDelete = (id: bigint, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNote.mutate(id, {
      onSuccess: () => {
        if (selectedId === id) setSelectedId(null);
        toast.success("Note deleted");
      },
    });
  };

  const handlePin = (id: bigint, e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalPins((prev) => ({ ...prev, [String(id)]: !prev[String(id)] }));
  };

  return (
    <div
      className="flex h-[calc(100vh-4rem)] overflow-hidden"
      data-ocid="notes.page"
    >
      {/* Sidebar */}
      <div className="w-72 flex flex-col border-r border-border/50 bg-card/40 backdrop-blur-sm shrink-0">
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center justify-between mb-3">
            <h1 className="font-display text-lg font-bold gradient-text">
              Smart Notes
            </h1>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => {
                setCreating(true);
                setSelectedId(null);
              }}
              aria-label="New note"
              data-ocid="notes.add_button"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-8 text-sm"
              data-ocid="notes.search_input"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-8 text-muted-foreground text-sm"
              data-ocid="notes.empty_state"
            >
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-40" />
              {search ? "No matching notes" : "No notes yet"}
            </div>
          ) : (
            filtered.map((note, i) => (
              <motion.button
                key={String(note.id)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => {
                  setSelectedId(note.id);
                  setCreating(false);
                }}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg transition-smooth group relative",
                  note.color !== "bg-background" ? note.color : "",
                  selectedId === note.id
                    ? "bg-primary/15 border border-primary/30"
                    : "hover:bg-muted/60 border border-transparent",
                )}
                data-ocid={`notes.item.${i + 1}`}
              >
                <p className="text-sm font-medium truncate pr-8">
                  {note.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {stripHtml(note.content)}
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  {format(
                    new Date(Number(note.updatedAt / 1_000_000n)),
                    "MMM d",
                  )}
                </p>
                <div className="absolute top-2 right-2 flex gap-0.5 opacity-0 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={(e) => handlePin(note.id, e)}
                    className={cn(
                      "h-5 w-5 flex items-center justify-center rounded transition-smooth",
                      note.pinned ? "text-primary" : "hover:text-primary",
                    )}
                    aria-label="Pin note"
                  >
                    {note.pinned ? (
                      <PinOff className="h-3 w-3" />
                    ) : (
                      <Pin className="h-3 w-3" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(note.id, e)}
                    className="h-5 w-5 flex items-center justify-center rounded hover:text-destructive transition-smooth"
                    aria-label="Delete note"
                    data-ocid={`notes.delete_button.${i + 1}`}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </motion.button>
            ))
          )}
        </div>
      </div>

      {/* Editor Panel */}
      <div className="flex-1 overflow-hidden p-6">
        <AnimatePresence mode="wait">
          {creating ? (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card rounded-2xl p-6 h-full"
            >
              <p className="text-xs text-muted-foreground mb-4 font-medium uppercase tracking-wider">
                New Note
              </p>
              <NoteEditor
                note={{ title: "", content: "", color: "bg-background" }}
                onSave={handleCreate}
                onCancel={() => setCreating(false)}
              />
            </motion.div>
          ) : selected ? (
            <motion.div
              key={String(selected.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={cn(
                "glass-card rounded-2xl p-6 h-full flex flex-col",
                selected.color,
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  Editing
                </p>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 hover:text-destructive"
                    onClick={(e) => handleDelete(selected.id, e)}
                    aria-label="Delete note"
                    data-ocid="notes.delete_selected_button"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close"
                    data-ocid="notes.close_button"
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <NoteEditor
                  key={String(selected.id)}
                  note={selected}
                  onSave={handleUpdate}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4"
              data-ocid="notes.editor_empty"
            >
              <div className="w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center">
                <FileText className="h-9 w-9 opacity-40" />
              </div>
              <div className="text-center">
                <p className="font-medium">Select a note to edit</p>
                <p className="text-sm mt-1">
                  Or create a new one with the + button
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setCreating(true)}
                data-ocid="notes.new_note_button"
              >
                <Plus className="h-4 w-4 mr-2" /> New Note
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
