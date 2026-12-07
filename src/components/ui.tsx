import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

/** Page-level heading band used at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  children,
  actions,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="border-b border-line bg-stone/60">
      <div className="container-page py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-8 text-slate-body">{children}</div>}
        {actions && <div className="no-print mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </div>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl leading-tight sm:text-[2.1rem]">
        {title}
      </h2>
      {children && <div className="mt-4 text-base leading-7 text-slate-body">{children}</div>}
    </div>
  );
}

/** Prominent confidentiality / no-recording reminder. */
export function SafeguardsCallout({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Event safeguards"
      className={`flex gap-4 rounded-[var(--radius-card)] border border-sage/30 bg-sage-50 p-5 sm:p-6 ${className}`}
    >
      <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-sage" aria-hidden />
      <div className="text-sm leading-6 text-charcoal">
        <p className="font-semibold text-sage">Event safeguards: please read</p>
        <p className="mt-1">
          All discussions are <strong>strictly confidential</strong>: personal stories, identities and religious
          backgrounds shared at events stay in the room. <strong>Photography and recording are prohibited</strong>{" "}
          without prior consent from the committee and every individual involved.
        </p>
      </div>
    </aside>
  );
}

export function StatusPill({ children, tone = "amber" }: { children: ReactNode; tone?: "amber" | "sage" | "navy" }) {
  const tones = {
    amber: "bg-amber-50 text-ochre ring-ochre/25",
    sage: "bg-sage-50 text-sage ring-sage/25",
    navy: "bg-navy-50 text-navy ring-navy/20",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}
