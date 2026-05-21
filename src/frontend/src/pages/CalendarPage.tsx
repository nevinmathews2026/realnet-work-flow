import type { CalendarEvent } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAddEvent, useDeleteEvent, useEvents } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
} from "date-fns";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const EVENT_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
];

function hashColor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return EVENT_COLORS[h % EVENT_COLORS.length];
}

function EventItem({
  event,
  index,
  onDelete,
}: { event: CalendarEvent; index: number; onDelete: (id: bigint) => void }) {
  const color = hashColor(String(event.id));
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ delay: index * 0.05 }}
      className="group flex items-start gap-3 p-3 rounded-lg hover:bg-muted/40 transition-smooth"
      data-ocid={`calendar.item.${index + 1}`}
    >
      <div
        className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
        style={{ background: color }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{event.title}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <Clock className="h-3 w-3 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">{event.time}</p>
        </div>
        {event.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {event.description}
          </p>
        )}
      </div>
      <Button
        size="icon"
        variant="ghost"
        className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100 hover:text-destructive transition-smooth"
        onClick={() => onDelete(event.id)}
        data-ocid={`calendar.delete_button.${index + 1}`}
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </motion.div>
  );
}

export default function CalendarPage() {
  const { data: events = [], isLoading } = useEvents();
  const addEvent = useAddEvent();
  const deleteEvent = useDeleteEvent();

  const [month, setMonth] = useState(new Date());
  const [selected, setSelected] = useState<Date>(new Date());
  const [selectedColor, setSelectedColor] = useState(EVENT_COLORS[0]);
  const [form, setForm] = useState({
    title: "",
    time: "09:00",
    description: "",
  });

  const days = eachDayOfInterval({
    start: startOfMonth(month),
    end: endOfMonth(month),
  });
  const startPad = getDay(startOfMonth(month));

  const handleAdd = () => {
    if (!form.title.trim()) return;
    addEvent.mutate(
      {
        title: form.title.trim(),
        date: format(selected, "yyyy-MM-dd"),
        time: form.time,
        description: form.description,
      },
      {
        onSuccess: () => {
          setForm({ title: "", time: "09:00", description: "" });
          toast.success("Event added");
        },
      },
    );
  };

  const handleDelete = (id: bigint) => {
    deleteEvent.mutate(id, {
      onSuccess: () => toast.success("Event deleted"),
    });
  };

  const selectedDateStr = format(selected, "yyyy-MM-dd");
  const dayEvents = events
    .filter((e) => e.date === selectedDateStr)
    .sort((a, b) => a.time.localeCompare(b.time));
  const upcomingEvents = [...events]
    .filter((e) => e.date >= format(new Date(), "yyyy-MM-dd"))
    .sort((a, b) =>
      a.date !== b.date
        ? a.date.localeCompare(b.date)
        : a.time.localeCompare(b.time),
    )
    .slice(0, 10);

  return (
    <div className="p-6 max-w-6xl mx-auto" data-ocid="calendar.page">
      <h1 className="font-display text-2xl font-bold gradient-text mb-6">
        Calendar Planner
      </h1>
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        {/* Calendar grid */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() =>
                setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1))
              }
              aria-label="Previous month"
              data-ocid="calendar.prev_button"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="font-display text-lg font-semibold">
              {format(month, "MMMM yyyy")}
            </h2>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() =>
                setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1))
              }
              aria-label="Next month"
              data-ocid="calendar.next_button"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-7 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="text-center text-xs font-semibold text-muted-foreground py-2"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: startPad }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: calendar padding cells are positional
              <div key={i} />
            ))}
            {days.map((day) => {
              const dayEvs = events.filter(
                (e) => e.date === format(day, "yyyy-MM-dd"),
              );
              const isSelectedDay = isSameDay(day, selected);
              const isTodayDay = isToday(day);
              const inCurrentMonth = isSameMonth(day, month);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => setSelected(day)}
                  className={cn(
                    "relative flex flex-col items-center gap-0.5 py-2 px-1 rounded-xl text-sm transition-smooth min-h-[52px]",
                    isSelectedDay &&
                      "bg-primary text-primary-foreground shadow-sm",
                    !isSelectedDay &&
                      isTodayDay &&
                      "border border-primary/50 text-primary",
                    !isSelectedDay &&
                      !isTodayDay &&
                      inCurrentMonth &&
                      "hover:bg-muted/60 text-foreground",
                    !inCurrentMonth && "opacity-30",
                  )}
                  data-ocid={`calendar.day.${format(day, "d")}`}
                >
                  <span className="font-medium">{format(day, "d")}</span>
                  {dayEvs.length > 0 && (
                    <div className="flex gap-0.5 flex-wrap justify-center">
                      {dayEvs.slice(0, 3).map((ev) => (
                        <span
                          key={String(ev.id)}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            background: isSelectedDay
                              ? "rgba(255,255,255,0.7)"
                              : hashColor(String(ev.id)),
                          }}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">
          {/* Add event form */}
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-primary" />
              {format(selected, "EEEE, MMMM d")}
            </h3>
            <Input
              placeholder="Event title..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              data-ocid="calendar.title_input"
            />
            <input
              type="time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="w-full text-sm bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="calendar.time_input"
            />
            <Textarea
              placeholder="Description (optional)"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              rows={2}
              className="resize-none"
              data-ocid="calendar.desc_input"
            />
            {/* Color picker */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Color:</span>
              {EVENT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={cn(
                    "w-4 h-4 rounded-full border-2 transition-smooth",
                    selectedColor === c
                      ? "border-foreground scale-125"
                      : "border-transparent hover:scale-110",
                  )}
                  style={{ background: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
            <Button
              onClick={handleAdd}
              disabled={!form.title.trim()}
              className="w-full"
              data-ocid="calendar.add_button"
            >
              <Plus className="h-4 w-4 mr-1.5" /> Add Event
            </Button>
          </div>

          {/* Selected day events */}
          <div className="glass-card rounded-2xl p-4">
            <h3 className="font-semibold text-sm mb-3">
              Events on {format(selected, "MMM d")}
            </h3>
            {isLoading ? (
              <Skeleton className="h-16 rounded-lg" />
            ) : dayEvents.length === 0 ? (
              <p
                className="text-xs text-muted-foreground text-center py-4"
                data-ocid="calendar.empty_state"
              >
                No events scheduled
              </p>
            ) : (
              <AnimatePresence>
                <div className="space-y-1">
                  {dayEvents.map((ev, i) => (
                    <EventItem
                      key={String(ev.id)}
                      event={ev}
                      index={i}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </AnimatePresence>
            )}
          </div>

          {/* Upcoming events */}
          {upcomingEvents.length > 0 && (
            <div className="glass-card rounded-2xl p-4">
              <h3 className="font-semibold text-sm mb-3">Upcoming</h3>
              <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
                {upcomingEvents.map((ev) => (
                  <div
                    key={String(ev.id)}
                    className="flex items-center gap-2 py-1.5 text-xs"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: hashColor(String(ev.id)) }}
                    />
                    <span className="text-muted-foreground shrink-0">
                      {ev.date}
                    </span>
                    <span className="font-medium truncate">{ev.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
