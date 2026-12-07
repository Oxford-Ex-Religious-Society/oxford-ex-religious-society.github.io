/**
 * Society documents listed on the About Us page (and linked from the home
 * page, footer and join form).
 *
 * MAINTAINER NOTE: To update a document, replace the file in
 * `public/documents/` (keep the same file name) and update `size` below.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface SocietyDocument {
  id: "constitution" | "code-of-conduct" | "complaints-procedure";
  title: string;
  description: string;
  file: string;
  /** Shown next to the link, e.g. "Word document, 45 KB". */
  size: string;
}

export const documents: SocietyDocument[] = [
  {
    id: "constitution",
    title: "Constitution",
    description: "The University's Standard Constitution of a Non-Sports Club, as adopted by the society.",
    file: "oxford-ex-religious-society-constitution.docx",
    size: "45 KB",
  },
  {
    id: "code-of-conduct",
    title: "Code of Conduct",
    description: "The standards of behaviour every member agrees to, and where to find support.",
    file: "oxford-ex-religious-society-code-of-conduct.docx",
    size: "35 KB",
  },
  {
    id: "complaints-procedure",
    title: "Complaints Procedure",
    description: "How to raise a concern or make a formal complaint, and how it will be handled.",
    file: "oxford-ex-religious-society-complaints-procedure.docx",
    size: "26 KB",
  },
];

export const documentHref = (doc: SocietyDocument) => `${basePath}/documents/${doc.file}`;

export const documentById = (id: SocietyDocument["id"]) => documents.find((d) => d.id === id)!;
