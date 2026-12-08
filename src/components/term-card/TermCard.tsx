"use client";

import { useId, useState } from "react";
import { CalendarPlus, ChevronDown, Clock, MapPin, Printer } from "lucide-react";
import { formats, isEvent, weeks, type EventCategory, type TermEvent } from "@/data/termCard";
import { formatLongDate, formatShortDate, formatTimeRange, weekLabel } from "@/lib/dates";
import { downloadIcs } from "@/lib/ics";

type Filter = "all" | EventCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All Events" },
  { value: "peer", label: formats.peer.filterLabel },
  { value: "structured", label: formats.structured.filterLabel },
];

export function TermCard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const visible = (category: EventCategory) => filter === "all" || filter === category;
  const visibleCount = weeks.reduce(
    (n, w) => n + (visible("peer") ? 1 : 0) + (isEvent(w.thursday) && visible("structured") ? 1 : 0),
    0,
  );

  return (
    <section aria-labelledby="schedule-heading" className="mt-12">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="schedule-heading" className="text-3xl">
            Weeks 1–8
          </h2>
          <p className="mt-1 text-sm text-muted" aria-live="polite">
            Showing {visibleCount} {visibleCount === 1 ? "event" : "events"}
          </p>
        </div>
        <button type="button" onClick={() => window.print()} className="btn-secondary self-start md:self-auto">
          <Printer className="h-4 w-4" aria-hidden /> Print term card
        </button>
      </div>

      <div role="group" aria-label="Filter events" className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-slate-body transition-colors hover:border-navy/40 hover:text-navy aria-pressed:border-navy aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            {f.label}
          </button>
        ))}
      </div>

      <ol className="mt-8 space-y-4">
        {weeks.map((w) => {
          const showTue = visible("peer");
          const thu = w.thursday;
          const showThu = visible("structured");
          if (!showTue && !(showThu && isEvent(thu))) return null;

          return (
            <li key={w.week} className="grid gap-4 md:grid-cols-[7.5rem_1fr]">
              <div className="flex items-baseline gap-3 md:block md:pt-5">
                <p className="font-serif text-2xl text-navy">{weekLabel(w.week)}</p>
              </div>
              <div className="space-y-3">
                {showTue && (
                  <EventItem event={w.tuesday} open={expanded.has(w.tuesday.id)} onToggle={() => toggle(w.tuesday.id)} />
                )}
                {showThu &&
                  (isEvent(thu) ? (
                    <EventItem event={thu} open={expanded.has(thu.id)} onToggle={() => toggle(thu.id)} />
                  ) : (
                    filter === "all" && (
                      <p className="rounded-[var(--radius-card)] border border-dashed border-line px-5 py-3.5 text-sm italic text-muted">
                        Thursday: {thu.none}
                      </p>
                    )
                  ))}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function EventItem({ event, open, onToggle }: { event: TermEvent; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  const fmt = formats[event.category];
  const accent = event.category === "peer" ? "border-l-sage" : "border-l-ochre";

  return (
    <article className={`card border-l-4 ${accent} overflow-hidden`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-4 p-5 text-left hover:bg-stone/40"
      >
        <div className="w-20 shrink-0 text-sm">
          <p className="font-semibold text-navy">{formatShortDate(event)}</p>
          <p className="text-muted">{event.day === "Tuesday" ? "6:00 PM" : "7:00 PM"}</p>
        </div>
        <div className="min-w-0 flex-1">
          <p className={`text-xs font-semibold uppercase tracking-wider ${event.category === "peer" ? "text-sage" : "text-ochre"}`}>
            {event.format}
          </p>
          <h3 className="mt-1 text-lg leading-snug sm:text-xl">{event.title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-slate-body">{event.description}</p>
        </div>
        <ChevronDown
          className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
        <span className="sr-only">{open ? "Hide details" : "Show details"}</span>
      </button>

      <div id={panelId} hidden={!open} className="border-t border-line bg-parchment px-5 py-5 sm:pl-[7.25rem]">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="flex gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <div>
              <dt className="sr-only">When</dt>
              <dd>
                {formatLongDate(event)}, {formatTimeRange(event.start, event.end)}
              </dd>
            </div>
          </div>
          <div className="flex gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <div>
              <dt className="sr-only">Where</dt>
              <dd>{event.venue ?? "Venue TBC, confirmed to members by email"}</dd>
            </div>
          </div>
        </dl>

        <h4 className="mt-5 font-sans text-sm font-semibold text-navy">What to expect</h4>
        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-body">
          {[...(event.whatToExpect ?? fmt.whatToExpect), ...(event.notes ?? [])].map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ochre" />
              {item}
            </li>
          ))}
        </ul>

        <button type="button" onClick={() => downloadIcs(event)} className="btn-secondary mt-5">
          <CalendarPlus className="h-4 w-4" aria-hidden /> Add to calendar (.ics)
        </button>
      </div>
    </article>
  );
}
