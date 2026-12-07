import { committee } from "@/data/committee";
import { site } from "@/data/site";
import { formats, isEvent, term, weeks } from "@/data/termCard";
import { formatShortDate, weekLabel } from "@/lib/dates";

/** Compact A4 term card, rendered only when printing. */
export function PrintTermCard() {
  const contacts = committee.filter((m) => m.kind === "office-holder" && m.email);
  return (
    <div className="hidden print:block">
      <header className="border-b-2 border-black pb-3">
        <p className="text-[9pt] uppercase tracking-[0.2em]">{site.name}</p>
        <h1 className="mt-1 text-[22pt] leading-tight">{term.cardTitle}</h1>
        <p className="mt-1 text-[9.5pt]">
          <em>{term.status}</em>
        </p>
      </header>

      <table className="mt-4 w-full border-collapse text-[9.5pt] leading-snug">
        <thead>
          <tr className="border-b border-black text-left">
            <th className="w-[12%] py-1.5 pr-2 align-bottom">Week</th>
            <th className="w-[44%] py-1.5 pr-3 align-bottom">{formats.peer.columnLabel} (Tuesdays, 6:00–7:30 PM)</th>
            <th className="w-[44%] py-1.5 align-bottom">{formats.structured.columnLabel} (Thursdays, 7:00–8:00 PM)</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.week} className="border-b border-neutral-400 align-top">
              <th scope="row" className="py-2 pr-2 text-left font-semibold">
                {weekLabel(w.week)}
              </th>
              <td className="py-2 pr-3">
                <span className="text-[8pt] text-neutral-600">{formatShortDate(w.tuesday)} · </span>
                <strong>{w.tuesday.title}:</strong> {w.tuesday.description}
              </td>
              <td className="py-2">
                {isEvent(w.thursday) ? (
                  <>
                    <span className="text-[8pt] text-neutral-600">{formatShortDate(w.thursday)} · </span>
                    <strong>{w.thursday.title}:</strong> {w.thursday.description}
                  </>
                ) : (
                  <em className="text-neutral-600">{w.thursday.none}</em>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer className="mt-4 space-y-1.5 text-[8.5pt] leading-snug">
        <p>
          <strong>Confidentiality:</strong> All discussions are confidential. Photography and recording are strictly
          prohibited without prior consent from the committee and the individuals involved.
        </p>
        <p>Venues TBC, confirmed to members by email.</p>
        <p>
          Contact:{" "}
          {contacts.map((c, i) => (
            <span key={c.role}>
              {i > 0 && " · "}
              {c.role} {c.name} ({c.email})
            </span>
          ))}
        </p>
      </footer>
    </div>
  );
}
