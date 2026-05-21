import { $ as useFormulas, a0 as useAddFormula, a1 as useDeleteFormula, r as reactExports, j as jsxRuntimeExports, a2 as FlaskConical, I as Input, U as ChevronDown, B as Button, P as Plus, o as Skeleton, F as FileText, n as Search, c as cn, p as Trash2, m as ue } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { A as ArrowLeft } from "./arrow-left-BbTwtJDC.js";
import { C as Check } from "./check-CULmAUyO.js";
import { C as Copy } from "./copy-WJODksxX.js";
const SUBJECT_OPTIONS = [
  "Algebra",
  "Calculus",
  "Geometry",
  "Trigonometry",
  "Statistics",
  "Physics",
  "Chemistry",
  "Biology",
  "CS",
  "General"
];
function FormulasPage() {
  const { data: formulas = [], isLoading } = useFormulas();
  const addFormulaMutation = useAddFormula();
  const deleteFormulaMutation = useDeleteFormula();
  const [view, setView] = reactExports.useState("sheets");
  const [activeSubject, setActiveSubject] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [copiedId, setCopiedId] = reactExports.useState(null);
  const [subjectFilter, setSubjectFilter] = reactExports.useState("All");
  const [form, setForm] = reactExports.useState({
    title: "",
    formula: "",
    subject: "General"
  });
  const subjects = Array.from(
    new Set(formulas.map((f) => f.subject).filter(Boolean))
  );
  const subjectFormulas = activeSubject ? formulas.filter((f) => f.subject === activeSubject) : [];
  const filtered = subjectFormulas.filter((f) => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.title.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q);
    const matchCat = subjectFilter === "All" || f.subject === subjectFilter;
    return matchSearch && matchCat;
  });
  const handleAddFormula = () => {
    if (!form.title.trim() || !form.formula.trim()) return;
    const subject = activeSubject ?? form.subject;
    addFormulaMutation.mutate({
      title: form.title.trim(),
      formula: form.formula.trim(),
      subject
    });
    setForm({ title: "", formula: "", subject: form.subject });
    ue.success("Formula saved");
  };
  const handleDeleteFormula = (id) => {
    deleteFormulaMutation.mutate(id);
    ue.success("Formula deleted");
  };
  const handleCopy = (formula, id) => {
    navigator.clipboard.writeText(formula);
    setCopiedId(id);
    ue.success("Formula copied!");
    setTimeout(() => setCopiedId(null), 2e3);
  };
  const sheetSubjects = SUBJECT_OPTIONS.filter(
    (s) => formulas.some((f) => f.subject === s)
  );
  const allSheetSubjects = Array.from(/* @__PURE__ */ new Set([...sheetSubjects, ...subjects]));
  if (view === "sheets") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-6 max-w-4xl mx-auto space-y-6",
        "data-ocid": "formulas.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Formula Sheets" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: "Save Formula" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Name (e.g. Pythagorean Theorem)",
                  value: form.title,
                  onChange: (e) => setForm({ ...form, title: e.target.value }),
                  "data-ocid": "formulas.name_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Formula (e.g. a² + b² = c²)",
                  value: form.formula,
                  onChange: (e) => setForm({ ...form, formula: e.target.value }),
                  className: "font-mono",
                  "data-ocid": "formulas.formula_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    value: form.subject,
                    onChange: (e) => setForm({ ...form, subject: e.target.value }),
                    className: "w-full h-10 bg-background border border-border rounded-md px-3 pr-8 text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring",
                    "data-ocid": "formulas.subject_select",
                    children: SUBJECT_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleAddFormula,
                  disabled: !form.title.trim() || !form.formula.trim(),
                  "data-ocid": "formulas.add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                    "Save"
                  ]
                }
              )
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)
          )) }) : allSheetSubjects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "formulas.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No formula sheets yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Save your first formula above" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: allSheetSubjects.map((subject, i) => {
            const count = formulas.filter(
              (f) => f.subject === subject
            ).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setActiveSubject(subject);
                  setView("sheet-detail");
                  setSubjectFilter("All");
                  setSearch("");
                },
                className: "glass-card card-hover rounded-2xl p-5 text-left",
                "data-ocid": `formulas.sheet.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-6 w-6 text-primary mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: subject }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    count,
                    " formula",
                    count !== 1 ? "s" : ""
                  ] })
                ]
              },
              subject
            );
          }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "formulas.sheet.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => setView("sheets"),
              "data-ocid": "formulas.back_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold gradient-text truncate", children: activeSubject }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              subjectFormulas.length,
              " formula",
              subjectFormulas.length !== 1 ? "s" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: "Save Formula" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Name (e.g. Pythagorean Theorem)",
                value: form.title,
                onChange: (e) => setForm({ ...form, title: e.target.value }),
                "data-ocid": "formulas.name_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Formula (e.g. a² + b² = c²)",
                value: form.formula,
                onChange: (e) => setForm({ ...form, formula: e.target.value }),
                className: "font-mono",
                "data-ocid": "formulas.formula_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleAddFormula,
              disabled: !form.title.trim() || !form.formula.trim(),
              "data-ocid": "formulas.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
                "Save Formula"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by name or formula...",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9",
              "data-ocid": "formulas.search_input"
            }
          )
        ] }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: Array.from({ length: 4 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)
        )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-16 text-muted-foreground",
            "data-ocid": "formulas.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-12 w-12 mx-auto mb-3 opacity-20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: search ? "No matching formulas" : "No formulas saved yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Save your first formula above" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: filtered.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card card-hover rounded-xl p-4 flex flex-col gap-2",
            "data-ocid": `formulas.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm truncate", children: f.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 mt-1 flex-wrap", children: f.subject && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: f.subject }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: cn(
                        "p-1.5 rounded-md transition-smooth",
                        copiedId === f.id ? "text-emerald-400" : "text-muted-foreground hover:text-foreground"
                      ),
                      onClick: () => handleCopy(f.formula, f.id),
                      "aria-label": "Copy formula",
                      "data-ocid": `formulas.copy_button.${i + 1}`,
                      children: copiedId === f.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-destructive transition-smooth",
                      onClick: () => handleDeleteFormula(f.id),
                      "aria-label": "Delete formula",
                      "data-ocid": `formulas.delete_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm text-primary bg-primary/5 rounded-lg px-3 py-2 break-all", children: f.formula })
            ]
          },
          String(f.id)
        )) })
      ]
    }
  );
}
export {
  FormulasPage as default
};
