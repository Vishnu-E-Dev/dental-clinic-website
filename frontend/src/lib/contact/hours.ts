import { brandConfig } from "@/config/brand";

export type WeekdayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type DayHours = {
  key: WeekdayKey;
  label: string;
  open: string | null;
  close: string | null;
  isClosed: boolean;
  display: string;
};

/**
 * Derived from brandConfig.hours.display ("Mon–Sat · 10:00 AM – 8:00 PM").
 * Sunday is treated as the weekly holiday implied by the Mon–Sat schedule.
 */
export const clinicWeeklyHours: DayHours[] = [
  {
    key: "monday",
    label: "Monday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "tuesday",
    label: "Tuesday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "wednesday",
    label: "Wednesday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "thursday",
    label: "Thursday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "friday",
    label: "Friday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "saturday",
    label: "Saturday",
    open: "10:00",
    close: "20:00",
    isClosed: false,
    display: "10:00 AM – 8:00 PM",
  },
  {
    key: "sunday",
    label: "Sunday",
    open: null,
    close: null,
    isClosed: true,
    display: "Closed",
  },
];

export const clinicTimezone = "Asia/Kolkata";

const weekdayOrder: WeekdayKey[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function parseHourMinute(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

export function getClinicLocalParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: clinicTimezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value || "";
  const hour = parts.find((part) => part.type === "hour")?.value || "00";
  const minute = parts.find((part) => part.type === "minute")?.value || "00";
  const key = weekday.toLowerCase() as WeekdayKey;

  return {
    weekdayKey: weekdayOrder.includes(key) ? key : "monday",
    minutes: parseHourMinute(`${hour}:${minute}`),
  };
}

export function getClinicOpenStatus(date = new Date()): {
  isOpen: boolean;
  today: DayHours;
  label: "Open now" | "Closed now";
  summary: string;
} {
  const { weekdayKey, minutes } = getClinicLocalParts(date);
  const today: DayHours =
    clinicWeeklyHours.find((day) => day.key === weekdayKey) ??
    clinicWeeklyHours[0]!;

  if (today.isClosed || !today.open || !today.close) {
    return {
      isOpen: false,
      today,
      label: "Closed now",
      summary: `${brandConfig.hours.display}. ${brandConfig.hours.note}`,
    };
  }

  const openMinutes = parseHourMinute(today.open);
  const closeMinutes = parseHourMinute(today.close);
  const isOpen = minutes >= openMinutes && minutes < closeMinutes;

  return {
    isOpen,
    today,
    label: isOpen ? "Open now" : "Closed now",
    summary: `${brandConfig.hours.display}. ${brandConfig.hours.note}`,
  };
}

export function buildDirectionsUrl(): string {
  if (brandConfig.contact.mapsHref) {
    return brandConfig.contact.mapsHref;
  }

  const destination = `${brandConfig.contact.addressLine1}, ${brandConfig.contact.addressLine2}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function buildMapsEmbedUrl(): string {
  const query = `${brandConfig.contact.addressLine1}, ${brandConfig.contact.addressLine2}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
}
