import type { TodoPriority } from "@/backend";
import type { Todo } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddTodo,
  useDeleteTodo,
  useTodos,
  useToggleTodo,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  AlertCircle,
  ArrowDownUp,
  CheckCircle2,
  Circle,
  GripVertical,
  Plus,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type Priority = "low" | "medium" | "high";
// Map our local Priority to the backend enum
const toPriorityEnum = (p: Priority): TodoPriority => p as TodoPriority;
type Filter = "all" | "active" | "done";
type Sort = "priority" | "date" | "created";

const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; badge: string; dot: string; order: number }
> = {
  high: {
    label: "High",
    badge: "bg-red-500/20 text-red-400 border-red-500/30",
    dot: "bg-red-400",
    order: 0,
  },
  medium: {
    label: "Medium",
    badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    dot: "bg-amber-400",
    order: 1,
  },
  low: {
    label: "Low",
    badge: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    dot: "bg-emerald-400",
    order: 2,
  },
};

function StatsBar({ todos }: { todos: Todo[] }) {
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">
          {done}/{total} completed
        </span>
        <span className="text-sm font-bold gradient-text">{pct}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full gradient-bg"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
        {(["high", "medium", "low"] as Priority[]).map((p) => {
          const count = todos.filter(
            (t) => t.priority === p && !t.completed,
          ).length;
          return (
            <div key={p} className="flex items-center gap-1">
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  PRIORITY_CONFIG[p].dot,
                )}
              />
              {count} {PRIORITY_CONFIG[p].label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TodosPage() {
  const { data: todos = [], isLoading } = useTodos();
  const addTodo = useAddTodo();
  const toggleTodo = useToggleTodo();
  const deleteTodo = useDeleteTodo();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("priority");

  const handleAdd = () => {
    if (!title.trim()) return;
    addTodo.mutate(
      {
        title: title.trim(),
        priority: toPriorityEnum(priority),
        dueDate: dueDate || null,
      },
      {
        onSuccess: () => {
          setTitle("");
          setDueDate("");
          toast.success("Task added");
        },
      },
    );
  };

  const handleToggle = (id: bigint) => {
    toggleTodo.mutate(id);
  };

  const handleDelete = (id: bigint) => {
    deleteTodo.mutate(id, {
      onSuccess: () => toast.success("Task deleted"),
    });
  };

  const isOverdue = (todo: Todo) => {
    if (todo.completed || !todo.dueDate || todo.dueDate.length === 0)
      return false;
    const dueDateVal = Array.isArray(todo.dueDate)
      ? todo.dueDate[0]
      : todo.dueDate;
    if (!dueDateVal) return false;
    return dueDateVal < format(new Date(), "yyyy-MM-dd");
  };

  const getDueDate = (todo: Todo): string | null => {
    if (!todo.dueDate || todo.dueDate.length === 0) return null;
    return Array.isArray(todo.dueDate)
      ? (todo.dueDate[0] ?? null)
      : todo.dueDate;
  };

  const filtered = todos
    .filter((t) =>
      filter === "all"
        ? true
        : filter === "active"
          ? !t.completed
          : t.completed,
    )
    .sort((a, b) => {
      if (sort === "priority")
        return (
          PRIORITY_CONFIG[a.priority as unknown as Priority].order -
          PRIORITY_CONFIG[b.priority as unknown as Priority].order
        );
      if (sort === "date") {
        const da = getDueDate(a) ?? "9999";
        const db = getDueDate(b) ?? "9999";
        return da.localeCompare(db);
      }
      return Number(b.createdAt - a.createdAt);
    });

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-5" data-ocid="todos.page">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold gradient-text">
          To-Do List
        </h1>
        <div className="flex items-center gap-1.5 text-xs">
          <ArrowDownUp className="h-3.5 w-3.5 text-muted-foreground" />
          {(["priority", "date", "created"] as Sort[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSort(s)}
              className={cn(
                "px-2 py-1 rounded-md transition-smooth capitalize",
                sort === s
                  ? "bg-primary/20 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid={`todos.sort.${s}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <StatsBar todos={todos} />

      {/* Add form */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <div className="flex gap-2">
          <Input
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            className="flex-1"
            data-ocid="todos.input"
          />
          <Button
            onClick={handleAdd}
            disabled={!title.trim()}
            data-ocid="todos.add_button"
          >
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <span className="text-xs text-muted-foreground">Priority:</span>
          {(["high", "medium", "low"] as Priority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-smooth",
                priority === p
                  ? PRIORITY_CONFIG[p].badge
                  : "border-border/50 text-muted-foreground hover:border-border",
              )}
              data-ocid={`todos.priority.${p}`}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  PRIORITY_CONFIG[p].dot,
                )}
              />
              {PRIORITY_CONFIG[p].label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Due:</span>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="text-xs bg-background border border-border rounded-md px-2 py-1 text-foreground focus:outline-none focus:border-primary"
              data-ocid="todos.due_date"
            />
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 glass-card rounded-full p-1 w-fit">
        {(["all", "active", "done"] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-smooth capitalize",
              filter === f
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
            data-ocid={`todos.filter.${f}`}
          >
            {f === "all"
              ? `All (${todos.length})`
              : f === "active"
                ? `Active (${todos.filter((t) => !t.completed).length})`
                : `Done (${todos.filter((t) => t.completed).length})`}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
            <Skeleton key={i} className="h-14 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-muted-foreground"
          data-ocid="todos.empty_state"
        >
          <CheckCircle2 className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">
            {filter === "done" ? "No completed tasks" : "All clear!"}
          </p>
          <p className="text-sm mt-1">
            {filter === "active" ? "Create a task to get started" : ""}
          </p>
        </motion.div>
      ) : (
        <AnimatePresence>
          <div className="space-y-2">
            {filtered.map((todo, i) => {
              const dueDateVal = getDueDate(todo);
              const overdue = isOverdue(todo);
              return (
                <motion.div
                  key={String(todo.id)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                  className={cn(
                    "glass-card rounded-xl px-4 py-3 flex items-center gap-3 group",
                    overdue && "border border-red-500/30",
                  )}
                  data-ocid={`todos.item.${i + 1}`}
                >
                  <GripVertical className="h-4 w-4 text-muted-foreground/40 shrink-0" />
                  <button
                    type="button"
                    onClick={() => handleToggle(todo.id)}
                    className={cn(
                      "shrink-0 transition-smooth",
                      todo.completed
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary",
                    )}
                    data-ocid={`todos.checkbox.${i + 1}`}
                  >
                    {todo.completed ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        "text-sm font-medium",
                        todo.completed && "line-through text-muted-foreground",
                      )}
                    >
                      {todo.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      {dueDateVal && (
                        <div className="flex items-center gap-1">
                          {overdue && (
                            <AlertCircle className="h-3 w-3 text-red-400" />
                          )}
                          <p
                            className={cn(
                              "text-xs",
                              overdue
                                ? "text-red-400"
                                : "text-muted-foreground",
                            )}
                          >
                            {overdue ? "Overdue" : "Due"}: {dueDateVal}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <Badge
                    className={cn(
                      "text-xs shrink-0",
                      PRIORITY_CONFIG[todo.priority as unknown as Priority]
                        .badge,
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full mr-1",
                        PRIORITY_CONFIG[todo.priority as unknown as Priority]
                          .dot,
                      )}
                    />
                    {PRIORITY_CONFIG[todo.priority as Priority].label}
                  </Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 hover:text-destructive transition-smooth"
                    onClick={() => handleDelete(todo.id)}
                    data-ocid={`todos.delete_button.${i + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
