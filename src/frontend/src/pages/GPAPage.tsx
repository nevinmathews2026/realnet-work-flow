import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddCourse, useDeleteCourse, useGPAData } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { BookOpen, ChevronDown, Download, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Grade point → letter display
const GRADE_POINT_OPTIONS: { value: number; label: string }[] = [
  { value: 4.0, label: "A" },
  { value: 3.7, label: "A-" },
  { value: 3.3, label: "B+" },
  { value: 3.0, label: "B" },
  { value: 2.7, label: "B-" },
  { value: 2.3, label: "C+" },
  { value: 2.0, label: "C" },
  { value: 1.7, label: "C-" },
  { value: 1.0, label: "D" },
  { value: 0.0, label: "F" },
];

function pointsToLetter(pts: number): string {
  if (pts >= 4.0) return "A";
  if (pts >= 3.7) return "A-";
  if (pts >= 3.3) return "B+";
  if (pts >= 3.0) return "B";
  if (pts >= 2.7) return "B-";
  if (pts >= 2.3) return "C+";
  if (pts >= 2.0) return "C";
  if (pts >= 1.7) return "C-";
  if (pts >= 1.0) return "D";
  return "F";
}

function getGPAColor(gpa: number) {
  if (gpa >= 3.5) return "text-emerald-400";
  if (gpa >= 2.5) return "text-yellow-400";
  return "text-red-400";
}

function getGPALabel(gpa: number) {
  if (gpa >= 3.7) return "Summa Cum Laude";
  if (gpa >= 3.5) return "Magna Cum Laude";
  if (gpa >= 3.0) return "Cum Laude";
  if (gpa >= 2.0) return "Good Standing";
  return "Academic Warning";
}

interface CourseItem {
  id: bigint;
  name: string;
  grade: number;
  credits: number;
}

function CourseRow({
  course,
  onDelete,
  ocid,
}: {
  course: CourseItem;
  onDelete: () => void;
  ocid: string;
}) {
  const letter = pointsToLetter(course.grade);
  return (
    <div
      className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/30 group"
      data-ocid={ocid}
    >
      <p className="flex-1 min-w-0 text-sm truncate">{course.name}</p>
      <Badge
        variant="outline"
        className={cn(
          "text-xs shrink-0",
          course.grade >= 3.7
            ? "border-emerald-500/40 text-emerald-400"
            : course.grade >= 3.0
              ? "border-blue-500/40 text-blue-400"
              : course.grade >= 2.0
                ? "border-yellow-500/40 text-yellow-400"
                : "border-red-500/40 text-red-400",
        )}
      >
        {letter} ({course.grade.toFixed(1)})
      </Badge>
      <span className="text-xs text-muted-foreground shrink-0">
        {course.credits} cr
      </span>
      <Button
        size="icon"
        variant="ghost"
        className="h-6 w-6 shrink-0 hover:text-destructive opacity-0 group-hover:opacity-100 transition-smooth"
        onClick={onDelete}
        aria-label="Delete course"
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );
}

function AddCourseForm({
  onAdd,
}: { onAdd: (name: string, grade: number, credits: number) => void }) {
  const [form, setForm] = useState({ name: "", grade: "4.0", credits: "3" });
  const submit = () => {
    if (!form.name.trim()) return;
    onAdd(
      form.name.trim(),
      Number.parseFloat(form.grade) || 4.0,
      Number.parseFloat(form.credits) || 3,
    );
    setForm({ name: "", grade: "4.0", credits: "3" });
  };
  return (
    <div className="space-y-2 pt-2 border-t border-border/40">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        Add Course
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Input
          placeholder="Course name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          className="col-span-1 h-8 text-xs"
          data-ocid="gpa.course_name_input"
        />
        <div className="relative">
          <select
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            className="w-full h-8 bg-background border border-border rounded-md px-2 pr-7 text-xs text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="gpa.grade_select"
          >
            {GRADE_POINT_OPTIONS.map((opt) => (
              <option key={opt.label} value={String(opt.value)}>
                {opt.label} ({opt.value.toFixed(1)})
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
        </div>
        <div className="flex gap-1">
          <Input
            type="number"
            placeholder="Cr"
            min={0.5}
            max={12}
            step={0.5}
            value={form.credits}
            onChange={(e) => setForm({ ...form, credits: e.target.value })}
            className="h-8 text-xs"
            data-ocid="gpa.credits_input"
          />
          <Button
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={submit}
            disabled={!form.name.trim()}
            data-ocid="gpa.add_course_button"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function GPAPage() {
  const { data: gpaData, isLoading } = useGPAData();
  const addCourseMutation = useAddCourse();
  const deleteCourseMutation = useDeleteCourse();

  const courses: CourseItem[] = (gpaData?.courses ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    grade: c.grade,
    credits: c.credits,
  }));

  const totalCredits = courses.reduce((s, c) => s + c.credits, 0);
  const cumGPA =
    totalCredits === 0
      ? 0
      : courses.reduce((s, c) => s + c.grade * c.credits, 0) / totalCredits;

  const exportSummary = () => {
    const lines = [
      "GPA Summary — RealNet Work Flow",
      `Date: ${new Date().toLocaleDateString()}`,
      "",
      `Cumulative GPA: ${cumGPA.toFixed(2)}`,
      "",
    ];
    for (const c of courses) {
      lines.push(
        `  ${c.name.padEnd(30)} ${pointsToLetter(c.grade).padEnd(4)} ${c.credits} cr`,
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

  const handleAddCourse = (name: string, grade: number, credits: number) => {
    addCourseMutation.mutate({ name, grade, credits });
    toast.success("Course added");
  };

  const handleDeleteCourse = (id: bigint) => {
    deleteCourseMutation.mutate(id);
    toast.success("Course deleted");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6" data-ocid="gpa.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            GPA Calculator
          </h1>
        </div>
        {courses.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={exportSummary}
            data-ocid="gpa.export_button"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export
          </Button>
        )}
      </div>

      {/* GPA Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card col-span-2 rounded-2xl p-6 text-center">
          <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1">
            Cumulative GPA
          </p>
          <p
            className={cn(
              "font-display text-6xl font-bold transition-smooth",
              getGPAColor(cumGPA),
            )}
          >
            {cumGPA.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-2 font-medium">
            {courses.length > 0 ? getGPALabel(cumGPA) : "Add courses to begin"}
          </p>
        </div>
        <div className="space-y-3">
          <div className="glass-card rounded-xl p-4 text-center">
            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-0.5">
              Courses
            </p>
            <p className="font-display text-2xl font-bold text-foreground">
              {courses.length}
            </p>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-0.5">
              Credits
            </p>
            <p className="font-display text-2xl font-bold text-foreground">
              {totalCredits}
            </p>
          </div>
        </div>
      </div>

      {/* Course list */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-10 rounded-lg" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div
          className="text-center py-12 text-muted-foreground"
          data-ocid="gpa.empty_state"
        >
          <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No courses yet — add one below</p>
        </div>
      ) : (
        <div className="glass-card rounded-xl p-4 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Courses ({courses.length})
          </p>
          {courses.map((c, i) => (
            <CourseRow
              key={String(c.id)}
              course={c}
              onDelete={() => handleDeleteCourse(c.id)}
              ocid={`gpa.item.${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Add course form */}
      <div className="glass-card rounded-xl p-4">
        <AddCourseForm onAdd={handleAddCourse} />
      </div>
    </div>
  );
}
