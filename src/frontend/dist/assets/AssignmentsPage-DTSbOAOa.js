import { a3 as useAssignments, a4 as useAddAssignment, a5 as useUpdateAssignment, a6 as useDeleteAssignment, r as reactExports, a7 as AssignmentStatus, j as jsxRuntimeExports, a8 as ClipboardList, I as Input, B as Button, P as Plus, c as cn, o as Skeleton, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
function getDaysUntil(dueDateStr) {
  const due = new Date(dueDateStr);
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24));
}
function isOverdueAssignment(a) {
  return a.status !== "completed" && getDaysUntil(a.dueDate) < 0;
}
function getEffectiveStatus(a) {
  if (isOverdueAssignment(a)) return "overdue";
  return a.status;
}
function getUrgencyClass(daysUntil, status) {
  if (status === "completed") return "border-l-emerald-500";
  if (daysUntil < 0) return "border-l-red-600";
  if (daysUntil < 3) return "border-l-red-500";
  if (daysUntil < 7) return "border-l-yellow-500";
  return "border-l-emerald-500";
}
function getDueBadge(daysUntil, status) {
  if (status === "completed")
    return {
      label: "Done",
      cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
    };
  if (daysUntil < 0)
    return {
      label: `${Math.abs(daysUntil)}d overdue`,
      cls: "bg-red-500/15 text-red-400 border-red-500/30"
    };
  if (daysUntil === 0)
    return {
      label: "Due today",
      cls: "bg-red-500/15 text-red-400 border-red-500/30"
    };
  if (daysUntil === 1)
    return {
      label: "Tomorrow",
      cls: "bg-orange-500/15 text-orange-400 border-orange-500/30"
    };
  if (daysUntil < 7)
    return {
      label: `${daysUntil}d left`,
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
    };
  return {
    label: `${daysUntil}d left`,
    cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
  };
}
const STATUS_LABEL = {
  pending: "Not Started",
  inProgress: "In Progress",
  completed: "Completed",
  overdue: "Overdue"
};
const STATUS_BADGE_CLASS = {
  pending: "bg-muted/60 text-muted-foreground border-border",
  inProgress: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  completed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  overdue: "bg-red-500/15 text-red-400 border-red-500/30"
};
const nextStatus = (s) => {
  if (s === AssignmentStatus.pending) return AssignmentStatus.inProgress;
  if (s === AssignmentStatus.inProgress) return AssignmentStatus.completed;
  return AssignmentStatus.pending;
};
function AssignmentsPage() {
  const { data: assignments = [], isLoading } = useAssignments();
  const addAssignment = useAddAssignment();
  const updateAssignment = useUpdateAssignment();
  const deleteAssignment = useDeleteAssignment();
  const [form, setForm] = reactExports.useState({
    title: "",
    course: "",
    dueDate: ""
  });
  const [filter, setFilter] = reactExports.useState("all");
  const [showNotes, setShowNotes] = reactExports.useState(false);
  const overdueCount = assignments.filter(isOverdueAssignment).length;
  const withStatus = assignments.map((a) => ({
    ...a,
    effectiveStatus: getEffectiveStatus(a)
  }));
  const sorted = [...withStatus].sort((a, b) => {
    if (a.status === "completed" && b.status !== "completed") return 1;
    if (a.status !== "completed" && b.status === "completed") return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
  const filtered = sorted.filter(
    (a) => filter === "all" || a.effectiveStatus === filter
  );
  const completed = assignments.filter((a) => a.status === "completed").length;
  const handleAdd = () => {
    if (!form.title.trim() || !form.course.trim() || !form.dueDate) return;
    addAssignment.mutate(
      {
        title: form.title.trim(),
        course: form.course.trim(),
        dueDate: form.dueDate
      },
      {
        onSuccess: () => {
          setForm({ title: "", course: "", dueDate: "" });
          ue.success("Assignment added");
        }
      }
    );
  };
  const handleUpdateStatus = (id, currentStatus) => {
    const next = nextStatus(currentStatus);
    updateAssignment.mutate({ id, status: next });
  };
  const handleDelete = (id) => {
    deleteAssignment.mutate(id, {
      onSuccess: () => ue.success("Assignment deleted")
    });
  };
  const filters = [
    { key: "all", label: "All" },
    { key: AssignmentStatus.pending, label: "Not Started" },
    { key: AssignmentStatus.inProgress, label: "In Progress" },
    { key: AssignmentStatus.completed, label: "Completed" },
    { key: "overdue", label: "Overdue" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-3xl mx-auto space-y-6",
      "data-ocid": "assignments.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Assignment Tracker" })
          ] }),
          assignments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold", children: [
              completed,
              "/",
              assignments.length
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "completed" }),
            overdueCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-400", children: [
              overdueCount,
              " overdue"
            ] })
          ] })
        ] }),
        assignments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full gradient-bg rounded-full transition-all duration-700",
            style: { width: `${completed / assignments.length * 100}%` }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: "Add Assignment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Assignment title",
                value: form.title,
                onChange: (e) => setForm({ ...form, title: e.target.value }),
                "data-ocid": "assignments.title_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Course / Subject",
                value: form.course,
                onChange: (e) => setForm({ ...form, course: e.target.value }),
                "data-ocid": "assignments.subject_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "date",
                value: form.dueDate,
                onChange: (e) => setForm({ ...form, dueDate: e.target.value }),
                className: "h-10 text-sm bg-background border border-border rounded-md px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring col-span-1",
                "data-ocid": "assignments.due_date_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setShowNotes((s) => !s),
                children: showNotes ? "Hide Notes" : "+ Notes"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleAdd,
                disabled: !form.title.trim() || !form.course.trim() || !form.dueDate,
                "data-ocid": "assignments.add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                  "Add"
                ]
              }
            )
          ] }),
          showNotes && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Notes (optional)",
              "data-ocid": "assignments.notes_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: filters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setFilter(f.key),
            className: cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-smooth",
              filter === f.key ? "gradient-bg text-white" : "bg-muted text-muted-foreground hover:bg-muted/70"
            ),
            "data-ocid": `assignments.filter.${f.key}`,
            children: [
              f.label,
              f.key !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 opacity-70", children: [
                "(",
                withStatus.filter((a) => a.effectiveStatus === f.key).length,
                ")"
              ] })
            ]
          },
          f.key
        )) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 3 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)
        )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-16 text-muted-foreground",
            "data-ocid": "assignments.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: filter === "all" ? "No assignments yet" : "None in this category" }),
              filter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Add your first assignment above" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: filtered.map((a, i) => {
          const days = getDaysUntil(a.dueDate);
          const due = getDueBadge(days, a.effectiveStatus);
          const effStatus = a.effectiveStatus;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "glass-card rounded-xl px-4 py-3 flex items-center gap-3 border-l-4",
                getUrgencyClass(days, effStatus)
              ),
              "data-ocid": `assignments.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "font-medium text-sm",
                        a.status === "completed" && "line-through text-muted-foreground"
                      ),
                      children: a.title
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: a.course })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn("text-xs shrink-0", due.cls),
                    children: due.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleUpdateStatus(a.id, a.status),
                    "data-ocid": `assignments.status_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: cn(
                          "text-xs cursor-pointer transition-smooth hover:opacity-80",
                          STATUS_BADGE_CLASS[effStatus]
                        ),
                        children: STATUS_LABEL[effStatus]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    className: "h-7 w-7 shrink-0 hover:text-destructive",
                    onClick: () => handleDelete(a.id),
                    "data-ocid": `assignments.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            },
            String(a.id)
          );
        }) })
      ]
    }
  );
}
export {
  AssignmentsPage as default
};
