/**
 * Join / Register Interest form configuration.
 *
 * MAINTAINER NOTE: connecting the form:
 * The site is static, so submissions must go to an external endpoint.
 * Set NEXT_PUBLIC_JOIN_FORM_ENDPOINT at build time to a URL that accepts a
 * JSON POST (e.g. a Formspree/Basin form, or a University-approved
 * Microsoft Forms / Power Automate flow). When unset, the form runs in
 * demo mode: it validates and shows the confirmation screen but sends nothing.
 */

export const joinFormEndpoint = process.env.NEXT_PUBLIC_JOIN_FORM_ENDPOINT ?? "";

export const studentStatuses = [
  "Undergraduate",
  "Postgraduate Taught",
  "Postgraduate Research / DPhil",
  "Visiting Student",
  "Other Eligible Affiliation",
] as const;

export const relationshipOptions = [
  "Ex-religious",
  "Questioning / Navigating faith",
  "Religious",
  "Ally / Interested in dialogue",
  "Prefer not to say",
] as const;

export const formatOptions = [
  "Weekly informal peer discussions",
  "Guest speaker Q&As",
  "Moderated prompt-led discussions / informal debates",
  "Low-key college socials",
] as const;

export const colleges = [
  "Balliol College",
  "Blackfriars Hall",
  "Brasenose College",
  "Campion Hall",
  "Christ Church",
  "Corpus Christi College",
  "Exeter College",
  "Green Templeton College",
  "Harris Manchester College",
  "Hertford College",
  "Jesus College",
  "Keble College",
  "Kellogg College",
  "Lady Margaret Hall",
  "Linacre College",
  "Lincoln College",
  "Magdalen College",
  "Mansfield College",
  "Merton College",
  "New College",
  "Nuffield College",
  "Oriel College",
  "Pembroke College",
  "The Queen's College",
  "Regent's Park College",
  "Reuben College",
  "St Anne's College",
  "St Antony's College",
  "St Catherine's College",
  "St Cross College",
  "St Edmund Hall",
  "St Hilda's College",
  "St Hugh's College",
  "St John's College",
  "St Peter's College",
  "St Stephen's House",
  "Somerville College",
  "Trinity College",
  "University College",
  "Wadham College",
  "Wolfson College",
  "Worcester College",
  "Wycliffe Hall",
] as const;

export const otherAffiliations = [
  "Ruskin College",
  "Ripon College Cuddesdon",
  "Oxford Brookes University",
  "Other (please specify)",
] as const;
