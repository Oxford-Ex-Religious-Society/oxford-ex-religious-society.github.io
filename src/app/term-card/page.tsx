import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader, SafeguardsCallout } from "@/components/ui";
import { TermCard } from "@/components/term-card/TermCard";
import { PrintTermCard } from "@/components/term-card/PrintTermCard";
import { formats, term } from "@/data/termCard";

export const metadata: Metadata = {
  title: "Term Card",
  description: `${term.name} programme: weekly Tuesday informal discussions and selected Thursday structured events.`,
};

export default function TermCardPage() {
  return (
    <>
      <div className="print:hidden">
        <PageHeader eyebrow="Term Card" title={term.cardTitle}>
          <p>
            <strong className="text-navy">{formats.peer.when}:</strong> {formats.peer.summary}
          </p>
          <p className="mt-3">
            <strong className="text-navy">{formats.structured.when}:</strong> {formats.structured.summary}
          </p>
        </PageHeader>
      </div>

      <div className="container-page py-12 print:hidden">
        <p className="flex items-start gap-2.5 rounded-lg border border-ochre/25 bg-amber-50 px-4 py-3 text-sm text-charcoal">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-ochre" aria-hidden />
          <span>
            <strong>Note:</strong> {term.status} Venues will be confirmed by email and on this page.
          </span>
        </p>
        <SafeguardsCallout className="mt-6" />
        <TermCard />
      </div>

      <PrintTermCard />
    </>
  );
}
