import { N as useGPAData, O as useAddCourse, Q as useDeleteCourse, j as jsxRuntimeExports, R as BookOpen, B as Button, c as cn, o as Skeleton, m as ue, p as Trash2, r as reactExports, I as Input, U as ChevronDown, P as Plus } from "./index-DU2bXrvN.js";
import { B as Badge } from "./badge-DXXkLmks.js";
import { D as Download } from "./download-DE1NWej3.js";
const GRADE_POINT_OPTIONS = [
  { value: 4, label: "A" },
  { value: 3.7, label: "A-" },
  { value: 3.3, label: "B+" },
  { value: 3, label: "B" },
  { value: 2.7, label: "B-" },
  { value: 2.3, label: "C+" },
  { value: 2, label: "C" },
  { value: 1.7, label: "C-" },
  { value: 1, label: "D" },
  { value: 0, label: "F" }
];
function pointsToLetter(pts) {
  if (pts >= 4) return "A";
  if (pts >= 3.7) return "A-";
  if (pts >= 3.3) return "B+";
  if (pts >= 3) return "B";
  if (pts >= 2.7) return "B-";
  if (pts >= 2.3) return "C+";
  if (pts >= 2) return "C";
  if (pts >= 1.7) return "C-";
  if (pts >= 1) return "D";
  return "F";
}
function getGPAColor(gpa) {
  if (gpa >= 3.5) return "text-emerald-400";
  if (gpa >= 2.5) return "text-yellow-400";
  return "text-red-400";
}
function getGPALabel(gpa) {
  if (gpa >= 3.7) return "Summa Cum Laude";
  if (gpa >= 3.5) return "Magna Cum Laude";
  if (gpa >= 3) return "Cum Laude";
  if (gpa >= 2) return "Good Standing";
  return "Academic Warning";
}
function CourseRow({
  course,
  onDelete,
  ocid
}) {
  const letter = pointsToLetter(course.grade);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/30 group",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "flex-1 min-w-0 text-sm truncate", children: course.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: cn(
              "text-xs shrink-0",
              course.grade >= 3.7 ? "border-emerald-500/40 text-emerald-400" : course.grade >= 3 ? "border-blue-500/40 text-blue-400" : course.grade >= 2 ? "border-yellow-500/40 text-yellow-400" : "border-red-500/40 text-red-400"
            ),
            children: [
              letter,
              " (",
              course.grade.toFixed(1),
              ")"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
          course.credits,
          " cr"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            className: "h-6 w-6 shrink-0 hover:text-destructive opacity-0 group-hover:opacity-100 transition-smooth",
            onClick: onDelete,
            "aria-label": "Delete course",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
          }
        )
      ]
    }
  );
}
function AddCourseForm({
  onAdd
}) {
  const [form, setForm] = reactExports.useState({ name: "", grade: "4.0", credits: "3" });
  const submit = () => {
    if (!form.name.trim()) return;
    onAdd(
      form.name.trim(),
      Number.parseFloat(form.grade) || 4,
      Number.parseFloat(form.credits) || 3
    );
    setForm({ name: "", grade: "4.0", credits: "3" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 pt-2 border-t border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Add Course" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Course name",
          value: form.name,
          onChange: (e) => setForm({ ...form, name: e.target.value }),
          onKeyDown: (e) => e.key === "Enter" && submit(),
          className: "col-span-1 h-8 text-xs",
          "data-ocid": "gpa.course_name_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            value: form.grade,
            onChange: (e) => setForm({ ...form, grade: e.target.value }),
            className: "w-full h-8 bg-background border border-border rounded-md px-2 pr-7 text-xs text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring",
            "data-ocid": "gpa.grade_select",
            children: GRADE_POINT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: String(opt.value), children: [
              opt.label,
              " (",
              opt.value.toFixed(1),
              ")"
            ] }, opt.label))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            placeholder: "Cr",
            min: 0.5,
            max: 12,
            step: 0.5,
            value: form.credits,
            onChange: (e) => setForm({ ...form, credits: e.target.value }),
            className: "h-8 text-xs",
            "data-ocid": "gpa.credits_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            className: "h-8 w-8 shrink-0",
            onClick: submit,
            disabled: !form.name.trim(),
            "data-ocid": "gpa.add_course_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" })
          }
        )
      ] })
    ] })
  ] });
}
function GPAPage() {
  const { data: gpaData, isLoading } = useGPAData();
  const addCourseMutation = useAddCourse();
  const deleteCourseMutation = useDeleteCourse();
  const courses = ((gpaData == null ? void 0 : gpaData.courses) ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    grade: c.grade,
    credits: c.credits
  }));
  const totalCredits = courses.reduce((s, c) => s + c.credits, 0);
  const cumGPA = totalCredits === 0 ? 0 : courses.reduce((s, c) => s + c.grade * c.credits, 0) / totalCredits;
  const exportSummary = () => {
    const lines = [
      "GPA Summary — RealNet Work Flow",
      `Date: ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`,
      "",
      `Cumulative GPA: ${cumGPA.toFixed(2)}`,
      ""
    ];
    for (const c of courses) {
      lines.push(
        `  ${c.name.padEnd(30)} ${pointsToLetter(c.grade).padEnd(4)} ${c.credits} cr`
      );
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gpa-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  };
  const handleAddCourse = (name, grade, credits) => {
    addCourseMutation.mutate({ name, grade, credits });
    ue.success("Course added");
  };
  const handleDeleteCourse = (id) => {
    deleteCourseMutation.mutate(id);
    ue.success("Course deleted");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-6", "data-ocid": "gpa.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "GPA Calculator" })
      ] }),
      courses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: exportSummary,
          "data-ocid": "gpa.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5 mr-1.5" }),
            "Export"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card col-span-2 rounded-2xl p-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-widest mb-1", children: "Cumulative GPA" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "font-display text-6xl font-bold transition-smooth",
              getGPAColor(cumGPA)
            ),
            children: cumGPA.toFixed(2)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 font-medium", children: courses.length > 0 ? getGPALabel(cumGPA) : "Add courses to begin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-wider mb-0.5", children: "Courses" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: courses.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-wider mb-0.5", children: "Credits" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: totalCredits })
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg" }, i)
    )) }) : courses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "gpa.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No courses yet — add one below" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: [
        "Courses (",
        courses.length,
        ")"
      ] }),
      courses.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        CourseRow,
        {
          course: c,
          onDelete: () => handleDeleteCourse(c.id),
          ocid: `gpa.item.${i + 1}`
        },
        String(c.id)
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AddCourseForm, { onAdd: handleAddCourse }) })
  ] });
}
export {
  GPAPage as default
};
