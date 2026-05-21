import { g as createLucideIcon, z as useEvents, D as useAddEvent, E as useDeleteEvent, r as reactExports, j as jsxRuntimeExports, B as Button, G as ChevronRight, c as cn, I as Input, P as Plus, o as Skeleton, m as ue, C as Clock, p as Trash2 } from "./index-DU2bXrvN.js";
import { T as Textarea } from "./textarea-CnX3RHuY.js";
import { c as constructFrom, s as startOfDay, t as toDate, f as format, A as AnimatePresence } from "./format-BGKgS9jt.js";
import { C as ChevronLeft } from "./chevron-left-DyuPP94h.js";
import { m as motion } from "./proxy-BbnC7g0x.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode);
function constructNow(date) {
  return constructFrom(date, Date.now());
}
function isSameDay(dateLeft, dateRight) {
  const dateLeftStartOfDay = startOfDay(dateLeft);
  const dateRightStartOfDay = startOfDay(dateRight);
  return +dateLeftStartOfDay === +dateRightStartOfDay;
}
function endOfMonth(date) {
  const _date = toDate(date);
  const month = _date.getMonth();
  _date.setFullYear(_date.getFullYear(), month + 1, 0);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
function eachDayOfInterval(interval, options) {
  const startDate = toDate(interval.start);
  const endDate = toDate(interval.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  const currentDate = reversed ? endDate : startDate;
  currentDate.setHours(0, 0, 0, 0);
  let step = 1;
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate.setDate(currentDate.getDate() + step);
    currentDate.setHours(0, 0, 0, 0);
  }
  return reversed ? dates.reverse() : dates;
}
function startOfMonth(date) {
  const _date = toDate(date);
  _date.setDate(1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
function getDay(date) {
  const _date = toDate(date);
  const day = _date.getDay();
  return day;
}
function isSameMonth(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  return _dateLeft.getFullYear() === _dateRight.getFullYear() && _dateLeft.getMonth() === _dateRight.getMonth();
}
function isToday(date) {
  return isSameDay(date, constructNow(date));
}
const EVENT_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899"
];
function hashColor(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
  return EVENT_COLORS[h % EVENT_COLORS.length];
}
function EventItem({
  event,
  index,
  onDelete
}) {
  const color = hashColor(String(event.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 8 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -8 },
      transition: { delay: index * 0.05 },
      className: "group flex items-start gap-3 p-3 rounded-lg hover:bg-muted/40 transition-smooth",
      "data-ocid": `calendar.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-2.5 h-2.5 rounded-full mt-1 shrink-0",
            style: { background: color }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: event.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: event.time })
          ] }),
          event.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2", children: event.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            className: "h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100 hover:text-destructive transition-smooth",
            onClick: () => onDelete(event.id),
            "data-ocid": `calendar.delete_button.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" })
          }
        )
      ]
    }
  );
}
function CalendarPage() {
  const { data: events = [], isLoading } = useEvents();
  const addEvent = useAddEvent();
  const deleteEvent = useDeleteEvent();
  const [month, setMonth] = reactExports.useState(/* @__PURE__ */ new Date());
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Date());
  const [selectedColor, setSelectedColor] = reactExports.useState(EVENT_COLORS[0]);
  const [form, setForm] = reactExports.useState({
    title: "",
    time: "09:00",
    description: ""
  });
  const days = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month)
  });
  const startPad = getDay(startOfMonth(month));
  const handleAdd = () => {
    if (!form.title.trim()) return;
    addEvent.mutate(
      {
        title: form.title.trim(),
        date: format(selected, "yyyy-MM-dd"),
        time: form.time,
        description: form.description
      },
      {
        onSuccess: () => {
          setForm({ title: "", time: "09:00", description: "" });
          ue.success("Event added");
        }
      }
    );
  };
  const handleDelete = (id) => {
    deleteEvent.mutate(id, {
      onSuccess: () => ue.success("Event deleted")
    });
  };
  const selectedDateStr = format(selected, "yyyy-MM-dd");
  const dayEvents = events.filter((e) => e.date === selectedDateStr).sort((a, b) => a.time.localeCompare(b.time));
  const upcomingEvents = [...events].filter((e) => e.date >= format(/* @__PURE__ */ new Date(), "yyyy-MM-dd")).sort(
    (a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : a.time.localeCompare(b.time)
  ).slice(0, 10);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-6xl mx-auto", "data-ocid": "calendar.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold gradient-text mb-6", children: "Calendar Planner" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[1fr_340px] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "h-8 w-8",
              onClick: () => setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1)),
              "aria-label": "Previous month",
              "data-ocid": "calendar.prev_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: format(month, "MMMM yyyy") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "h-8 w-8",
              onClick: () => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1)),
              "aria-label": "Next month",
              "data-ocid": "calendar.next_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 mb-2", children: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center text-xs font-semibold text-muted-foreground py-2",
            children: d
          },
          d
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-1", children: [
          Array.from({ length: startPad }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: calendar padding cells are positional
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, i)
          )),
          days.map((day) => {
            const dayEvs = events.filter(
              (e) => e.date === format(day, "yyyy-MM-dd")
            );
            const isSelectedDay = isSameDay(day, selected);
            const isTodayDay = isToday(day);
            const inCurrentMonth = isSameMonth(day, month);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelected(day),
                className: cn(
                  "relative flex flex-col items-center gap-0.5 py-2 px-1 rounded-xl text-sm transition-smooth min-h-[52px]",
                  isSelectedDay && "bg-primary text-primary-foreground shadow-sm",
                  !isSelectedDay && isTodayDay && "border border-primary/50 text-primary",
                  !isSelectedDay && !isTodayDay && inCurrentMonth && "hover:bg-muted/60 text-foreground",
                  !inCurrentMonth && "opacity-30"
                ),
                "data-ocid": `calendar.day.${format(day, "d")}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: format(day, "d") }),
                  dayEvs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 flex-wrap justify-center", children: dayEvs.slice(0, 3).map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-1.5 h-1.5 rounded-full",
                      style: {
                        background: isSelectedDay ? "rgba(255,255,255,0.7)" : hashColor(String(ev.id))
                      }
                    },
                    String(ev.id)
                  )) })
                ]
              },
              day.toISOString()
            );
          })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-sm flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-4 w-4 text-primary" }),
            format(selected, "EEEE, MMMM d")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Event title...",
              value: form.title,
              onChange: (e) => setForm({ ...form, title: e.target.value }),
              onKeyDown: (e) => e.key === "Enter" && handleAdd(),
              "data-ocid": "calendar.title_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "time",
              value: form.time,
              onChange: (e) => setForm({ ...form, time: e.target.value }),
              className: "w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary transition-smooth",
              "data-ocid": "calendar.time_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              placeholder: "Description (optional)",
              value: form.description,
              onChange: (e) => setForm({ ...form, description: e.target.value }),
              rows: 2,
              className: "resize-none",
              "data-ocid": "calendar.desc_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Color:" }),
            EVENT_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedColor(c),
                className: cn(
                  "w-4 h-4 rounded-full border-2 transition-smooth",
                  selectedColor === c ? "border-foreground scale-125" : "border-transparent hover:scale-110"
                ),
                style: { background: c },
                "aria-label": `Color ${c}`
              },
              c
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleAdd,
              disabled: !form.title.trim(),
              className: "w-full",
              "data-ocid": "calendar.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                " Add Event"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-sm mb-3", children: [
            "Events on ",
            format(selected, "MMM d")
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }) : dayEvents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-muted-foreground text-center py-4",
              "data-ocid": "calendar.empty_state",
              children: "No events scheduled"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: dayEvents.map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            EventItem,
            {
              event: ev,
              index: i,
              onDelete: handleDelete
            },
            String(ev.id)
          )) }) })
        ] }),
        upcomingEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm mb-3", children: "Upcoming" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 max-h-48 overflow-y-auto scrollbar-thin", children: upcomingEvents.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 py-1.5 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-2 h-2 rounded-full shrink-0",
                    style: { background: hashColor(String(ev.id)) }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground shrink-0", children: ev.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate", children: ev.title })
              ]
            },
            String(ev.id)
          )) })
        ] })
      ] })
    ] })
  ] });
}
export {
  CalendarPage as default
};
