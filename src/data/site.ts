/**
 * Site-wide settings.
 *
 * MAINTAINER NOTE: This is the first file to check each term. Update the
 * current term, contact addresses and (once approved) the registration status.
 */

export const site = {
  name: "Oxford Ex-Religious Society",
  shortName: "Ox Ex-Religious",
  tagline: "Thoughtful discussion, peer support and respectful dialogue for the religious and ex-religious alike.",
  description:
    "The Oxford Ex-Religious Society offers a confidential, non-judgmental community for University of Oxford students who have left or are questioning a religious background, alongside religious students and allies interested in good-faith dialogue.",
  /** Public URL once hosting is confirmed (used for calendar UIDs and metadata). */
  url: "https://oxford-ex-religious-society.github.io",
  contactEmail: "crystel.gerges@regents.ox.ac.uk",
  currentTerm: "Hilary Term 2027",
  currentTermShort: "Hilary",
  /**
   * Registration status with the Proctors' Office. While `false`, the site
   * shows "newly registering" / "proposed schedule" notices.
   */
  registrationApproved: false,
} as const;

export type NavItem = { href: string; label: string };

export const navigation: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/term-card/", label: "Term Card" },
];

export const joinNavItem: NavItem = { href: "/join/", label: "Join" };

/** External welfare and University resources referenced across the site. */
export const universityLinks = {
  welfare: { label: "Student Welfare and Support Services", href: "https://www.ox.ac.uk/students/welfare" },
  harassment: {
    label: "Harassment Advisory Service",
    href: "https://www.ox.ac.uk/students/welfare/harassment",
  },
  freeSpeech: {
    label: "Code of Practice on Freedom of Speech",
    href: "https://compliance.admin.ox.ac.uk/freedom-of-speech",
  },
  clubs: { label: "Proctors' Office: Clubs", href: "https://www.proctors.ox.ac.uk/clubs/" },
  clubsEmail: "clubs@proctors.ox.ac.uk",
  dataProtection: {
    label: "University data protection guidance",
    href: "https://compliance.admin.ox.ac.uk/data-protection",
  },
} as const;
