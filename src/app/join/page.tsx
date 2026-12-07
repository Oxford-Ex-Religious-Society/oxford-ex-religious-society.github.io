import type { Metadata } from "next";
import { JoinForm } from "@/components/join/JoinForm";
import { PageHeader } from "@/components/ui";
import { faq } from "@/data/faq";

export const metadata: Metadata = {
  title: "Join / Register Interest",
  description:
    "Register your interest in the Oxford Ex-Religious Society to receive termly event emails and AGM notices. Privacy-first and confidential.",
};

export default function JoinPage() {
  return (
    <>
      <PageHeader eyebrow="Join / Register Interest" title="Come as you are.">
        Whether you are ex-religious, questioning, religious or simply curious, register below to hear about our events.
        You can unsubscribe at any time.
      </PageHeader>

      <div className="container-page grid gap-14 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <JoinForm />
        </div>

        <aside aria-labelledby="faq" className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 id="faq" className="text-2xl">
              Frequently asked questions
            </h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faq.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      aria-hidden
                      className="mt-0.5 text-lg leading-none text-ochre transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-slate-body">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
