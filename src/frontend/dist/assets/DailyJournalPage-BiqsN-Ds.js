import { am as useJournals, an as useAddJournal, ao as useUpdateJournal, ap as useDeleteJournal, r as reactExports, j as jsxRuntimeExports, R as BookOpen, B as Button, P as Plus, o as Skeleton, p as Trash2 } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { C as Card, c as CardContent } from "./card-B-k_XwUh.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogDescription, e as DialogFooter } from "./dialog-S2BtW_sz.js";
import { L as Label } from "./label-BKhEZ2OD.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import "./index-XRQXaYTP.js";
import "./index-BmLcfXbI.js";
const MOODS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Sad" },
  { emoji: "🔥", label: "Productive" },
  { emoji: "😴", label: "Tired" },
  { emoji: "😤", label: "Stressed" }
];
function today() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function DailyJournalPage() {
  var _a;
  const { data: journals = [], isLoading } = useJournals();
  const addJournal = useAddJournal();
  const updateJournal = useUpdateJournal();
  const deleteJournal = useDeleteJournal();
  const [selected, setSelected] = reactExports.useState(null);
  const [isNew, setIsNew] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState({
    date: today(),
    content: "",
    mood: "😊"
  });
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const sorted = reactExports.useMemo(
    () => [...journals ?? []].sort((a, b) => b.date.localeCompare(a.date)),
    [journals]
  );
  const openNew = () => {
    setDraft({ date: today(), content: "", mood: "😊" });
    setSelected(null);
    setIsNew(true);
  };
  const openEdit = reactExports.useCallback((entry) => {
    setDraft({ date: entry.date, content: entry.content, mood: entry.mood });
    setSelected(entry);
    setIsNew(false);
  }, []);
  reactExports.useEffect(() => {
    if (sorted.length > 0 && !selected && !isNew) {
      openEdit(sorted[0]);
    }
  }, [sorted, selected, isNew, openEdit]);
  const handleSave = async () => {
    if (!draft.content.trim()) return;
    if (isNew) {
      const entry = await addJournal.mutateAsync(draft);
      setIsNew(false);
      setSelected(entry);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 h-full flex flex-col gap-4", "data-ocid": "journal.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Daily Journal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Track your thoughts and mood" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          onClick: openNew,
          "data-ocid": "journal.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
            " New Entry"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-4 flex-1 min-h-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full lg:w-64 shrink-0 flex flex-col gap-2 overflow-y-auto", children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)
      )) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        CardContent,
        {
          className: "pt-6 pb-6 text-center",
          "data-ocid": "journal.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No entries yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: 'Click "New Entry" to start writing.' })
          ]
        }
      ) }) : sorted.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => openEdit(entry),
          className: `w-full text-left rounded-xl border p-3 transition-smooth ${(selected == null ? void 0 : selected.id) === entry.id ? "border-primary/40 bg-primary/8" : "border-border hover:border-border hover:bg-muted/40"}`,
          "data-ocid": `journal.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(entry.date) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: entry.mood })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-1 line-clamp-2 leading-snug", children: entry.content || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-muted-foreground", children: "Empty entry" }) })
          ]
        },
        String(entry.id)
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "flex-1 border-border flex flex-col", children: !isNew && !selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        CardContent,
        {
          className: "flex-1 flex flex-col items-center justify-center gap-3",
          "data-ocid": "journal.editor.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Select an entry or create a new one" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: openNew,
                children: "New Entry"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 flex flex-col gap-4 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "journal-date", className: "text-sm", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "journal-date",
                type: "date",
                value: draft.date,
                onChange: (e) => setDraft((d) => ({ ...d, date: e.target.value })),
                className: "rounded-md border border-input bg-background px-3 py-1.5 text-sm",
                "data-ocid": "journal.date_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Mood" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: MOODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                title: m.label,
                onClick: () => setDraft((d) => ({ ...d, mood: m.emoji })),
                className: `text-xl p-1 rounded-lg transition-smooth ${draft.mood === m.emoji ? "bg-primary/20 ring-1 ring-primary" : "hover:bg-muted/60"}`,
                "data-ocid": `journal.mood.${m.label.toLowerCase()}`,
                children: m.emoji
              },
              m.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: (_a = MOODS.find((m) => m.emoji === draft.mood)) == null ? void 0 : _a.label })
          ] }),
          selected && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setDeleteId(selected.id),
              className: "ml-auto text-destructive hover:text-destructive/80 transition-smooth",
              "aria-label": "Delete entry",
              "data-ocid": "journal.delete_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: draft.content,
            onChange: (e) => setDraft((d) => ({ ...d, content: e.target.value })),
            placeholder: "Write your thoughts for today…",
            className: "flex-1 min-h-[280px] font-body text-sm resize-none",
            "data-ocid": "journal.content_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: handleSave,
            disabled: saving || !draft.content.trim(),
            "data-ocid": "journal.save_button",
            children: saving ? "Saving…" : isNew ? "Create Entry" : "Save Changes"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!deleteId, onOpenChange: (o) => !o && setDeleteId(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "journal.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Journal Entry" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: "This action cannot be undone. The entry will be permanently deleted." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setDeleteId(null),
            "data-ocid": "journal.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "destructive",
            onClick: handleDelete,
            disabled: deleteJournal.isPending,
            "data-ocid": "journal.confirm_button",
            children: deleteJournal.isPending ? "Deleting…" : "Delete"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  DailyJournalPage as default
};
