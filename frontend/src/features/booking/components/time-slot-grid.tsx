"use client";

import { useMemo } from "react";
import {
  BOOKING_SLOT_MINUTES,
  SLOT_PERIODS,
} from "@/features/booking/constants";
import {
  addMinutes,
  formatDisplayTime,
} from "@/features/booking/lib/date-utils";
import type { BookingTimeSlot, TimePeriod } from "@/features/booking/types";
import { cn } from "@/lib/utils";

type TimeSlotGridProps = {
  slots: BookingTimeSlot[];
  selectedSlotId: string | null;
  onSelect: (slot: BookingTimeSlot | null) => void;
  isLoading?: boolean;
  /** @deprecated Slot length is always 15 minutes. */
  durationMinutes?: number;
};

/** Past / padding slots are hidden; booked stay visible but not selectable. */
function isHiddenSlot(status: BookingTimeSlot["status"]) {
  return status === "past" || status === "disabled" || status === "unavailable";
}

function isBlockedSlot(status: BookingTimeSlot["status"]) {
  return status === "booked" || isHiddenSlot(status);
}

export function TimeSlotGrid({
  slots,
  selectedSlotId,
  onSelect,
  isLoading,
}: TimeSlotGridProps) {
  const visitMinutes = BOOKING_SLOT_MINUTES;

  const visibleSlots = useMemo(
    () => slots.filter((slot) => !isHiddenSlot(slot.status)),
    [slots],
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-4 gap-1">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="h-7 animate-pulse rounded-md border border-sky-100 bg-sky-50/70"
          />
        ))}
      </div>
    );
  }

  if (visibleSlots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/50 px-4 py-10 text-center dark:border-slate-700 dark:bg-slate-900/40">
        <p className="font-heading text-base font-bold text-navy dark:text-slate-100">
          No available slots for this date
        </p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Earlier times for today are hidden. Try a later slot or another day.
        </p>
      </div>
    );
  }

  const hasBooked = visibleSlots.some((s) => s.status === "booked");

  return (
    <div className="space-y-3">
      {SLOT_PERIODS.map((period) => {
        const periodSlots = visibleSlots.filter(
          (slot) => slot.period === period.id,
        );
        if (periodSlots.length === 0) return null;
        return (
          <section key={period.id} aria-labelledby={`slot-${period.id}`}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2">
              <h3
                id={`slot-${period.id}`}
                className="text-[0.65rem] font-semibold tracking-[0.14em] text-primary uppercase"
              >
                {period.label}
              </h3>
              <span className="text-[0.62rem] text-slate-500">{period.range}</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {periodSlots.map((slot) => {
                const selected = selectedSlotId === slot.id;
                const disabled = isBlockedSlot(slot.status);
                const booked = slot.status === "booked";
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={disabled}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (selected) {
                        onSelect(null);
                        return;
                      }
                      if (!disabled) {
                        onSelect({
                          ...slot,
                          endTime: addMinutes(slot.startTime, visitMinutes),
                        });
                      }
                    }}
                    className={cn(
                      "min-w-0 truncate rounded-md border px-0.5 py-1.5 text-center text-[0.62rem] leading-none font-semibold whitespace-nowrap tabular-nums transition-all",
                      selected &&
                        "border-[#0b4f8a] bg-[#0b4f8a] text-white shadow-[0_4px_10px_rgb(11_79_138/0.28)] ring-1 ring-[#0b4f8a]/30",
                      !selected &&
                        !disabled &&
                        "border-sky-200 bg-white text-[#0f2742] hover:border-[#0b4f8a]/50 hover:bg-sky-50 active:bg-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900",
                      booked &&
                        "cursor-not-allowed border-rose-100 bg-rose-50/80 text-rose-300 line-through dark:border-rose-950 dark:bg-rose-950/30 dark:text-rose-400/70",
                      disabled &&
                        !booked &&
                        "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600",
                    )}
                    aria-pressed={selected}
                    aria-disabled={disabled}
                    title={slotStatusLabel(slot.status, period.id)}
                  >
                    {formatDisplayTime(slot.startTime)}
                    {booked ? (
                      <span className="sr-only"> (booked)</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      {hasBooked ? (
        <p className="text-[0.68rem] text-slate-500 dark:text-slate-400">
          Struck-through rose slots are already booked and cannot be selected.
          Times earlier than now are not shown for today.
        </p>
      ) : (
        <p className="text-[0.68rem] text-slate-500 dark:text-slate-400">
          Times earlier than the current clinic time are hidden for today.
        </p>
      )}
    </div>
  );
}

function slotStatusLabel(
  status: BookingTimeSlot["status"],
  period: TimePeriod,
): string {
  if (status === "booked") return `${period} slot · already booked`;
  if (status === "past") return `${period} slot · past time`;
  return `${period} slot · ${status}`;
}
