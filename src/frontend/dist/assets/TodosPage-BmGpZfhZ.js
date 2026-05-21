import { g as createLucideIcon, q as useTodos, s as useAddTodo, t as useToggleTodo, v as useDeleteTodo, r as reactExports, j as jsxRuntimeExports, c as cn, I as Input, B as Button, P as Plus, o as Skeleton, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { C as CircleCheck } from "./circle-check-Qf_eFD4N.js";
import { A as AnimatePresence, f as format } from "./format-BGKgS9jt.js";
import { C as Circle } from "./circle-DyFEJrm1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
  ["path", { d: "M17 4v16", key: "7dpous" }]
];
const ArrowDownUp = createLucideIcon("arrow-down-up", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
];
const GripVertical = createLucideIcon("grip-vertical", __iconNode);
const toPriorityEnum = (p) => p;
const PRIORITY_CONFIG = {
  high: {
    label: "High",
    badge: "bg-red-500/20 text-red-400 border-red-500/30",
    dot: "bg-red-400",
    order: 0
  },
  medium: {
    label: "Medium",
    badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
    order: 1
  },
  low: {
    label: "Low",
    badge: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    dot: "bg-emerald-400",
    order: 2
  }
};
function StatsBar({ todos }) {
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const pct = total > 0 ? Math.round(done / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", children: [
        done,
        "/",
        total,
        " completed"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold gradient-text", children: [
        pct,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "h-full rounded-full gradient-bg",
        initial: { width: 0 },
        animate: { width: `${pct}%` },
        transition: { duration: 0.6, ease: "easeOut" }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 mt-3 text-xs text-muted-foreground", children: ["high", "medium", "low"].map((p) => {
      const count = todos.filter(
        (t) => t.priority === p && !t.completed
      ).length;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "w-1.5 h-1.5 rounded-full",
              PRIORITY_CONFIG[p].dot
            )
          }
        ),
        count,
        " ",
        PRIORITY_CONFIG[p].label
      ] }, p);
    }) })
  ] });
}
function TodosPage() {
  const { data: todos = [], isLoading } = useTodos();
  const addTodo = useAddTodo();
  const toggleTodo = useToggleTodo();
  const deleteTodo = useDeleteTodo();
  const [title, setTitle] = reactExports.useState("");
  const [priority, setPriority] = reactExports.useState("medium");
  const [dueDate, setDueDate] = reactExports.useState("");
  const [filter, setFilter] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("priority");
  const handleAdd = () => {
    if (!title.trim()) return;
    addTodo.mutate(
      {
        title: title.trim(),
        priority: toPriorityEnum(priority),
        dueDate: dueDate || null
      },
      {
        onSuccess: () => {
          setTitle("");
          setDueDate("");
          ue.success("Task added");
        }
      }
    );
  };
  const handleToggle = (id) => {
    toggleTodo.mutate(id);
  };
  const handleDelete = (id) => {
    deleteTodo.mutate(id, {
      onSuccess: () => ue.success("Task deleted")
    });
  };
  const isOverdue = (todo) => {
    if (todo.completed || !todo.dueDate || todo.dueDate.length === 0)
      return false;
    const dueDateVal = Array.isArray(todo.dueDate) ? todo.dueDate[0] : todo.dueDate;
    if (!dueDateVal) return false;
    return dueDateVal < format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  };
  const getDueDate = (todo) => {
    if (!todo.dueDate || todo.dueDate.length === 0) return null;
    return Array.isArray(todo.dueDate) ? todo.dueDate[0] ?? null : todo.dueDate;
  };
  const filtered = todos.filter(
    (t) => filter === "all" ? true : filter === "active" ? !t.completed : t.completed
  ).sort((a, b) => {
    if (sort === "priority")
      return PRIORITY_CONFIG[a.priority].order - PRIORITY_CONFIG[b.priority].order;
    if (sort === "date") {
      const da = getDueDate(a) ?? "9999";
      const db = getDueDate(b) ?? "9999";
      return da.localeCompare(db);
    }
    return Number(b.createdAt - a.createdAt);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-5", "data-ocid": "todos.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "To-Do List" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownUp, { className: "h-3.5 w-3.5 text-muted-foreground" }),
        ["priority", "date", "created"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSort(s),
            className: cn(
              "px-2 py-1 rounded-md transition-smooth capitalize",
              sort === s ? "bg-primary/20 text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": `todos.sort.${s}`,
            children: s
          },
          s
        ))
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { todos }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "What needs to be done?",
            value: title,
            onChange: (e) => setTitle(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleAdd(),
            className: "flex-1",
            "data-ocid": "todos.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: handleAdd,
            disabled: !title.trim(),
            "data-ocid": "todos.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
              " Add"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Priority:" }),
        ["high", "medium", "low"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setPriority(p),
            className: cn(
              "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-smooth",
              priority === p ? PRIORITY_CONFIG[p].badge : "border-border/50 text-muted-foreground hover:border-border"
            ),
            "data-ocid": `todos.priority.${p}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "w-1.5 h-1.5 rounded-full",
                    PRIORITY_CONFIG[p].dot
                  )
                }
              ),
              PRIORITY_CONFIG[p].label
            ]
          },
          p
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Due:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "date",
              value: dueDate,
              onChange: (e) => setDueDate(e.target.value),
              className: "text-xs bg-background border border-border rounded-md px-2 py-1 text-foreground focus:outline-none focus:border-primary",
              "data-ocid": "todos.due_date"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 glass-card rounded-full p-1 w-fit", children: ["all", "active", "done"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setFilter(f),
        className: cn(
          "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth capitalize",
          filter === f ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
        ),
        "data-ocid": `todos.filter.${f}`,
        children: f === "all" ? `All (${todos.length})` : f === "active" ? `Active (${todos.filter((t) => !t.completed).length})` : `Done (${todos.filter((t) => t.completed).length})`
      },
      f
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 4 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-xl" }, i)
    )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "todos.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-10 w-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: filter === "done" ? "No completed tasks" : "All clear!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: filter === "active" ? "Create a task to get started" : "" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: filtered.map((todo, i) => {
      const dueDateVal = getDueDate(todo);
      const overdue = isOverdue(todo);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { delay: i * 0.04 },
          className: cn(
            "glass-card rounded-xl px-4 py-3 flex items-center gap-3 group",
            overdue && "border border-red-500/30"
          ),
          "data-ocid": `todos.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-4 w-4 text-muted-foreground/40 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleToggle(todo.id),
                className: cn(
                  "shrink-0 transition-smooth",
                  todo.completed ? "text-primary" : "text-muted-foreground hover:text-primary"
                ),
                "data-ocid": `todos.checkbox.${i + 1}`,
                children: todo.completed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-5 w-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-sm font-medium",
                    todo.completed && "line-through text-muted-foreground"
                  ),
                  children: todo.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mt-0.5 flex-wrap", children: dueDateVal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                overdue && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3 text-red-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: cn(
                      "text-xs",
                      overdue ? "text-red-400" : "text-muted-foreground"
                    ),
                    children: [
                      overdue ? "Overdue" : "Due",
                      ": ",
                      dueDateVal
                    ]
                  }
                )
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: cn(
                  "text-xs shrink-0",
                  PRIORITY_CONFIG[todo.priority].badge
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "w-1.5 h-1.5 rounded-full mr-1",
                        PRIORITY_CONFIG[todo.priority].dot
                      )
                    }
                  ),
                  PRIORITY_CONFIG[todo.priority].label
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 hover:text-destructive transition-smooth",
                onClick: () => handleDelete(todo.id),
                "data-ocid": `todos.delete_button.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
              }
            )
          ]
        },
        String(todo.id)
      );
    }) }) })
  ] });
}
export {
  TodosPage as default
};
