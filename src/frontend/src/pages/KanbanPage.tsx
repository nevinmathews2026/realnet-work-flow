import type { KanbanCard } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddKanbanCard,
  useDeleteKanbanCard,
  useKanbanCards,
  useMoveKanbanCard,
  useUpdateKanbanCard,
} from "@/hooks/useBackend";
import {
  ChevronLeft,
  ChevronRight,
  KanbanSquare,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";

type Column = "todo" | "inprogress" | "done";

const COLUMNS: { id: Column; label: string; color: string; badge: string }[] = [
  {
    id: "todo",
    label: "To Do",
    color: "border-t-blue-500/70 dark:border-t-blue-400",
    badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    id: "inprogress",
    label: "In Progress",
    color: "border-t-yellow-500/70 dark:border-t-yellow-400",
    badge: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  },
  {
    id: "done",
    label: "Done",
    color: "border-t-green-500/70 dark:border-t-green-400",
    badge: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
];

const COL_ORDER: Column[] = ["todo", "inprogress", "done"];

type FormState = { title: string; description: string };

export default function KanbanPage() {
  const { data: cards = [], isLoading } = useKanbanCards();
  const addCard = useAddKanbanCard();
  const updateCard = useUpdateKanbanCard();
  const moveCard = useMoveKanbanCard();
  const deleteCard = useDeleteKanbanCard();

  const [addingIn, setAddingIn] = useState<Column | null>(null);
  const [addForm, setAddForm] = useState<FormState>({
    title: "",
    description: "",
  });
  const [editCard, setEditCard] = useState<KanbanCard | null>(null);
  const [editForm, setEditForm] = useState<FormState>({
    title: "",
    description: "",
  });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const cardsForCol = (col: Column) => cards.filter((c) => c.column === col);

  const handleAdd = async (col: Column) => {
    if (!addForm.title.trim()) return;
    await addCard.mutateAsync({
      title: addForm.title,
      description: addForm.description,
      column: col,
    });
    setAddingIn(null);
    setAddForm({ title: "", description: "" });
  };

  const openEdit = (card: KanbanCard) => {
    setEditCard(card);
    setEditForm({ title: card.title, description: card.description });
  };

  const handleUpdate = async () => {
    if (!editCard || !editForm.title.trim()) return;
    await updateCard.mutateAsync({ id: editCard.id as string, ...editForm });
    setEditCard(null);
  };

  const handleMove = (card: KanbanCard, dir: "left" | "right") => {
    const idx = COL_ORDER.indexOf(card.column as Column);
    const nextCol = dir === "left" ? COL_ORDER[idx - 1] : COL_ORDER[idx + 1];
    if (!nextCol) return;
    moveCard.mutate({ id: card.id as string, column: nextCol });
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteCard.mutateAsync(deleteId);
    setDeleteId(null);
  };

  return (
    <div className="p-6 flex flex-col gap-6 h-full" data-ocid="kanban.page">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <KanbanSquare className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Kanban Board
          </h1>
          <p className="text-sm text-muted-foreground">
            Visual task management across columns
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0 overflow-y-auto">
        {COLUMNS.map((col) => {
          const colCards = cardsForCol(col.id);
          const colIdx = COL_ORDER.indexOf(col.id);
          return (
            <div
              key={col.id}
              className="flex flex-col gap-3"
              data-ocid={`kanban.${col.id}.panel`}
            >
              {/* Column header */}
              <div
                className={`rounded-xl border border-border bg-card border-t-4 ${col.color} p-3`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">
                      {col.label}
                    </CardTitle>
                    <span
                      className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${col.badge}`}
                    >
                      {colCards.length}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => {
                      setAddingIn(col.id);
                      setAddForm({ title: "", description: "" });
                    }}
                    data-ocid={`kanban.${col.id}.add_button`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Inline add form */}
                {addingIn === col.id && (
                  <div className="mt-3 space-y-2">
                    <Input
                      value={addForm.title}
                      onChange={(e) =>
                        setAddForm((f) => ({ ...f, title: e.target.value }))
                      }
                      placeholder="Card title…"
                      className="h-8 text-sm"
                      data-ocid={`kanban.${col.id}.title_input`}
                      autoFocus
                      onKeyDown={(e) => e.key === "Enter" && handleAdd(col.id)}
                    />
                    <Textarea
                      value={addForm.description}
                      onChange={(e) =>
                        setAddForm((f) => ({
                          ...f,
                          description: e.target.value,
                        }))
                      }
                      placeholder="Description (optional)…"
                      className="text-sm min-h-[60px] resize-none"
                      data-ocid={`kanban.${col.id}.desc_input`}
                    />
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        className="h-7 text-xs"
                        disabled={!addForm.title.trim() || addCard.isPending}
                        onClick={() => handleAdd(col.id)}
                        data-ocid={`kanban.${col.id}.submit_button`}
                      >
                        Add Card
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="h-7 text-xs"
                        onClick={() => setAddingIn(null)}
                        data-ocid={`kanban.${col.id}.cancel_button`}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-2 flex-1">
                {isLoading ? (
                  Array.from({ length: 2 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                    <Skeleton key={i} className="h-20 rounded-xl" />
                  ))
                ) : colCards.length === 0 ? (
                  <Card
                    className="border-dashed border-border"
                    data-ocid={`kanban.${col.id}.empty_state`}
                  >
                    <CardContent className="py-6 text-center">
                      <p className="text-xs text-muted-foreground">
                        No cards yet
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  colCards.map((card, idx) => (
                    <Card
                      key={String(card.id)}
                      className="border-border hover:border-primary/30 transition-smooth group"
                      data-ocid={`kanban.${col.id}.item.${idx + 1}`}
                    >
                      <CardHeader className="pb-1 pt-3 px-3">
                        <div className="flex items-start justify-between gap-1">
                          <p className="text-sm font-semibold text-foreground leading-tight">
                            {card.title}
                          </p>
                          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-smooth shrink-0">
                            <button
                              type="button"
                              onClick={() => openEdit(card)}
                              className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-smooth"
                              aria-label="Edit card"
                              data-ocid={`kanban.${col.id}.edit_button.${idx + 1}`}
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteId(card.id as string)}
                              className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-smooth"
                              aria-label="Delete card"
                              data-ocid={`kanban.${col.id}.delete_button.${idx + 1}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </CardHeader>
                      {card.description && (
                        <CardContent className="px-3 pb-2">
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {card.description}
                          </p>
                        </CardContent>
                      )}
                      <CardContent className="px-3 pb-3 pt-0 flex gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          disabled={colIdx === 0}
                          onClick={() => handleMove(card, "left")}
                          aria-label="Move left"
                          data-ocid={`kanban.${col.id}.move_left.${idx + 1}`}
                        >
                          <ChevronLeft className="h-3 w-3" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          disabled={colIdx === COL_ORDER.length - 1}
                          onClick={() => handleMove(card, "right")}
                          aria-label="Move right"
                          data-ocid={`kanban.${col.id}.move_right.${idx + 1}`}
                        >
                          <ChevronRight className="h-3 w-3" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editCard} onOpenChange={(o) => !o && setEditCard(null)}>
        <DialogContent data-ocid="kanban.edit.dialog">
          <DialogHeader>
            <DialogTitle>Edit Card</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, title: e.target.value }))
                }
                className="mt-1"
                data-ocid="kanban.edit.title_input"
              />
            </div>
            <div>
              <Label htmlFor="edit-desc">Description</Label>
              <Textarea
                id="edit-desc"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, description: e.target.value }))
                }
                className="mt-1 min-h-[80px] resize-none"
                data-ocid="kanban.edit.desc_input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditCard(null)}
              data-ocid="kanban.edit.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleUpdate}
              disabled={!editForm.title.trim() || updateCard.isPending}
              data-ocid="kanban.edit.save_button"
            >
              {updateCard.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent data-ocid="kanban.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Card</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete this card? This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="kanban.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteCard.isPending}
              data-ocid="kanban.delete.confirm_button"
            >
              {deleteCard.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
