import { site } from "@/data/site";
import type { TermEvent } from "@/data/termCard";
import { eventDateParts } from "./dates";

/**
 * Client-side iCalendar (RFC 5545) generation for a single term-card event.
 * Times are written in Europe/London local time with a VTIMEZONE block, so
 * they stay correct across GMT/BST for any term.
 */

const VTIMEZONE_LONDON = [
  "BEGIN:VTIMEZONE",
  "TZID:Europe/London",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:+0000",
  "TZOFFSETTO:+0100",
  "TZNAME:BST",
  "DTSTART:19700329T010000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:+0100",
  "TZOFFSETTO:+0000",
  "TZNAME:GMT",
  "DTSTART:19701025T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

const pad = (n: number) => String(n).padStart(2, "0");

function localStamp(event: TermEvent, hhmm: string) {
  const { year, month, day } = eventDateParts(event);
  const [h, m] = hhmm.split(":").map(Number);
  return `${year}${pad(month)}${pad(day)}T${pad(h)}${pad(m)}00`;
}

function utcNowStamp() {
  const d = new Date();
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

/** Escape TEXT values per RFC 5545 §3.3.11. */
function escapeText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

/** Fold lines longer than 75 octets per RFC 5545 §3.1. */
function fold(line: string) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out: string[] = [];
  let current = "";
  let currentLen = 0;
  for (const ch of line) {
    const len = new TextEncoder().encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // continuation lines start with a space
    if (currentLen + len > limit) {
      out.push(current);
      current = "";
      currentLen = 0;
    }
    current += ch;
    currentLen += len;
  }
  out.push(current);
  return out.join("\r\n ");
}

export function buildIcs(event: TermEvent): string {
  const summary = `${site.name}: ${event.title.replace(/[“”]/g, '"')} (${event.format})`;
  const description = [
    event.description,
    "",
    "All discussions are confidential. Photography and recording are not permitted without prior consent from the committee and the individuals involved.",
    "",
    `More details: ${site.url}/term-card/`,
  ].join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Oxford Ex-Religious Society//Term Card//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...VTIMEZONE_LONDON,
    "BEGIN:VEVENT",
    `UID:${event.id}@oxford-ex-religious-society`,
    `DTSTAMP:${utcNowStamp()}`,
    `DTSTART;TZID=Europe/London:${localStamp(event, event.start)}`,
    `DTEND;TZID=Europe/London:${localStamp(event, event.end)}`,
    `SUMMARY:${escapeText(summary)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `LOCATION:${escapeText(event.venue ?? "Venue TBC, Oxford (details emailed to members)")}`,
    "STATUS:TENTATIVE",
    "TRANSP:OPAQUE",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.map(fold).join("\r\n") + "\r\n";
}

export function downloadIcs(event: TermEvent) {
  const blob = new Blob([buildIcs(event)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `oxers-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
