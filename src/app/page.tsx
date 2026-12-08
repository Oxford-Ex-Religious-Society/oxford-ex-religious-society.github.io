import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, Gavel, MessageCircle, Mic, ScrollText } from "lucide-react";
import { SafeguardsCallout, SectionHeading, StatusPill } from "@/components/ui";
import { principles } from "@/data/principles";
import { site } from "@/data/site";
import { documentHref, documents } from "@/data/documents";
import { allEvents, formats, term } from "@/data/termCard";
import { formatShortDate, formatTimeRange, weekLabel } from "@/lib/dates";

export default function HomePage() {
  const preview = allEvents.filter((e) => e.week <= 4);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_85%_-10%,var(--color-stone)_0%,transparent_60%),radial-gradient(40rem_20rem_at_0%_110%,var(--color-amber-50)_0%,transparent_60%)]"
        />
        <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">University of Oxford · Student Society</p>
              {!site.registrationApproved && <StatusPill>Newly registering · {site.currentTermShort} 2027</StatusPill>}
            </div>
            <h1 id="hero-title" className="mt-6 text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              A thoughtful place to talk about leaving, questioning or keeping faith.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-body sm:text-xl sm:leading-9">
              The <strong className="font-semibold text-navy">{site.name}</strong> supports students who have left or
              are questioning a religious background, and hosts respectful, good-faith dialogue between religious and
              ex-religious students alike. Confidential, peer-led and open to every college.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/join/" className="btn-primary px-6 py-3 text-[0.95rem]">
                Join / Register Interest <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/term-card/" className="btn-secondary px-6 py-3 text-[0.95rem]">
                <CalendarDays className="h-4 w-4" aria-hidden /> Hilary Term Programme
              </Link>
            </div>
          </div>

          <aside className="card p-6 shadow-sm lg:col-span-4" aria-label="This term at a glance">
            <p className="eyebrow">{term.name}</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy">Tuesdays · 6:00–7:30 PM</dt>
                <dd className="mt-0.5 text-slate-body">Informal discussion group, every week</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">Selected Thursdays · 7:00–8:00 PM</dt>
                <dd className="mt-0.5 text-slate-body">Speaker Q&amp;As and prompt-led dialogues</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy">7th Week Thursday</dt>
                <dd className="mt-0.5 text-slate-body">Hilary AGM, where all members are welcome to stand</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles" className="container-page py-20 sm:py-24">
        <SectionHeading id="principles" eyebrow="Our principles" title="Serious conversation needs a safe room.">
          Three commitments shape every event, set out in our Code of Conduct and Constitution.
        </SectionHeading>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {principles.map(({ title, body, icon: Icon, href }) => (
            <li key={title} className="card group relative flex flex-col p-7 transition-shadow hover:shadow-md">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-50 text-navy">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl">{title}</h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-7 text-slate-body">{body}</p>
              <Link
                href={href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ochre after:absolute after:inset-0 after:rounded-[var(--radius-card)]"
              >
                Read more <span className="sr-only">about {title}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Weekly rhythm */}
      <section aria-labelledby="rhythm" className="border-y border-line bg-stone/60">
        <div className="container-page grid gap-14 py-20 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="rhythm" eyebrow="Weekly rhythm" title="One to two events, every week of Full Term.">
              A steady mainstay of peer support, with structured sessions on selected weeks to keep the programme
              sustainable.
            </SectionHeading>
            <div className="mt-10 space-y-5">
              <div className="card flex gap-4 p-5">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-ochre" aria-hidden />
                <div>
                  <h3 className="font-sans text-base font-semibold">{formats.peer.label}</h3>
                  <p className="text-sm font-medium text-navy/80">{formats.peer.when}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-body">{formats.peer.summary}</p>
                </div>
              </div>
              <div className="card flex gap-4 p-5">
                <Mic className="mt-1 h-5 w-5 shrink-0 text-ochre" aria-hidden />
                <div>
                  <h3 className="font-sans text-base font-semibold">{formats.structured.label}</h3>
                  <p className="text-sm font-medium text-navy/80">{formats.structured.when}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-body">{formats.structured.summary}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl">Coming up in {term.name.replace(/ \d{4}$/, "")}</h3>
              <Link href="/term-card/" className="link shrink-0 text-sm">
                Full term card
              </Link>
            </div>
            <ol className="mt-6 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
              {preview.map((event) => (
                <li key={event.id} className="flex gap-5 p-5">
                  <div className="w-20 shrink-0 text-sm">
                    <p className="font-semibold text-navy">{formatShortDate(event)}</p>
                    <p className="text-muted">{weekLabel(event.week)}</p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ochre">{event.format}</p>
                    <p className="mt-1 font-serif text-lg leading-snug text-navy">{event.title}</p>
                    <p className="mt-1 text-sm text-muted">{formatTimeRange(event.start, event.end)} · Venue TBC</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">{term.status}</p>
            <SafeguardsCallout className="mt-6" />
          </div>
        </div>
      </section>

      {/* Governance banner */}
      <section aria-labelledby="governance-banner" className="container-page py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[1.25rem] bg-brand-deep px-7 dark:ring-1 dark:ring-white/10 py-12 text-white sm:px-12">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div aria-hidden className="absolute -right-10 -top-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">Governance & transparency</p>
              <h2 id="governance-banner" className="mt-3 text-3xl text-white">
                Accountable to members, and to the University.
              </h2>
              <p className="mt-4 text-white/80">
                We operate under the University&apos;s Standard Constitution for Non-Sports Clubs, with a published Code
                of Conduct and a clear, independent complaints route.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {documents.map((doc) => {
                const Icon = { constitution: ScrollText, "code-of-conduct": FileText, "complaints-procedure": Gavel }[doc.id];
                return (
                <li key={doc.id}>
                  <a
                    href={documentHref(doc)}
                    download
                    className="flex h-full flex-col justify-between gap-6 rounded-xl border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white/10"
                  >
                    <Icon className="h-5 w-5 text-amber" aria-hidden />
                    <span className="flex items-center justify-between font-semibold">
                      {doc.title} <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </a>
                </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
