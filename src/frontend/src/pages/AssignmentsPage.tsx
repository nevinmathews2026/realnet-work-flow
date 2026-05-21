import { AssignmentStatus } from "@/backend";
import type { Assignment } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddAssignment,
  useAssignments,
  useDeleteAssignment,
  useUpdateAssignment,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { ChevronDown, ClipboardList, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FilterType = "all" | AssignmentStatus | "overdue";

function getDaysUntil(dueDateStr: string): number {
  const due = new Date(dueDateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function isOverdueAssignment(a: Assignment): boolean {
  return a.status !== "completed" && getDaysUntil(a.dueDate) < 0;
}

type EffectiveStatus = AssignmentStatus | "overdue";

function getEffectiveStatus(a: Assignment): EffectiveStatus {
  if (isOverdueAssignment(a)) return "overdue";
  return a.status as AssignmentStatus;
}

function getUrgencyClass(daysUntil: number, status: EffectiveStatus): string {
  if (status === "completed") return "border-l-emerald-500";
  if (daysUntil < 0) return "border-l-red-600";
  if (daysUntil < 3) return "border-l-red-500";
  if (daysUntil < 7) return "border-l-yellow-500";
  return "border-l-emerald-500";
}

function getDueBadge(daysUntil: number, status: EffectiveStatus) {
  if (status === "completed")
    return {
      label: "Done",
      cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    };
  if (daysUntil < 0)
    return {
      label: `${Math.abs(daysUntil)}d overdue`,
      cls: "bg-red-500/15 text-red-400 border-red-500/30",
    };
  if (daysUntil === 0)
    return {
      label: "Due today",
      cls: "bg-red-500/15 text-red-400 border-red-500/30",
    };
  if (daysUntil === 1)
    return {
      label: "Tomorrow",
      cls: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    };
  if (daysUntil < 7)
    return {
      label: `${daysUntil}d left`,
      cls: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    };
  return {
    label: `${daysUntil}d left`,
    cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  };
}

const STATUS_LABEL: Record<EffectiveStatus, string> = {
  pending: "Not Started",
  inProgress: "In Progress",
  completed: "Completed",
  overdue: "Overdue",
};

const STATUS_BADGE_CLASS: Record<EffectiveStatus, string> = {
  pending: "bg-muted/60 text-muted-foreground border-border",
  inProgress: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  completed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  overdue: "bg-red-500/15 text-red-400 border-red-500/30",
};

const nextStatus = (s: AssignmentStatus): AssignmentStatus => {
  if (s === AssignmentStatus.pending) return AssignmentStatus.inProgress;
  if (s === AssignmentStatus.inProgress) return AssignmentStatus.completed;
  return AssignmentStatus.pending;
};

export default function AssignmentsPage() {
  const { data: assignments = [], isLoading } = useAssignments();
  const addAssignment = useAddAssignment();
  const updateAssignment = useUpdateAssignment();
  const deleteAssignment = useDeleteAssignment();

  const [form, setForm] = useState({
    title: "",
    course: "",
    dueDate: "",
  });
  const [filter, setFilter] = useState<FilterType>("all");
  const [showNotes, setShowNotes] = useState(false);

  const overdueCount = assignments.filter(isOverdueAssignment).length;

  const withStatus = assignments.map((a) => ({
    ...a,
    effectiveStatus: getEffectiveStatus(a),
  }));

  const sorted = [...withStatus].sort((a, b) => {
    if (a.status === "completed" && b.status !== "completed") return 1;
    if (a.status !== "completed" && b.status === "completed") return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  const filtered = sorted.filter(
    (a) => filter === "all" || a.effectiveStatus === filter,
  );
  const completed = assignments.filter((a) => a.status === "completed").length;

  const handleAdd = () => {
    if (!form.title.trim() || !form.course.trim() || !form.dueDate) return;
    addAssignment.mutate(
      {
        title: form.title.trim(),
        course: form.course.trim(),
        dueDate: form.dueDate,
      },
      {
        onSuccess: () => {
          setForm({ title: "", course: "", dueDate: "" });
          toast.success("Assignment added");
        },
      },
    );
  };

  const handleUpdateStatus = (id: bigint, currentStatus: AssignmentStatus) => {
    const next = nextStatus(currentStatus);
    updateAssignment.mutate({ id, status: next });
  };

  const handleDelete = (id: bigint) => {
    deleteAssignment.mutate(id, {
      onSuccess: () => toast.success("Assignment deleted"),
    });
  };

  const filters: Array<{ key: FilterType; label: string }> = [
    { key: "all", label: "All" },
    { key: AssignmentStatus.pending, label: "Not Started" },
    { key: AssignmentStatus.inProgress, label: "In Progress" },
    { key: AssignmentStatus.completed, label: "Completed" },
    { key: "overdue", label: "Overdue" },
  ];

  return (
    <div
      className="p-6 max-w-3xl mx-auto space-y-6"
      data-ocid="assignments.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <ClipboardList className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            Assignment Tracker
          </h1>
        </div>
        {assignments.length > 0 && (
          <div className="text-right">
            <p className="text-sm font-semibold">
              {completed}/{assignments.length}
            </p>
            <p className="text-xs text-muted-foreground">completed</p>
            {overdueCount > 0 && (
              <p className="text-xs text-red-400">{overdueCount} overdue</p>
            )}
          </div>
        )}
      </div>

      {/* Progress bar */}
      {assignments.length > 0 && (
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full gradient-bg rounded-full transition-all duration-700"
            style={{ width: `${(completed / assignments.length) * 100}%` }}
          />
        </div>
      )}

      {/* Add form */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Add Assignment
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Input
            placeholder="Assignment title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            data-ocid="assignments.title_input"
          />
          <Input
            placeholder="Course / Subject"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            data-ocid="assignments.subject_input"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className="h-10 text-sm bg-background border border-border rounded-md px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring col-span-1"
            data-ocid="assignments.due_date_input"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowNotes((s) => !s)}
          >
            {showNotes ? "Hide Notes" : "+ Notes"}
          </Button>
          <Button
            onClick={handleAdd}
            disabled={
              !form.title.trim() || !form.course.trim() || !form.dueDate
            }
            data-ocid="assignments.add_button"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {showNotes && (
          <Input
            placeholder="Notes (optional)"
            data-ocid="assignments.notes_input"
          />
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-smooth",
              filter === f.key
                ? "gradient-bg text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/70",
            )}
            data-ocid={`assignments.filter.${f.key}`}
          >
            {f.label}
            {f.key !== "all" && (
              <span className="ml-1 opacity-70">
                ({withStatus.filter((a) => a.effectiveStatus === f.key).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Assignment list */}
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 text-muted-foreground"
          data-ocid="assignments.empty_state"
        >
          <ClipboardList className="h-12 w-12 mx-auto mb-3 opacity-20" />
          <p className="font-medium">
            {filter === "all" ? "No assignments yet" : "None in this category"}
          </p>
          {filter === "all" && (
            <p className="text-xs mt-1">Add your first assignment above</p>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((a, i) => {
            const days = getDaysUntil(a.dueDate);
            const due = getDueBadge(days, a.effectiveStatus);
            const effStatus = a.effectiveStatus;
            return (
              <div
                key={String(a.id)}
                className={cn(
                  "glass-card rounded-xl px-4 py-3 flex items-center gap-3 border-l-4",
                  getUrgencyClass(days, effStatus),
                )}
                data-ocid={`assignments.item.${i + 1}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      className={cn(
                        "font-medium text-sm",
                        a.status === "completed" &&
                          "line-through text-muted-foreground",
                      )}
                    >
                      {a.title}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {a.course}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={cn("text-xs shrink-0", due.cls)}
                >
                  {due.label}
                </Badge>
                <button
                  type="button"
                  onClick={() =>
                    handleUpdateStatus(a.id, a.status as AssignmentStatus)
                  }
                  data-ocid={`assignments.status_button.${i + 1}`}
                >
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs cursor-pointer transition-smooth hover:opacity-80",
                      STATUS_BADGE_CLASS[effStatus],
                    )}
                  >
                    {STATUS_LABEL[effStatus]}
                  </Badge>
                </button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 shrink-0 hover:text-destructive"
                  onClick={() => handleDelete(a.id)}
                  data-ocid={`assignments.delete_button.${i + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
