import { g as createLucideIcon, h as useNotes, i as useAddNote, k as useUpdateNote, l as useDeleteNote, r as reactExports, m as ue, j as jsxRuntimeExports, B as Button, P as Plus, n as Search, I as Input, o as Skeleton, F as FileText, c as cn, p as Trash2, X } from "./index-DU2bXrvN.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { f as format, A as AnimatePresence } from "./format-BGKgS9jt.js";
import { C as Check } from "./check-CULmAUyO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89", key: "znwnzq" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
      key: "c9qhm2"
    }
  ]
];
const PinOff = createLucideIcon("pin-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      key: "1nkz8b"
    }
  ]
];
const Pin = createLucideIcon("pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const NOTE_COLORS = [
  "bg-background",
  "bg-amber-500/10",
  "bg-violet-500/10",
  "bg-emerald-500/10",
  "bg-rose-500/10",
  "bg-cyan-500/10",
  "bg-blue-500/10"
];
const COLOR_DOT_STYLES = [
  "bg-muted-foreground/30",
  "bg-amber-400",
  "bg-violet-400",
  "bg-emerald-400",
  "bg-rose-400",
  "bg-cyan-400",
  "bg-blue-400"
];
function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent ?? tmp.innerText ?? "";
}
function NoteEditor({
  note,
  onSave,
  onCancel
}) {
  const [title, setTitle] = reactExports.useState(note.title);
  const [color, setColor] = reactExports.useState(note.color ?? "bg-background");
  const [textColor, setTextColor] = reactExports.useState(note.textColor ?? "inherit");
  const [saveState, setSaveState] = reactExports.useState(
    "idle"
  );
  const editorRef = reactExports.useRef(null);
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = note.content;
  }, []);
  const triggerSave = reactExports.useCallback(
    (t, html, c, tc) => {
      if (!t.trim()) return;
      setSaveState("saving");
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        onSave(t, html, c, tc);
        setSaveState("saved");
        setTimeout(() => setSaveState("idle"), 2e3);
      }, 500);
    },
    [onSave]
  );
  const handleInput = () => {
    var _a;
    const html = ((_a = editorRef.current) == null ? void 0 : _a.innerHTML) ?? "";
    triggerSave(title, html, color, textColor);
  };
  const handleTitleChange = (v) => {
    var _a;
    setTitle(v);
    const html = ((_a = editorRef.current) == null ? void 0 : _a.innerHTML) ?? "";
    triggerSave(v, html, color, textColor);
  };
  const applyTextColor = (hex) => {
    var _a, _b, _c;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      setTextColor(hex);
      (_a = editorRef.current) == null ? void 0 : _a.focus();
      return;
    }
    const range = selection.getRangeAt(0);
    const span = document.createElement("span");
    span.style.color = hex;
    try {
      const fragment = range.extractContents();
      span.appendChild(fragment);
      range.insertNode(span);
      selection.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      selection.addRange(newRange);
    } catch {
    }
    setTextColor(hex);
    const html = ((_b = editorRef.current) == null ? void 0 : _b.innerHTML) ?? "";
    triggerSave(title, html, color, hex);
    (_c = editorRef.current) == null ? void 0 : _c.focus();
  };
  const applyFormat = (tag) => {
    var _a, _b, _c;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      (_a = editorRef.current) == null ? void 0 : _a.focus();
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
    }
    const html = ((_b = editorRef.current) == null ? void 0 : _b.innerHTML) ?? "";
    triggerSave(title, html, color, textColor);
    (_c = editorRef.current) == null ? void 0 : _c.focus();
  };
  const TEXT_COLORS = [
    { hex: "#e2e8f0", label: "Default" },
    { hex: "#f87171", label: "Red" },
    { hex: "#fb923c", label: "Orange" },
    { hex: "#facc15", label: "Yellow" },
    { hex: "#4ade80", label: "Green" },
    { hex: "#60a5fa", label: "Blue" },
    { hex: "#a78bfa", label: "Purple" },
    { hex: "#f472b6", label: "Pink" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        placeholder: "Note title...",
        value: title,
        onChange: (e) => handleTitleChange(e.target.value),
        className: "text-base font-semibold bg-transparent border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary",
        "data-ocid": "notes.title_input"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
      ["b", "i", "u", "s"].map((tag, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onMouseDown: (e) => {
            e.preventDefault();
            applyFormat(tag);
          },
          className: cn(
            "w-7 h-7 rounded text-xs font-medium border border-border/60 hover:bg-muted transition-smooth",
            i === 0 && "font-bold",
            i === 1 && "italic",
            i === 2 && "underline",
            i === 3 && "line-through"
          ),
          children: ["B", "I", "U", "S"][i]
        },
        tag
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 border-l border-border/40 pl-2", children: [
        TEXT_COLORS.map(({ hex, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            title: label,
            onMouseDown: (e) => {
              e.preventDefault();
              applyTextColor(hex);
            },
            className: cn(
              "w-4 h-4 rounded-full border-2 transition-smooth hover:scale-125",
              textColor === hex ? "border-primary scale-125" : "border-transparent"
            ),
            style: { backgroundColor: hex },
            "aria-label": `Text color: ${label}`
          },
          hex
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "w-5 h-5 rounded border border-border/60 overflow-hidden cursor-pointer hover:scale-110 transition-smooth flex items-center justify-center",
            title: "Custom color",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: textColor,
                  onChange: (e) => applyTextColor(e.target.value),
                  className: "opacity-0 absolute w-1 h-1"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-muted-foreground select-none", children: "A" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1 text-xs", children: [
        saveState === "saving" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }),
          " Saving..."
        ] }),
        saveState === "saved" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-emerald-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
          " Saved"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: NOTE_COLORS.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setColor(c),
          className: cn(
            "w-4 h-4 rounded-full border-2 transition-smooth",
            COLOR_DOT_STYLES[idx],
            color === c ? "border-primary scale-125" : "border-transparent hover:scale-110"
          ),
          "aria-label": `Background color ${idx}`
        },
        c
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: editorRef,
        contentEditable: true,
        suppressContentEditableWarning: true,
        onInput: handleInput,
        className: "flex-1 min-h-[200px] outline-none text-sm leading-relaxed text-foreground p-3 rounded-lg border border-border/40 focus:border-primary/50 overflow-y-auto scrollbar-thin",
        "data-ocid": "notes.content_input",
        style: { whiteSpace: "pre-wrap" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => {
            var _a;
            return onSave(
              title.trim(),
              ((_a = editorRef.current) == null ? void 0 : _a.innerHTML) ?? "",
              color,
              textColor
            );
          },
          disabled: !title.trim(),
          "data-ocid": "notes.save_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-3.5 w-3.5 mr-1" }),
            " Save"
          ]
        }
      ),
      onCancel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "ghost",
          onClick: onCancel,
          "data-ocid": "notes.cancel_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5 mr-1" }),
            " Cancel"
          ]
        }
      )
    ] })
  ] });
}
function NotesPage() {
  const { data: rawNotes = [], isLoading } = useNotes();
  const addNote = useAddNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();
  const [localPins, setLocalPins] = reactExports.useState({});
  const [localColors, setLocalColors] = reactExports.useState({});
  const notes = rawNotes.map((n) => ({
    ...n,
    textColor: n.textColor ?? void 0,
    pinned: localPins[String(n.id)] ?? false,
    color: localColors[String(n.id)] ?? "bg-background"
  }));
  const [search, setSearch] = reactExports.useState("");
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [creating, setCreating] = reactExports.useState(false);
  const selected = notes.find((n) => n.id === selectedId) ?? null;
  const sorted = [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return Number(b.updatedAt - a.updatedAt);
  });
  const filtered = sorted.filter(
    (n) => n.title.toLowerCase().includes(search.toLowerCase()) || stripHtml(n.content).toLowerCase().includes(search.toLowerCase())
  );
  const handleCreate = reactExports.useCallback(
    (title, content, _color, textColor) => {
      if (!title.trim()) return;
      const tc = textColor === "inherit" ? void 0 : textColor;
      addNote.mutate(
        { title, content, textColor: tc },
        {
          onSuccess: () => {
            setCreating(false);
            ue.success("Note created");
          }
        }
      );
    },
    [addNote]
  );
  const handleUpdate = reactExports.useCallback(
    (title, content, color, textColor) => {
      if (!selected) return;
      const tc = textColor === "inherit" ? void 0 : textColor;
      updateNote.mutate(
        { id: selected.id, title, content, textColor: tc },
        {
          onSuccess: () => {
            setLocalColors((prev) => ({
              ...prev,
              [String(selected.id)]: color
            }));
            ue.success("Note saved", { duration: 1500 });
          }
        }
      );
    },
    [selected, updateNote]
  );
  const handleDelete = (id, e) => {
    e.stopPropagation();
    deleteNote.mutate(id, {
      onSuccess: () => {
        if (selectedId === id) setSelectedId(null);
        ue.success("Note deleted");
      }
    });
  };
  const handlePin = (id, e) => {
    e.stopPropagation();
    setLocalPins((prev) => ({ ...prev, [String(id)]: !prev[String(id)] }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex h-[calc(100vh-4rem)] overflow-hidden",
      "data-ocid": "notes.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-72 flex flex-col border-r border-border/50 bg-card/40 backdrop-blur-sm shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-lg font-bold gradient-text", children: "Smart Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  className: "h-8 w-8",
                  onClick: () => {
                    setCreating(true);
                    setSelectedId(null);
                  },
                  "aria-label": "New note",
                  "data-ocid": "notes.add_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search notes...",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  className: "pl-8 h-8 text-sm",
                  "data-ocid": "notes.search_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1", children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)
          )) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-8 text-muted-foreground text-sm",
              "data-ocid": "notes.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-8 w-8 mx-auto mb-2 opacity-40" }),
                search ? "No matching notes" : "No notes yet"
              ]
            }
          ) : filtered.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              initial: { opacity: 0, x: -8 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: i * 0.03 },
              onClick: () => {
                setSelectedId(note.id);
                setCreating(false);
              },
              className: cn(
                "w-full text-left px-3 py-2.5 rounded-lg transition-smooth group relative",
                note.color !== "bg-background" ? note.color : "",
                selectedId === note.id ? "bg-primary/15 border border-primary/30" : "hover:bg-muted/60 border border-transparent"
              ),
              "data-ocid": `notes.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate pr-8", children: note.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 line-clamp-2", children: stripHtml(note.content) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: format(
                  new Date(Number(note.updatedAt / 1000000n)),
                  "MMM d"
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 flex gap-0.5 opacity-0 group-hover:opacity-100", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: (e) => handlePin(note.id, e),
                      className: cn(
                        "h-5 w-5 flex items-center justify-center rounded transition-smooth",
                        note.pinned ? "text-primary" : "hover:text-primary"
                      ),
                      "aria-label": "Pin note",
                      children: note.pinned ? /* @__PURE__ */ jsxRuntimeExports.jsx(PinOff, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { className: "h-3 w-3" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: (e) => handleDelete(note.id, e),
                      className: "h-5 w-5 flex items-center justify-center rounded hover:text-destructive transition-smooth",
                      "aria-label": "Delete note",
                      "data-ocid": `notes.delete_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
                    }
                  )
                ] })
              ]
            },
            String(note.id)
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: creating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -8 },
            className: "glass-card rounded-2xl p-6 h-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4 font-medium uppercase tracking-wider", children: "New Note" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                NoteEditor,
                {
                  note: { title: "", content: "", color: "bg-background" },
                  onSave: handleCreate,
                  onCancel: () => setCreating(false)
                }
              )
            ]
          },
          "create"
        ) : selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -8 },
            className: cn(
              "glass-card rounded-2xl p-6 h-full flex flex-col",
              selected.color
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider", children: "Editing" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7 hover:text-destructive",
                      onClick: (e) => handleDelete(selected.id, e),
                      "aria-label": "Delete note",
                      "data-ocid": "notes.delete_selected_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      className: "h-7 w-7",
                      onClick: () => setSelectedId(null),
                      "aria-label": "Close",
                      "data-ocid": "notes.close_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                NoteEditor,
                {
                  note: selected,
                  onSave: handleUpdate
                },
                String(selected.id)
              ) })
            ]
          },
          String(selected.id)
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex flex-col items-center justify-center h-full text-muted-foreground gap-4",
            "data-ocid": "notes.editor_empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-9 w-9 opacity-40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Select a note to edit" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Or create a new one with the + button" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  onClick: () => setCreating(true),
                  "data-ocid": "notes.new_note_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
                    " New Note"
                  ]
                }
              )
            ]
          },
          "empty"
        ) }) })
      ]
    }
  );
}
export {
  NotesPage as default
};
