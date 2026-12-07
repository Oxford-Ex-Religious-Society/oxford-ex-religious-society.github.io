import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleDashed, FileText, Mail, UserPlus } from "lucide-react";
import { PageHeader, SectionHeading } from "@/components/ui";
import { aimAndPurpose, constitutionalObjects, eligibility } from "@/data/about";
import { committee, type CommitteeMember } from "@/data/committee";
import { documentById, documentHref, documents } from "@/data/documents";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Aims, membership, committee and governing documents (Constitution, Code of Conduct and Complaints Procedure) of the Oxford Ex-Religious Society.",
};

function initials(name: string) {
  return name
    .replace(/^(Dr|Prof|Professor|Mr|Ms|Mrs|Mx)\.?\s+/i, "")
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function MemberCard({ member }: { member: CommitteeMember }) {
  return (
    <li className="card flex flex-col gap-4 p-6">
      <div className="flex items-center gap-4">
      <span
        aria-hidden
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-serif text-lg ${
          member.name ? "bg-navy text-white" : "border border-dashed border-muted/50 text-muted"
        }`}
      >
        {member.name ? initials(member.name) : <CircleDashed className="h-6 w-6" />}
      </span>
      <div className="min-w-0">
        <h3 className="text-xl leading-snug">{member.name ?? "Vacant"}</h3>
        <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-ochre">{member.role}</p>
      </div>
      </div>
      {member.email && (
        <a
          href={`mailto:${member.email}`}
          className="inline-flex items-center gap-2 break-all text-sm font-medium text-navy hover:text-ochre"
        >
          <Mail className="h-4 w-4 shrink-0" aria-hidden />
          {member.email}
        </a>
      )}
    </li>
  );
}

export default function AboutPage() {
  const officers = committee.filter((m) => m.kind === "office-holder");

  return (
    <>
      <PageHeader eyebrow="About Us" title="Who we are, and why we exist.">
        A peer community for students navigating a change in belief, and a forum where religious and ex-religious
        students can disagree well.
      </PageHeader>

      {/* Objects + Aim */}
      <section aria-labelledby="aim" className="container-page grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeading id="aim" eyebrow="Aim & purpose" title="Our mission" />
            <figure className="mt-8 border-l-2 border-ochre pl-5">
              <blockquote className="font-serif text-lg italic leading-8 text-navy">
                “{constitutionalObjects}”
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted">Constitutional Objects, Clause 1</figcaption>
            </figure>
          </div>
        </div>

        <div className="prose-doc text-[1.05rem] leading-8 lg:col-span-8">
          {aimAndPurpose.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-navy" : ""}>
              {p}
            </p>
          ))}
          <ul className="mt-6 space-y-4">
            {aimAndPurpose.programme.map((item) => (
              <li key={item.title} className="rounded-[var(--radius-card)] border border-line bg-white p-5">
                <strong className="block font-serif text-lg font-semibold text-navy">{item.title}</strong>
                <span className="mt-1 block">{item.body}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">{aimAndPurpose.closing}</p>
        </div>
      </section>

      {/* Eligibility */}
      <section aria-labelledby="membership" className="border-y border-line bg-stone/60">
        <div className="container-page py-20">
          <SectionHeading id="membership" eyebrow="Membership" title="Who can join?">
            Membership follows the University&apos;s Standard Constitution of a Non-Sports Club. Everyone who joins agrees
            to abide by our{" "}
            <a href={documentHref(documentById("code-of-conduct"))} className="link">
              Code of Conduct
            </a>
            .
          </SectionHeading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[eligibility.automatic, eligibility.discretionary].map((group, i) => (
              <div key={group.title} className="card p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl">{group.title}</h3>
                  <span className="text-xs font-medium text-muted">{group.clause}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-6 text-slate-body">
                      {i === 0 ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden />
                      ) : (
                        <UserPlus className="mt-0.5 h-5 w-5 shrink-0 text-ochre" aria-hidden />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/join/" className="btn-primary">
              Register your interest
            </Link>
          </div>
        </div>
      </section>

      {/* Committee + documents */}
      <section aria-labelledby="committee" className="container-page py-20">
        <SectionHeading id="committee" eyebrow="Committee" title="Our committee" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {officers.map((m) => (
            <MemberCard key={m.role} member={m} />
          ))}
        </ul>

        <div id="documents" className="mt-16 scroll-mt-24">
          <h3 className="text-2xl">Society documents</h3>
          <p className="mt-2 max-w-2xl text-base leading-7 text-slate-body">
            The documents that govern how the society runs. Each downloads as a Word document.
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={documentHref(doc)}
                  download
                  className="card group flex h-full flex-col gap-3 p-6 transition-colors hover:border-ochre/50"
                >
                  <FileText className="h-6 w-6 text-ochre" aria-hidden />
                  <span className="font-serif text-xl font-semibold text-navy group-hover:text-ochre">{doc.title}</span>
                  <span className="flex-1 text-sm leading-6 text-slate-body">{doc.description}</span>
                  <span className="text-xs font-medium text-muted">Word document, {doc.size}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
