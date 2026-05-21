import type { DailyJournal } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddJournal,
  useDeleteJournal,
  useJournals,
  useUpdateJournal,
} from "@/hooks/useBackend";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

const MOODS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Sad" },
  { emoji: "🔥", label: "Productive" },
  { emoji: "😴", label: "Tired" },
  { emoji: "😤", label: "Stressed" },
];

function today() {
  return new Date().toISOString().split("T")[0];
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function DailyJournalPage() {
  const { data: journals = [], isLoading } = useJournals();
  const addJournal = useAddJournal();
  const updateJournal = useUpdateJournal();
  const deleteJournal = useDeleteJournal();

  const [selected, setSelected] = useState<DailyJournal | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [draft, setDraft] = useState({
    date: today(),
    content: "",
    mood: "😊",
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const sorted = useMemo(
    () => [...(journals ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    [journals],
  );

  const openNew = () => {
    setDraft({ date: today(), content: "", mood: "😊" });
    setSelected(null);
    setIsNew(true);
  };

  const openEdit = useCallback((entry: DailyJournal) => {
    setDraft({ date: entry.date, content: entry.content, mood: entry.mood });
    setSelected(entry);
    setIsNew(false);
  }, []);

  useEffect(() => {
    if (sorted.length > 0 && !selected && !isNew) {
      openEdit(sorted[0]);
    }
  }, [sorted, selected, isNew, openEdit]);

  const handleSave = async () => {
    if (!draft.content.trim()) return;
    if (isNew) {
      const entry = await addJournal.mutateAsync(draft);
      setIsNew(false);
      setSelected(entry as DailyJournal);
    } else if (selected) {
      await updateJournal.mutateAsync({ id: selected.id, ...draft });
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteJournal.mutateAsync(deleteId);
    setDeleteId(null);
    setSelected(null);
    setIsNew(false);
  };

  const saving = addJournal.isPending || updateJournal.isPending;

  return (
    <div className="p-6 h-full flex flex-col gap-4" data-ocid="journal.page">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Daily Journal
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your thoughts and mood
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={openNew}
          data-ocid="journal.add_button"
        >
          <Plus className="h-4 w-4 mr-1.5" /> New Entry
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0">
        {/* Entry list */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-2 overflow-y-auto">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))
          ) : sorted.length === 0 ? (
            <Card className="border-border">
              <CardContent
                className="pt-6 pb-6 text-center"
                data-ocid="journal.empty_state"
              >
                <p className="text-sm text-muted-foreground">No entries yet.</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Click "New Entry" to start writing.
                </p>
              </CardContent>
            </Card>
          ) : (
            sorted.map((entry, idx) => (
              <button
                key={String(entry.id)}
                type="button"
                onClick={() => openEdit(entry)}
                className={`w-full text-left rounded-xl border p-3 transition-smooth ${
                  selected?.id === entry.id
                    ? "border-primary/40 bg-primary/8"
                    : "border-border hover:border-border hover:bg-muted/40"
                }`}
                data-ocid={`journal.item.${idx + 1}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {formatDate(entry.date)}
                  </span>
                  <span className="text-base">{entry.mood}</span>
                </div>
                <p className="text-sm text-foreground mt-1 line-clamp-2 leading-snug">
                  {entry.content || (
                    <span className="italic text-muted-foreground">
                      Empty entry
                    </span>
                  )}
                </p>
              </button>
            ))
          )}
        </div>

        {/* Editor */}
        <Card className="flex-1 border-border flex flex-col">
          {!isNew && !selected ? (
            <CardContent
              className="flex-1 flex flex-col items-center justify-center gap-3"
              data-ocid="journal.editor.empty_state"
            >
              <BookOpen className="h-10 w-10 text-muted-foreground/40" />
              <p className="text-muted-foreground">
                Select an entry or create a new one
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={openNew}
              >
                New Entry
              </Button>
            </CardContent>
          ) : (
            <CardContent className="pt-5 flex flex-col gap-4 flex-1">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label htmlFor="journal-date" className="text-sm">
                    Date
                  </Label>
                  <input
                    id="journal-date"
                    type="date"
                    value={draft.date}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, date: e.target.value }))
                    }
                    className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    data-ocid="journal.date_input"
                  />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Label className="text-sm">Mood</Label>
                  <div className="flex gap-1">
                    {MOODS.map((m) => (
                      <button
                        key={m.label}
                        type="button"
                        title={m.label}
                        onClick={() =>
                          setDraft((d) => ({ ...d, mood: m.emoji }))
                        }
                        className={`text-xl p-1 rounded-lg transition-smooth ${
                          draft.mood === m.emoji
                            ? "bg-primary/20 ring-1 ring-primary"
                            : "hover:bg-muted/60"
                        }`}
                        data-ocid={`journal.mood.${m.label.toLowerCase()}`}
                      >
                        {m.emoji}
                      </button>
                    ))}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {MOODS.find((m) => m.emoji === draft.mood)?.label}
                  </Badge>
                </div>
                {selected && (
                  <button
                    type="button"
                    onClick={() => setDeleteId(selected.id as string)}
                    className="ml-auto text-destructive hover:text-destructive/80 transition-smooth"
                    aria-label="Delete entry"
                    data-ocid="journal.delete_button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <Textarea
                value={draft.content}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, content: e.target.value }))
                }
                placeholder="Write your thoughts for today…"
                className="flex-1 min-h-[280px] font-body text-sm resize-none"
                data-ocid="journal.content_input"
              />

              <Button
                type="button"
                onClick={handleSave}
                disabled={saving || !draft.content.trim()}
                data-ocid="journal.save_button"
              >
                {saving ? "Saving…" : isNew ? "Create Entry" : "Save Changes"}
              </Button>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent data-ocid="journal.dialog">
          <DialogHeader>
            <DialogTitle>Delete Journal Entry</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The entry will be permanently
              deleted.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="journal.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteJournal.isPending}
              data-ocid="journal.confirm_button"
            >
              {deleteJournal.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
