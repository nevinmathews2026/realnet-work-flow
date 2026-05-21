import { g as createLucideIcon, H as useHabits, J as useAddHabit, K as useMarkHabit, M as useDeleteHabit, r as reactExports, j as jsxRuntimeExports, I as Input, B as Button, P as Plus, o as Skeleton, m as ue, p as Trash2, c as cn } from "./index-DU2bXrvN.js";
import { t as toDate, c as constructFrom, d as differenceInCalendarDays, f as format, A as AnimatePresence } from "./format-BGKgS9jt.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
import { C as Check } from "./check-CULmAUyO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function addDays(date, amount) {
  const _date = toDate(date);
  if (isNaN(amount)) return constructFrom(date, NaN);
  if (!amount) {
    return _date;
  }
  _date.setDate(_date.getDate() + amount);
  return _date;
}
function differenceInDays(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  const sign = compareLocalAsc(_dateLeft, _dateRight);
  const difference = Math.abs(differenceInCalendarDays(_dateLeft, _dateRight));
  _dateLeft.setDate(_dateLeft.getDate() - sign * difference);
  const isLastDayNotFull = Number(
    compareLocalAsc(_dateLeft, _dateRight) === -sign
  );
  const result = sign * (difference - isLastDayNotFull);
  return result === 0 ? 0 : result;
}
function compareLocalAsc(dateLeft, dateRight) {
  const diff = dateLeft.getFullYear() - dateRight.getFullYear() || dateLeft.getMonth() - dateRight.getMonth() || dateLeft.getDate() - dateRight.getDate() || dateLeft.getHours() - dateRight.getHours() || dateLeft.getMinutes() - dateRight.getMinutes() || dateLeft.getSeconds() - dateRight.getSeconds() || dateLeft.getMilliseconds() - dateRight.getMilliseconds();
  if (diff < 0) {
    return -1;
  } else if (diff > 0) {
    return 1;
  } else {
    return diff;
  }
}
function subDays(date, amount) {
  return addDays(date, -amount);
}
const HABIT_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4"
];
const HABIT_ICONS = ["🎯", "📚", "💪", "🧘", "🏃", "✍️", "💧", "🌱"];
const LAST7 = Array.from(
  { length: 7 },
  (_, i) => format(subDays(/* @__PURE__ */ new Date(), 6 - i), "yyyy-MM-dd")
);
function calcStreak(completedDates) {
  if (completedDates.length === 0) return 0;
  const sorted = [...completedDates].sort().reverse();
  const today = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(/* @__PURE__ */ new Date(), 1), "yyyy-MM-dd");
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    if (differenceInDays(prev, curr) === 1) streak++;
    else break;
  }
  return streak;
}
function calcWeekPct(completedDates) {
  return Math.round(
    LAST7.filter((d) => completedDates.includes(d)).length / 7 * 100
  );
}
function getHabitColor(index, name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  return HABIT_COLORS[(h + index) % HABIT_COLORS.length];
}
function getHabitIcon(index) {
  return HABIT_ICONS[index % HABIT_ICONS.length];
}
function HabitRow({
  habit,
  index,
  today,
  onMark,
  onDelete
}) {
  const streak = calcStreak(habit.completions);
  const weekPct = calcWeekPct(habit.completions);
  const color = getHabitColor(index, habit.name);
  const icon = getHabitIcon(index);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, x: -20 },
      transition: { delay: index * 0.05 },
      className: "glass-card rounded-xl p-4",
      "data-ocid": `habits.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate", children: habit.name }),
              streak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-xs font-semibold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-3 w-3" }),
                " ",
                streak
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                weekPct,
                "% this week"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden max-w-[120px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "h-full rounded-full",
                  style: { background: color },
                  initial: { width: 0 },
                  animate: { width: `${weekPct}%` },
                  transition: { duration: 0.6, delay: index * 0.05 }
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "h-6 w-6 shrink-0 hover:text-destructive transition-smooth opacity-60 hover:opacity-100",
              onClick: () => onDelete(habit.id),
              "aria-label": "Delete habit",
              "data-ocid": `habits.delete_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1.5", children: LAST7.map((d) => {
          const done = habit.completions.includes(d);
          const isToday = d === today;
          const dayLabel = format(/* @__PURE__ */ new Date(`${d}T00:00:00`), "EEE");
          const dayNum = format(/* @__PURE__ */ new Date(`${d}T00:00:00`), "d");
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-xs font-medium",
                  isToday ? "text-primary" : "text-muted-foreground/60"
                ),
                children: dayLabel
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-xs",
                  isToday ? "text-primary font-bold" : "text-muted-foreground/40"
                ),
                children: dayNum
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => isToday && onMark(habit.id, d),
                className: cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-smooth border",
                  done ? "border-transparent text-white shadow-sm" : isToday ? "border-border hover:border-primary hover:bg-primary/10 cursor-pointer" : "border-border/30 bg-muted/20 cursor-default opacity-50"
                ),
                style: done ? { background: color } : {},
                "aria-label": isToday ? `Mark ${habit.name}` : void 0,
                "data-ocid": isToday ? `habits.mark_button.${index + 1}` : void 0,
                children: done && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5" })
              }
            )
          ] }, d);
        }) })
      ]
    }
  );
}
function SummaryStats({ habits }) {
  const today = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  const completedToday = habits.filter(
    (h) => h.completions.includes(today)
  ).length;
  const totalStreak = habits.reduce(
    (acc, h) => acc + calcStreak(h.completions),
    0
  );
  const avgWeekPct = habits.length > 0 ? Math.round(
    habits.reduce((acc, h) => acc + calcWeekPct(h.completions), 0) / habits.length
  ) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
    {
      icon: Target,
      label: "Today",
      value: `${completedToday}/${habits.length}`,
      sub: "habits done"
    },
    { icon: Flame, label: "Total Streak", value: totalStreak, sub: "days" },
    {
      icon: TrendingUp,
      label: "Weekly Avg",
      value: `${avgWeekPct}%`,
      sub: "completion"
    }
  ].map(({ icon: Icon, label, value, sub }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-3 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 mx-auto mb-1 text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: sub })
  ] }, label)) });
}
function HabitsPage() {
  const { data: habits = [], isLoading } = useHabits();
  const addHabit = useAddHabit();
  const markHabit = useMarkHabit();
  const deleteHabit = useDeleteHabit();
  const [name, setName] = reactExports.useState("");
  const today = format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
  const handleAdd = () => {
    if (!name.trim()) return;
    addHabit.mutate(name.trim(), {
      onSuccess: () => {
        setName("");
        ue.success("Habit created");
      }
    });
  };
  const handleMark = (id, date) => {
    markHabit.mutate({ id, date });
  };
  const handleDelete = (id) => {
    deleteHabit.mutate(id, {
      onSuccess: () => ue.success("Habit deleted")
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-6", "data-ocid": "habits.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text", children: "Habit Tracker" }),
    habits.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryStats, { habits }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider", children: "Add New Habit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "e.g. Morning meditation, Read 30 mins...",
            value: name,
            onChange: (e) => setName(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleAdd(),
            "data-ocid": "habits.name_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: handleAdd,
            disabled: !name.trim(),
            "data-ocid": "habits.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1" }),
              " Add"
            ]
          }
        )
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({ length: 3 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: decorative skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }, i)
    )) }) : habits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "habits.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "h-12 w-12 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No habits yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Add your first habit and start building streaks!" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: habits.map((habit, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      HabitRow,
      {
        habit,
        index: i,
        today,
        onMark: handleMark,
        onDelete: handleDelete
      },
      String(habit.id)
    )) }) })
  ] });
}
export {
  HabitsPage as default
};
