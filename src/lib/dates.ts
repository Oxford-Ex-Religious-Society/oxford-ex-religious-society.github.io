import { term, type TermEvent } from "@/data/termCard";

const DAY_OFFSET: Record<TermEvent["day"], number> = { Tuesday: 2, Thursday: 4 };

/** Calendar date (YYYY, MM, DD) of an event, derived from the Sunday of 1st Week. */
export function eventDateParts(event: Pick<TermEvent, "week" | "day">) {
  const [y, m, d] = term.firstSunday.split("-").map(Number);
  // Use UTC arithmetic purely as a calendar; no timezone shift involved.
  const date = new Date(Date.UTC(y, m - 1, d + (event.week - 1) * 7 + DAY_OFFSET[event.day]));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate(), date };
}

/** e.g. "Tue 19 Jan" */
export function formatShortDate(event: Pick<TermEvent, "week" | "day">) {
  const { date } = eventDateParts(event);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

/** e.g. "Tuesday 19 January 2027" */
export function formatLongDate(event: Pick<TermEvent, "week" | "day">) {
  const { date } = eventDateParts(event);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** "18:00" → "6:00 PM" */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatTimeRange(start: string, end: string) {
  return `${formatTime(start).replace(/ (AM|PM)$/, "")}–${formatTime(end)}`;
}

/** Oxford week label, e.g. "1st Week". */
export function weekLabel(week: number) {
  const suffix = week === 1 ? "st" : week === 2 ? "nd" : week === 3 ? "rd" : "th";
  return `${week}${suffix} Week`;
}
