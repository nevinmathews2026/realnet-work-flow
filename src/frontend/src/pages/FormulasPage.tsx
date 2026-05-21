import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddFormula,
  useDeleteFormula,
  useFormulas,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  FileText,
  FlaskConical,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type ViewMode = "sheets" | "sheet-detail";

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
  "General",
];

export default function FormulasPage() {
  const { data: formulas = [], isLoading } = useFormulas();
  const addFormulaMutation = useAddFormula();
  const deleteFormulaMutation = useDeleteFormula();

  const [view, setView] = useState<ViewMode>("sheets");
  const [activeSubject, setActiveSubject] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<bigint | null>(null);
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [form, setForm] = useState({
    title: "",
    formula: "",
    subject: "General",
  });

  // Derive unique subjects from all formulas
  const subjects = Array.from(
    new Set(formulas.map((f) => f.subject).filter(Boolean)),
  );

  // Formulas for the active subject view
  const subjectFormulas = activeSubject
    ? formulas.filter((f) => f.subject === activeSubject)
    : [];

  const filtered = subjectFormulas.filter((f) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      f.title.toLowerCase().includes(q) ||
      f.formula.toLowerCase().includes(q) ||
      f.subject.toLowerCase().includes(q);
    const matchCat = subjectFilter === "All" || f.subject === subjectFilter;
    return matchSearch && matchCat;
  });

  const handleAddFormula = () => {
    if (!form.title.trim() || !form.formula.trim()) return;
    const subject = activeSubject ?? form.subject;
    addFormulaMutation.mutate({
      title: form.title.trim(),
      formula: form.formula.trim(),
      subject,
    });
    setForm({ title: "", formula: "", subject: form.subject });
    toast.success("Formula saved");
  };

  const handleDeleteFormula = (id: bigint) => {
    deleteFormulaMutation.mutate(id);
    toast.success("Formula deleted");
  };

  const handleCopy = (formula: string, id: bigint) => {
    navigator.clipboard.writeText(formula);
    setCopiedId(id);
    toast.success("Formula copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Sheets = subjects grouped view
  const sheetSubjects = SUBJECT_OPTIONS.filter((s) =>
    formulas.some((f) => f.subject === s),
  );
  // Include custom subjects not in SUBJECT_OPTIONS
  const allSheetSubjects = Array.from(new Set([...sheetSubjects, ...subjects]));

  // SHEETS VIEW
  if (view === "sheets") {
    return (
      <div
        className="p-6 max-w-4xl mx-auto space-y-6"
        data-ocid="formulas.page"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <FlaskConical className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            Formula Sheets
          </h1>
        </div>

        {/* Quick add form on sheets view */}
        <div className="glass-card rounded-xl p-4 space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Save Formula
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="Name (e.g. Pythagorean Theorem)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              data-ocid="formulas.name_input"
            />
            <Input
              placeholder="Formula (e.g. a² + b² = c²)"
              value={form.formula}
              onChange={(e) => setForm({ ...form, formula: e.target.value })}
              className="font-mono"
              data-ocid="formulas.formula_input"
            />
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full h-10 bg-background border border-border rounded-md px-3 pr-8 text-sm text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
                data-ocid="formulas.subject_select"
              >
                {SUBJECT_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
            <Button
              onClick={handleAddFormula}
              disabled={!form.title.trim() || !form.formula.trim()}
              data-ocid="formulas.add_button"
            >
              <Plus className="h-4 w-4 mr-1" />
              Save
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : allSheetSubjects.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="formulas.empty_state"
          >
            <FlaskConical className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No formula sheets yet</p>
            <p className="text-xs mt-1">Save your first formula above</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {allSheetSubjects.map((subject, i) => {
              const count = formulas.filter(
                (f) => f.subject === subject,
              ).length;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    setActiveSubject(subject);
                    setView("sheet-detail");
                    setSubjectFilter("All");
                    setSearch("");
                  }}
                  className="glass-card card-hover rounded-2xl p-5 text-left"
                  data-ocid={`formulas.sheet.${i + 1}`}
                >
                  <FileText className="h-6 w-6 text-primary mb-3" />
                  <p className="font-semibold text-sm">{subject}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {count} formula{count !== 1 ? "s" : ""}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // SHEET DETAIL VIEW
  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="formulas.sheet.page"
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setView("sheets")}
          data-ocid="formulas.back_button"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-xl font-bold gradient-text truncate">
            {activeSubject}
          </h1>
          <p className="text-xs text-muted-foreground">
            {subjectFormulas.length} formula
            {subjectFormulas.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Add formula form */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Save Formula
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder="Name (e.g. Pythagorean Theorem)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            data-ocid="formulas.name_input"
          />
          <Input
            placeholder="Formula (e.g. a² + b² = c²)"
            value={form.formula}
            onChange={(e) => setForm({ ...form, formula: e.target.value })}
            className="font-mono"
            data-ocid="formulas.formula_input"
          />
        </div>
        <Button
          onClick={handleAddFormula}
          disabled={!form.title.trim() || !form.formula.trim()}
          data-ocid="formulas.add_button"
        >
          <Plus className="h-4 w-4 mr-1" />
          Save Formula
        </Button>
      </div>

      {/* Search */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or formula..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="formulas.search_input"
          />
        </div>
      </div>

      {/* Formula grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="formulas.empty_state"
        >
          <FlaskConical className="h-12 w-12 mx-auto mb-3 opacity-20" />
          <p className="font-medium">
            {search ? "No matching formulas" : "No formulas saved yet"}
          </p>
          <p className="text-xs mt-1">Save your first formula above</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((f, i) => (
            <div
              key={String(f.id)}
              className="glass-card card-hover rounded-xl p-4 flex flex-col gap-2"
              data-ocid={`formulas.item.${i + 1}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{f.title}</p>
                  <div className="flex gap-1.5 mt-1 flex-wrap">
                    {f.subject && (
                      <Badge variant="secondary" className="text-xs">
                        {f.subject}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    type="button"
                    className={cn(
                      "p-1.5 rounded-md transition-smooth",
                      copiedId === f.id
                        ? "text-emerald-400"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    onClick={() => handleCopy(f.formula, f.id)}
                    aria-label="Copy formula"
                    data-ocid={`formulas.copy_button.${i + 1}`}
                  >
                    {copiedId === f.id ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    className="p-1.5 rounded-md text-muted-foreground hover:text-destructive transition-smooth"
                    onClick={() => handleDeleteFormula(f.id)}
                    aria-label="Delete formula"
                    data-ocid={`formulas.delete_button.${i + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="font-mono text-sm text-primary bg-primary/5 rounded-lg px-3 py-2 break-all">
                {f.formula}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
