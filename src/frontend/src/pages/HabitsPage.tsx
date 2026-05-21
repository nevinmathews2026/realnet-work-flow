import type { Habit } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddHabit,
  useDeleteHabit,
  useHabits,
  useMarkHabit,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { differenceInDays, format, subDays } from "date-fns";
import { Check, Flame, Plus, Target, Trash2, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const HABIT_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
];
const HABIT_ICONS = ["🎯", "📚", "💪", "🧘", "🏃", "✍️", "💧", "🌱"];

const LAST7 = Array.from({ length: 7 }, (_, i) =>
  format(subDays(new Date(), 6 - i), "yyyy-MM-dd"),
);

function calcStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;
  const sorted = [...completedDates].sort().reverse();
  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] as string);
    const curr = new Date(sorted[i] as string);
    if (differenceInDays(prev, curr) === 1) streak++;
    else break;
  }
  return streak;
}

function calcWeekPct(completedDates: string[]): number {
  return Math.round(
    (LAST7.filter((d) => completedDates.includes(d)).length / 7) * 100,
  );
}

function getHabitColor(index: number, name: string): string {
  // deterministic color from name hash
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return HABIT_COLORS[(h + index) % HABIT_COLORS.length] as string;
}

function getHabitIcon(index: number): string {
  return HABIT_ICONS[index % HABIT_ICONS.length] as string;
}

function HabitRow({
  habit,
  index,
  today,
  onMark,
  onDelete,
}: {
  habit: Habit;
  index: number;
  today: string;
  onMark: (id: bigint, date: string) => void;
  onDelete: (id: bigint) => void;
}) {
  const streak = calcStreak(habit.completions);
  const weekPct = calcWeekPct(habit.completions);
  const color = getHabitColor(index, habit.name);
  const icon = getHabitIcon(index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card rounded-xl p-4"
      data-ocid={`habits.item.${index + 1}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-lg">{icon}</span>
            <span className="font-medium truncate">{habit.name}</span>
            {streak > 0 && (
              <span className="flex items-center gap-0.5 text-xs font-semibold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/20">
                <Flame className="h-3 w-3" /> {streak}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-muted-foreground">
              {weekPct}% this week
            </span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden max-w-[120px]">
              <motion.div
                className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: `${weekPct}%` }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              />
            </div>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 shrink-0 hover:text-destructive transition-smooth opacity-60 hover:opacity-100"
          onClick={() => onDelete(habit.id)}
          aria-label="Delete habit"
          data-ocid={`habits.delete_button.${index + 1}`}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>

      {/* 7-day grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {LAST7.map((d) => {
          const done = habit.completions.includes(d);
          const isToday = d === today;
          const dayLabel = format(new Date(`${d}T00:00:00`), "EEE");
          const dayNum = format(new Date(`${d}T00:00:00`), "d");
          return (
            <div key={d} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "text-xs font-medium",
                  isToday ? "text-primary" : "text-muted-foreground/60",
                )}
              >
                {dayLabel}
              </span>
              <span
                className={cn(
                  "text-xs",
                  isToday
                    ? "text-primary font-bold"
                    : "text-muted-foreground/40",
                )}
              >
                {dayNum}
              </span>
              <button
                type="button"
                onClick={() => isToday && onMark(habit.id, d)}
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-smooth border",
                  done
                    ? "border-transparent text-white shadow-sm"
                    : isToday
                      ? "border-border hover:border-primary hover:bg-primary/10 cursor-pointer"
                      : "border-border/30 bg-muted/20 cursor-default opacity-50",
                )}
                style={done ? { background: color } : {}}
                aria-label={isToday ? `Mark ${habit.name}` : undefined}
                data-ocid={
                  isToday ? `habits.mark_button.${index + 1}` : undefined
                }
              >
                {done && <Check className="h-3.5 w-3.5" />}
              </button>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function SummaryStats({ habits }: { habits: Habit[] }) {
  const today = format(new Date(), "yyyy-MM-dd");
  const completedToday = habits.filter((h) =>
    h.completions.includes(today),
  ).length;
  const totalStreak = habits.reduce(
    (acc, h) => acc + calcStreak(h.completions),
    0,
  );
  const avgWeekPct =
    habits.length > 0
      ? Math.round(
          habits.reduce((acc, h) => acc + calcWeekPct(h.completions), 0) /
            habits.length,
        )
      : 0;
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        {
          icon: Target,
          label: "Today",
          value: `${completedToday}/${habits.length}`,
          sub: "habits done",
        },
        { icon: Flame, label: "Total Streak", value: totalStreak, sub: "days" },
        {
          icon: TrendingUp,
          label: "Weekly Avg",
          value: `${avgWeekPct}%`,
          sub: "completion",
        },
      ].map(({ icon: Icon, label, value, sub }) => (
        <div key={label} className="glass-card rounded-xl p-3 text-center">
          <Icon className="h-4 w-4 mx-auto mb-1 text-primary" />
          <p className="text-lg font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      ))}
    </div>
  );
}

export default function HabitsPage() {
  const { data: habits = [], isLoading } = useHabits();
  const addHabit = useAddHabit();
  const markHabit = useMarkHabit();
  const deleteHabit = useDeleteHabit();

  const [name, setName] = useState("");
  const today = format(new Date(), "yyyy-MM-dd");

  const handleAdd = () => {
    if (!name.trim()) return;
    addHabit.mutate(name.trim(), {
      onSuccess: () => {
        setName("");
        toast.success("Habit created");
      },
    });
  };

  const handleMark = (id: bigint, date: string) => {
    markHabit.mutate({ id, date });
  };

  const handleDelete = (id: bigint) => {
    deleteHabit.mutate(id, {
      onSuccess: () => toast.success("Habit deleted"),
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6" data-ocid="habits.page">
      <h1 className="font-display text-2xl font-bold gradient-text">
        Habit Tracker
      </h1>
      {habits.length > 0 && <SummaryStats habits={habits} />}

      <div className="glass-card rounded-xl p-4 space-y-3">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          Add New Habit
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="e.g. Morning meditation, Read 30 mins..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            data-ocid="habits.name_input"
          />
          <Button
            onClick={handleAdd}
            disabled={!name.trim()}
            data-ocid="habits.add_button"
          >
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : habits.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-muted-foreground"
          data-ocid="habits.empty_state"
        >
          <Target className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No habits yet</p>
          <p className="text-sm mt-1">
            Add your first habit and start building streaks!
          </p>
        </motion.div>
      ) : (
        <AnimatePresence>
          <div className="space-y-3">
            {habits.map((habit, i) => (
              <HabitRow
                key={String(habit.id)}
                habit={habit}
                index={i}
                today={today}
                onMark={handleMark}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
