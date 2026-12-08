import Link from "next/link";
import { committee } from "@/data/committee";
import { documentHref, documents } from "@/data/documents";
import { joinNavItem, navigation, site, universityLinks } from "@/data/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  const officers = committee.filter((m) => m.kind === "office-holder" && m.name && m.email);

  return (
    <footer role="contentinfo" className="mt-24 bg-brand-deep text-white/85 dark:border-t dark:border-white/10">
      <div className="container-page grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10 ring-1 ring-white/20 rounded-[10px]" />
            <p className="font-serif text-xl text-white">{site.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">{site.tagline}</p>
          <p className="mt-6 max-w-sm text-xs leading-5 text-white/60">
            A student society registering with the University of Oxford Proctors&apos; Office. The society is not part
            of the University, and the University is not responsible for its activities or the content of this site.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-amber">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...navigation, joinNavItem].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-amber">Contact & documents</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {officers.map((m) => (
              <li key={m.role}>
                <span className="text-white/60">{m.role}: </span>
                <a href={`mailto:${m.email}`} className="break-all hover:text-white hover:underline underline-offset-4">
                  {m.email}
                </a>
              </li>
            ))}
            <li className="pt-2">
              {documents.map((doc, i) => (
                <span key={doc.id}>
                  {i > 0 && " · "}
                  <a href={documentHref(doc)} download className="hover:text-white hover:underline underline-offset-4">
                    {doc.title}
                  </a>
                </span>
              ))}
            </li>
            <li>
              <a href={universityLinks.welfare.href} className="hover:text-white hover:underline underline-offset-4">
                {universityLinks.welfare.label} ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>No cookies, analytics or tracking are used on this site.</p>
        </div>
      </div>
    </footer>
  );
}
