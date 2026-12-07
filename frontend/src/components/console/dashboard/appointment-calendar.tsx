"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

type AppointmentCalendarProps = {
  days?: Array<{ date: string; count: number }>;
};

export function AppointmentCalendar({ days = [] }: AppointmentCalendarProps) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const [selected, setSelected] = useState(today);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = new Date(year, month, 1).getDay();
  const monthLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(now);

  const byDate = useMemo(() => {
    const map = new Map<number, number>();
    for (const day of days) {
      const dayNum = Number(String(day.date).slice(8, 10));
      if (!Number.isNaN(dayNum)) map.set(dayNum, day.count);
    }
    return map;
  }, [days]);

  const cells = Array.from(
    { length: startWeekday + daysInMonth },
    (_, index) => {
      if (index < startWeekday) return null;
      return index - startWeekday + 1;
    },
  );

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-heading text-base font-semibold text-navy dark:text-slate-100">
            Appointment calendar
          </p>
          <p className="text-xs text-muted-foreground">{monthLabel}</p>
        </div>
        <p className="rounded-lg bg-surface-blue px-2.5 py-1 text-xs font-medium text-primary dark:bg-sky-950/40">
          {byDate.get(selected) ?? 0} booked
        </p>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center text-[0.7rem] font-semibold tracking-wide text-muted-foreground">
        {weekdays.map((day, index) => (
          <span key={`${day}-${index}`} className="py-1">
            {day}
          </span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1.5">
        {cells.map((date, index) => {
          if (!date) {
            return <span key={`empty-${index}`} className="aspect-square" />;
          }
          const count = byDate.get(date) ?? 0;
          const isSelected = selected === date;
          const isToday = today === date;

          return (
            <button
              key={date}
              type="button"
              onClick={() => setSelected(date)}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition-all",
                isSelected
                  ? "bg-[linear-gradient(135deg,#0b4f8a,#0ea5e9)] text-white shadow-md"
                  : "bg-white text-foreground hover:bg-surface-blue dark:bg-slate-950 dark:hover:bg-slate-900",
                isToday && !isSelected && "ring-1 ring-sky-300",
              )}
            >
              <span className="font-medium">{date}</span>
              {count > 0 ? (
                <span
                  className={cn(
                    "mt-0.5 size-1.5 rounded-full",
                    isSelected ? "bg-white" : "bg-accent",
                  )}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
