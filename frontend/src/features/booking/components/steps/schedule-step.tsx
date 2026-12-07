"use client";

import { useEffect, useMemo, useState } from "react";
import { AppointmentCalendar } from "@/features/booking/components/appointment-calendar";
import { TimeSlotGrid } from "@/features/booking/components/time-slot-grid";
import {
  BOOKING_SLOT_MINUTES,
  DEMO_AVAILABILITY_DISCLAIMER,
} from "@/features/booking/constants";
import {
  useDayAvailabilityQuery,
  useMonthAvailabilityQuery,
} from "@/features/booking/hooks/use-booking-queries";
import { addMinutes } from "@/features/booking/lib/date-utils";
import { parseMonthFromDate } from "@/features/booking/services/mock-availability";
import type { BookingTimeSlot } from "@/features/booking/types";

type ScheduleStepProps = {
  doctorSlug: string | null;
  durationMinutes?: number;
  selectedDate: string | null;
  selectedSlotId: string | null;
  onSelectDate: (date: string) => void;
  onSelectSlot: (slot: BookingTimeSlot | null) => void;
};

export function ScheduleStep({
  doctorSlug,
  durationMinutes = BOOKING_SLOT_MINUTES,
  selectedDate,
  selectedSlotId,
  onSelectDate,
  onSelectSlot,
}: ScheduleStepProps) {
  const slotMinutes = BOOKING_SLOT_MINUTES;
  const initial = parseMonthFromDate(selectedDate);
  const [year, setYear] = useState(initial.year);
  const [monthIndex, setMonthIndex] = useState(initial.monthIndex);

  useEffect(() => {
    if (!selectedDate) return;
    const next = parseMonthFromDate(selectedDate);
    setYear(next.year);
    setMonthIndex(next.monthIndex);
  }, [selectedDate]);

  const monthQuery = useMonthAvailabilityQuery({
    year,
    monthIndex,
    doctorSlug,
    durationMinutes: slotMinutes,
  });

  const dayQuery = useDayAvailabilityQuery({
    date: selectedDate,
    doctorSlug,
    durationMinutes: slotMinutes,
  });

  const normalizedSlots = useMemo<BookingTimeSlot[]>(() => {
    const raw = dayQuery.data?.slots ?? [];
    return raw.map((slot) => ({
      ...slot,
      endTime: addMinutes(slot.startTime, slotMinutes),
    }));
  }, [dayQuery.data?.slots, slotMinutes]);

  // Drop selection if the chosen slot became past/booked after a refresh.
  useEffect(() => {
    if (!selectedSlotId || dayQuery.isLoading) return;
    const match = normalizedSlots.find((s) => s.id === selectedSlotId);
    if (!match || match.status !== "available") {
      onSelectSlot(null);
    }
  }, [
    selectedSlotId,
    normalizedSlots,
    dayQuery.isLoading,
    onSelectSlot,
  ]);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
          Pick a date & time
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
          Choose a preferred slot from live clinic availability. Our team will
          still confirm your request.
        </p>
        <p className="mt-2 text-[0.75rem] font-medium text-slate-600">
          {DEMO_AVAILABILITY_DISCLAIMER}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <AppointmentCalendar
          year={year}
          monthIndex={monthIndex}
          selectedDate={selectedDate}
          monthMap={monthQuery.data}
          isLoading={monthQuery.isLoading}
          onMonthChange={(y, m) => {
            setYear(y);
            setMonthIndex(m);
          }}
          onSelectDate={onSelectDate}
        />

        <div className="rounded-[1.25rem] border border-sky-200/80 bg-white/90 p-4 shadow-[0_12px_30px_rgb(15_39_66/0.05)] sm:p-5">
          <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary uppercase">
            Time slots
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {selectedDate
              ? "Grouped by morning, afternoon, and evening. Each start is a 15 min booking slot."
              : "Select a date to view available slots."}
          </p>
          <div className="mt-4">
            {selectedDate ? (
              <TimeSlotGrid
                slots={normalizedSlots}
                selectedSlotId={selectedSlotId}
                onSelect={onSelectSlot}
                isLoading={dayQuery.isLoading}
                durationMinutes={slotMinutes}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/40 px-4 py-12 text-center text-sm text-slate-600">
                Select an available date on the calendar to load time slots.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}