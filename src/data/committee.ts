/**
 * Committee directory. The About Us page shows the Office Holders' names and roles;
 * the Senior Member is kept here for the record but not displayed.
 *
 * Required by Clause 21(e) of the Standard Constitution of a Non-Sports Club.
 * MAINTAINER NOTE: Update after each AGM (held in Hilary Full Term).
 * Set `name: null` to show a "Vacant" card.
 */

export type CommitteeRole = "President" | "Secretary" | "Treasurer" | "Senior Member";

export interface CommitteeMember {
  role: CommitteeRole;
  name: string | null;
  affiliation: string | null;
  email: string | null;
  /** Office Holders are elected student officers; the Senior Member is a member of Congregation. */
  kind: "office-holder" | "senior-member";
  responsibilities: string[];
}

export const committee: CommitteeMember[] = [
  {
    role: "President",
    name: "Jayden O'Donnell",
    affiliation: "St John's College",
    email: "jayden.odonnell@sjc.ox.ac.uk",
    kind: "office-holder",
    responsibilities: [
      "Leads the society and chairs Committee and General Meetings",
      "Oversees the termly programme, speakers and venue relationships",
      "Point of contact for formal complaints (Stage 2) and partner societies",
    ],
  },
  {
    role: "Secretary",
    name: "Crystel Gerges",
    affiliation: "Regent's Park College",
    email: "crystel.gerges@regents.ox.ac.uk",
    kind: "office-holder",
    responsibilities: [
      "Maintains membership records and the mailing list",
      "Convenes the AGM and circulates notices and minutes",
      "Point of contact for formal complaints (Stage 2) and general enquiries",
    ],
  },
  {
    role: "Treasurer",
    name: "Isaac Wu",
    affiliation: "St Peter's College",
    email: "ho.wu@spc.ox.ac.uk",
    kind: "office-holder",
    responsibilities: [
      "Keeps the society's accounts and prepares annual financial statements",
      "Manages budgets for speakers, room bookings and socials",
      "Ensures any transaction over £1,000 has a formal Committee resolution",
    ],
  },
  {
    role: "Senior Member",
    name: "Dr Louise Nelstrop",
    affiliation: "Faculty of Theology and Religion",
    email: "louise.nelstrop@theology.ox.ac.uk",
    kind: "senior-member",
    responsibilities: [
      "Member of Congregation providing independent oversight of the society",
      "Receives complaints concerning the President, Secretary or Committee",
      "Hears Stage 3 appeals under the Complaints Procedure",
    ],
  },
];
