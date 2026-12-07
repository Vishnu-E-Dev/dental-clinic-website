"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { DayAvailability } from "@/features/booking/types";
import {
  clinicToday,
  isPastClinicDate,
  monthLabel,
  monthMatrix,
  shiftMonth,
} from "@/features/booking/lib/date-utils";
import { cn } from "@/lib/utils";

type AppointmentCalendarProps = {
  year: number;
  monthIndex: number;
  selectedDate: string | null;
  monthMap?: Record<string, DayAvailability>;
  isLoading?: boolean;
  onMonthChange: (year: number, monthIndex: number) => void;
  onSelectDate: (date: string) => void;
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function AppointmentCalendar({
  year,
  monthIndex,
  selectedDate,
  monthMap,
  isLoading,
  onMonthChange,
  onSelectDate,
}: AppointmentCalendarProps) {
  const reduceMotion = useReducedMotion();
  const today = clinicToday();
  const cells = monthMatrix(year, monthIndex);
  const prev = shiftMonth(year, monthIndex, -1);
  const next = shiftMonth(year, monthIndex, 1);

  return (
    <div className="rounded-[1.25rem] border border-sky-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] p-4 shadow-[0_12px_30px_rgb(15_39_66/0.05)] sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          aria-label="Previous month"
          onClick={() => onMonthChange(prev.year, prev.monthIndex)}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <AnimatePresence mode="wait">
          <motion.p
            key={`${year}-${monthIndex}`}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            className="font-heading text-base font-bold text-navy sm:text-lg"
          >
            {monthLabel(year, monthIndex)}
          </motion.p>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => {
              const d = new Date();
              onMonthChange(d.getFullYear(), d.getMonth());
              onSelectDate(today);
            }}
          >
            Today
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="rounded-full"
            aria-label="Next month"
            onClick={() => onMonthChange(next.year, next.monthIndex)}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.7rem] font-semibold tracking-wide text-slate-500 uppercase">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1">
            {day}
          </span>
        ))}
      </div>

      <div
        className={cn(
          "mt-1 grid grid-cols-7 gap-1",
          isLoading && "opacity-60",
        )}
        role="grid"
        aria-label="Appointment calendar"
      >
        {cells.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }
          const dayInfo = monthMap?.[date];
          const available = dayInfo?.available === true;
          const selected = selectedDate === date;
          const isToday = date === today;
          const past = isPastClinicDate(date);
          const disabled = past;

          return (
            <button
              key={date}
              type="button"
              role="gridcell"
              disabled={disabled}
              aria-selected={selected}
              aria-label={`${date}${available ? ", available" : past ? ", past" : ", closed or limited"}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (past) return;
                onSelectDate(date);
              }}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm font-semibold transition-all",
                selected &&
                  "bg-primary text-white shadow-[0_10px_22px_rgb(11_79_138/0.28)]",
                !selected && available && "bg-white text-navy hover:bg-sky-50",
                !selected &&
                  !past &&
                  !available &&
                  "bg-white text-slate-600 hover:bg-sky-50",
                !selected &&
                  past &&
                  "cursor-not-allowed bg-slate-50 text-slate-300",
                isToday && !selected && "ring-1 ring-primary/40",
              )}
            >
              {Number(date.slice(-2))}
              {available && !selected ? (
                <span className="absolute bottom-1 size-1 rounded-full bg-emerald-500" />
              ) : null}
              {!available && dayInfo?.reason === "fully_booked" ? (
                <span className="absolute bottom-1 size-1 rounded-full bg-amber-400" />
              ) : null}
            </button>
          );
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-3 text-[0.7rem] text-slate-600">
        <Legend color="bg-emerald-500" label="Available" />
        <Legend color="bg-primary" label="Selected" />
        <Legend color="bg-amber-400" label="Fully booked" />
        <Legend color="bg-slate-300" label="Unavailable" />
      </ul>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <li className="inline-flex items-center gap-1.5">
      <span className={cn("size-2 rounded-full", color)} aria-hidden />
      {label}
    </li>
  );
}