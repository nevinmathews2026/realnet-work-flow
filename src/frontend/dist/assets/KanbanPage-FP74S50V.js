import { as as useKanbanCards, at as useAddKanbanCard, au as useUpdateKanbanCard, av as useMoveKanbanCard, aw as useDeleteKanbanCard, r as reactExports, j as jsxRuntimeExports, ax as SquareKanban, B as Button, P as Plus, I as Input, o as Skeleton, p as Trash2, G as ChevronRight } from "./index-DU2bXrvN.js";
import { b as CardTitle, C as Card, c as CardContent, a as CardHeader } from "./card-B-k_XwUh.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogFooter } from "./dialog-S2BtW_sz.js";
import { L as Label } from "./label-BKhEZ2OD.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { P as Pencil } from "./pencil-BR-vN5Nt.js";
import { C as ChevronLeft } from "./chevron-left-DyuPP94h.js";
import "./index-XRQXaYTP.js";
import "./index-BmLcfXbI.js";
const COLUMNS = [
  {
    id: "todo",
    label: "To Do",
    color: "border-t-blue-500/70 dark:border-t-blue-400",
    badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400"
  },
  {
    id: "inprogress",
    label: "In Progress",
    color: "border-t-yellow-500/70 dark:border-t-yellow-400",
    badge: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
  },
  {
    id: "done",
    label: "Done",
    color: "border-t-green-500/70 dark:border-t-green-400",
    badge: "bg-green-500/10 text-green-600 dark:text-green-400"
  }
];
const COL_ORDER = ["todo", "inprogress", "done"];
function KanbanPage() {
  const { data: cards = [], isLoading } = useKanbanCards();
  const addCard = useAddKanbanCard();
  const updateCard = useUpdateKanbanCard();
  const moveCard = useMoveKanbanCard();
  const deleteCard = useDeleteKanbanCard();
  const [addingIn, setAddingIn] = reactExports.useState(null);
  const [addForm, setAddForm] = reactExports.useState({
    title: "",
    description: ""
  });
  const [editCard, setEditCard] = reactExports.useState(null);
  const [editForm, setEditForm] = reactExports.useState({
    title: "",
    description: ""
  });
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const cardsForCol = (col) => cards.filter((c) => c.column === col);
  const handleAdd = async (col) => {
    if (!addForm.title.trim()) return;
    await addCard.mutateAsync({
      title: addForm.title,
      description: addForm.description,
      column: col
    });
    setAddingIn(null);
    setAddForm({ title: "", description: "" });
  };
  const openEdit = (card) => {
    setEditCard(card);
    setEditForm({ title: card.title, description: card.description });
  };
  const handleUpdate = async () => {
    if (!editCard || !editForm.title.trim()) return;
    await updateCard.mutateAsync({ id: editCard.id, ...editForm });
    setEditCard(null);
  };
  const handleMove = (card, dir) => {
    const idx = COL_ORDER.indexOf(card.column);
    const nextCol = dir === "left" ? COL_ORDER[idx - 1] : COL_ORDER[idx + 1];
    if (!nextCol) return;
    moveCard.mutate({ id: card.id, column: nextCol });
  };
  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteCard.mutateAsync(deleteId);
    setDeleteId(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col gap-6 h-full", "data-ocid": "kanban.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareKanban, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Kanban Board" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Visual task management across columns" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0 overflow-y-auto", children: COLUMNS.map((col) => {
      const colCards = cardsForCol(col.id);
      const colIdx = COL_ORDER.indexOf(col.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col gap-3",
          "data-ocid": `kanban.${col.id}.panel`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `rounded-xl border border-border bg-card border-t-4 ${col.color} p-3`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: col.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-xs font-bold px-1.5 py-0.5 rounded-full ${col.badge}`,
                          children: colCards.length
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        className: "h-7 w-7",
                        onClick: () => {
                          setAddingIn(col.id);
                          setAddForm({ title: "", description: "" });
                        },
                        "data-ocid": `kanban.${col.id}.add_button`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ] }),
                  addingIn === col.id && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: addForm.title,
                        onChange: (e) => setAddForm((f) => ({ ...f, title: e.target.value })),
                        placeholder: "Card title…",
                        className: "h-8 text-sm",
                        "data-ocid": `kanban.${col.id}.title_input`,
                        autoFocus: true,
                        onKeyDown: (e) => e.key === "Enter" && handleAdd(col.id)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        value: addForm.description,
                        onChange: (e) => setAddForm((f) => ({
                          ...f,
                          description: e.target.value
                        })),
                        placeholder: "Description (optional)…",
                        className: "text-sm min-h-[60px] resize-none",
                        "data-ocid": `kanban.${col.id}.desc_input`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          className: "h-7 text-xs",
                          disabled: !addForm.title.trim() || addCard.isPending,
                          onClick: () => handleAdd(col.id),
                          "data-ocid": `kanban.${col.id}.submit_button`,
                          children: "Add Card"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "ghost",
                          className: "h-7 text-xs",
                          onClick: () => setAddingIn(null),
                          "data-ocid": `kanban.${col.id}.cancel_button`,
                          children: "Cancel"
                        }
                      )
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 flex-1", children: isLoading ? Array.from({ length: 2 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)
            )) : colCards.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "border-dashed border-border",
                "data-ocid": `kanban.${col.id}.empty_state`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "py-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No cards yet" }) })
              }
            ) : colCards.map((card, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border-border hover:border-primary/30 transition-smooth group",
                "data-ocid": `kanban.${col.id}.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-1 pt-3 px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-tight", children: card.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0.5 opacity-0 group-hover:opacity-100 transition-smooth shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => openEdit(card),
                          className: "p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-smooth",
                          "aria-label": "Edit card",
                          "data-ocid": `kanban.${col.id}.edit_button.${idx + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setDeleteId(card.id),
                          className: "p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-smooth",
                          "aria-label": "Delete card",
                          "data-ocid": `kanban.${col.id}.delete_button.${idx + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
                        }
                      )
                    ] })
                  ] }) }),
                  card.description && /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-3 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: card.description }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-3 pb-3 pt-0 flex gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        className: "h-6 w-6",
                        disabled: colIdx === 0,
                        onClick: () => handleMove(card, "left"),
                        "aria-label": "Move left",
                        "data-ocid": `kanban.${col.id}.move_left.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3 w-3" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        className: "h-6 w-6",
                        disabled: colIdx === COL_ORDER.length - 1,
                        onClick: () => handleMove(card, "right"),
                        "aria-label": "Move right",
                        "data-ocid": `kanban.${col.id}.move_right.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
                      }
                    )
                  ] })
                ]
              },
              String(card.id)
            )) })
          ]
        },
        col.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!editCard, onOpenChange: (o) => !o && setEditCard(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "kanban.edit.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Edit Card" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-title", children: "Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-title",
              value: editForm.title,
              onChange: (e) => setEditForm((f) => ({ ...f, title: e.target.value })),
              className: "mt-1",
              "data-ocid": "kanban.edit.title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-desc", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "edit-desc",
              value: editForm.description,
              onChange: (e) => setEditForm((f) => ({ ...f, description: e.target.value })),
              className: "mt-1 min-h-[80px] resize-none",
              "data-ocid": "kanban.edit.desc_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setEditCard(null),
            "data-ocid": "kanban.edit.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: handleUpdate,
            disabled: !editForm.title.trim() || updateCard.isPending,
            "data-ocid": "kanban.edit.save_button",
            children: updateCard.isPending ? "Saving…" : "Save"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!deleteId, onOpenChange: (o) => !o && setDeleteId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "kanban.delete.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Card" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Are you sure you want to delete this card? This cannot be undone." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setDeleteId(null),
            "data-ocid": "kanban.delete.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "destructive",
            onClick: handleDelete,
            disabled: deleteCard.isPending,
            "data-ocid": "kanban.delete.confirm_button",
            children: deleteCard.isPending ? "Deleting…" : "Delete"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  KanbanPage as default
};
