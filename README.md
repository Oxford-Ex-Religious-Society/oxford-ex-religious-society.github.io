# Oxford Ex-Religious Society: website

This is a static website built with Next.js (App Router), TypeScript and Tailwind CSS v4. It needs no server or database. `npm run build` writes a finished site to `out/`.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out locally
```

## Where to edit content (for maintainers)

All content lives in `src/data/`, so you shouldn't need to touch any components.

| What | File |
| --- | --- |
| Society name, current term, contact email, registration status | `src/data/site.ts` |
| Committee (update after each AGM) | `src/data/committee.ts` |
| Term card (dates, titles, venues) | `src/data/termCard.ts` |
| Constitution, Code of Conduct, Complaints Procedure (Word files) | `public/documents/`, listed in `src/data/documents.ts` |
| Mission and eligibility (verbatim constitutional text) | `src/data/about.ts` |
| FAQ (Join page) | `src/data/faq.ts` |
| Join form options (colleges, statuses) | `src/data/joinForm.ts` |

### Each new term
1. In `termCard.ts`, set `term.name` and `term.firstSunday` (the Sunday of 1st Week, from the official [dates of term](https://www.ox.ac.uk/about/facts-and-figures/dates-of-term)). Event dates are worked out from these automatically.
2. Replace the `weeks` array. Fill in `venue` as each room is confirmed. While it's `null`, the site shows "Venue TBC".
3. Update `currentTerm` in `site.ts`.

### Once the Proctors approve registration
- Set `registrationApproved: true` in `site.ts`.
- Add the approved Safety Policy to `public/documents/` and list it in `src/data/documents.ts`.

## Connecting the Join form
The form runs in **demo mode** until an endpoint is set. In demo mode it checks the fields and shows the confirmation screen, but sends nothing. To collect real submissions, set an endpoint that accepts a JSON `POST` at build time:

```bash
NEXT_PUBLIC_JOIN_FORM_ENDPOINT="https://formspree.io/f/xxxxxx" npm run build
```

Before collecting personal data, check that the service you choose is acceptable under University data-protection guidance.

## Deploying
- **University IT Services club hosting:** upload the contents of `out/`. Clean URLs (`/about/`) work because `trailingSlash` is on. If the site lives in a subfolder, build with `NEXT_PUBLIC_BASE_PATH=/subfolder`.
- **Vercel:** import the repository. Vercel detects the static export automatically.

Also set `site.url` in `src/data/site.ts` to the real public URL. It's used in metadata and in calendar (.ics) files.
