/**
 * Term Card data.
 *
 * MAINTAINER NOTE: updating for a new term:
 *   1. Set `term.name` and `term.firstSunday` (Sunday of 1st Week, from
 *      https://www.ox.ac.uk/about/facts-and-figures/dates-of-term).
 *   2. Replace the `weeks` array. Dates are calculated automatically from
 *      the week number and day, so you only need to edit titles/descriptions.
 *   3. Set venues once college rooms are confirmed (leave `null` for "TBC").
 */

export type EventDay = "Tuesday" | "Thursday";

/** Filter categories used by the term card pills. */
export type EventCategory = "peer" | "structured";

export interface TermEvent {
  id: string;
  week: number;
  day: EventDay;
  category: EventCategory;
  /** Short format label, e.g. "Peer Discussion", "Speaker Q&A". */
  format: string;
  title: string;
  description: string;
  /** 24h local (Europe/London) times, "HH:MM". */
  start: string;
  end: string;
  venue: string | null;
  /** Extra notes shown in expanded details, after the format's "what to expect". */
  notes?: string[];
  /** Replaces the format's default "what to expect" list (e.g. for the AGM). */
  whatToExpect?: string[];
}

export interface TermWeek {
  week: number;
  tuesday: TermEvent;
  /** Either a Thursday event, or a short note explaining why there is none. */
  thursday: TermEvent | { none: string };
}

export const term = {
  name: "Hilary Term 2027",
  /** Heading used on the printed card. */
  cardTitle: "2027 Hilary Term Card",
  /** Sunday of 1st Week (Full Term begins). Verify against the official dates of term. */
  firstSunday: "2027-01-17",
  status: "Proposed schedule subject to Proctors' registration approval and college room bookings.",
};

export const formats = {
  peer: {
    label: "Weekly Informal Discussions",
    filterLabel: "Informal Discussions (Tuesdays)",
    when: "Every Tuesday, 6:00–7:30 PM",
    columnLabel: "Informal Discussion",
    summary:
      "Informal, small-group and confidential conversations exploring practical and personal themes associated with leaving or questioning religious life.",
    whatToExpect: [
      "Small, facilitated groups with an optional opening prompt, and nobody is ever asked to share.",
      "Come for part of the session, listen quietly or join in; all are equally welcome.",
      "Everything said in the room stays in the room.",
    ],
  },
  structured: {
    label: "Structured Events",
    filterLabel: "Structured Events (Thursdays)",
    when: "Selected Thursdays, 7:00–8:00 PM",
    columnLabel: "Structured Event",
    summary:
      "Invited speaker Q&As and moderated, prompt-led dialogues, held on selected weeks.",
    whatToExpect: [
      "A structured session led by an invited speaker or a committee moderator.",
      "Questions and challenge are welcome: critique ideas, respect individuals.",
      "Speakers are briefed on the Code of Conduct; Q&A is moderated by the committee.",
    ],
  },
} as const;

const TUE = { start: "18:00", end: "19:30" };
const THU = { start: "19:00", end: "20:00" };
const NO_THURSDAY = "N/A: no structured event this week.";

export const weeks: TermWeek[] = [
  {
    week: 1,
    tuesday: {
      id: "hil27-w1-tue",
      week: 1,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Welcome Social & Open Discussion",
      description:
        "Informal introductions, society overview for the term, sharing what the members hope to achieve with the society this term.",
      ...TUE,
      venue: null,
      notes: ["A relaxed first session, ideal if you are new and unsure what to expect."],
    },
    thursday: { none: NO_THURSDAY },
  },
  {
    week: 2,
    tuesday: {
      id: "hil27-w2-tue",
      week: 2,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Loss of Community & Belonging",
      description:
        "Discussing the navigation of the social gap left behind when leaving a religious community.",
      ...TUE,
      venue: null,
    },
    thursday: {
      id: "hil27-w2-thu",
      week: 2,
      day: "Thursday",
      category: "structured",
      format: "Prompt-Led Dialogue",
      title: "“Can secular communities replicate the social cohesion of religion?”",
      description: "A structured, prompt-led group dialogue.",
      ...THU,
      venue: null,
    },
  },
  {
    week: 3,
    tuesday: {
      id: "hil27-w3-tue",
      week: 3,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Family Expectations & Judgement",
      description:
        "Discussing managing difficult conversations, boundaries and differing beliefs with loved ones.",
      ...TUE,
      venue: null,
    },
    thursday: { none: NO_THURSDAY },
  },
  {
    week: 4,
    tuesday: {
      id: "hil27-w4-tue",
      week: 4,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Morality & Purpose",
      description: "Discussing finding personal meaning, ethics and structure outside of religion.",
      ...TUE,
      venue: null,
    },
    thursday: {
      id: "hil27-w4-thu",
      week: 4,
      day: "Thursday",
      category: "structured",
      format: "Speaker Q&A",
      title: "Personal Reflections on Leaving Religion",
      description:
        "An invited speaker will share their journey leaving a religious background, followed by a Q&A.",
      ...THU,
      venue: null,
    },
  },
  {
    week: 5,
    tuesday: {
      id: "hil27-w5-tue",
      week: 5,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Cultural Identity",
      description:
        "Discussing separating cultural heritage and traditions from religious belief (followed by a short welfare session).",
      ...TUE,
      venue: null,
    },
    thursday: { none: NO_THURSDAY },
  },
  {
    week: 6,
    tuesday: {
      id: "hil27-w6-tue",
      week: 6,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Questioning, Doubt & Transition",
      description:
        "Discussing the exploration of psychological and emotional stages of deconstructing and changing religious worldviews.",
      ...TUE,
      venue: null,
    },
    thursday: {
      id: "hil27-w6-thu",
      week: 6,
      day: "Thursday",
      category: "structured",
      format: "Prompt-Led Discussion",
      title: "“Where should the line sit between respecting belief and critiquing ideas?”",
      description: "Prompt-led discussion.",
      ...THU,
      venue: null,
    },
  },
  {
    week: 7,
    tuesday: {
      id: "hil27-w7-tue",
      week: 7,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "Navigating Relationships & Friendships",
      description:
        "Discussing values, dating and building support networks after leaving a religious background.",
      ...TUE,
      venue: null,
    },
    thursday: {
      id: "hil27-w7-thu",
      week: 7,
      day: "Thursday",
      category: "structured",
      format: "General Meeting",
      title: "Annual General Meeting (AGM)",
      description:
        "The society's Hilary Term AGM, open to all members.",
      ...THU,
      venue: null,
      whatToExpect: [
        "Receive the annual reports and accounts, and review compliance and complaints reports.",
        "Elect Committee Officers and the Senior Member. Any member may stand or nominate.",
        "Formal notice will be circulated by the Secretary at least 14 days in advance. Quorum: 10 members, including at least 3 Committee members.",
      ],
    },
  },
  {
    week: 8,
    tuesday: {
      id: "hil27-w8-tue",
      week: 8,
      day: "Tuesday",
      category: "peer",
      format: "Informal Discussion",
      title: "End of Term Reflection",
      description:
        "Informal gathering and member feedback to inform the topics and speakers for Trinity term.",
      ...TUE,
      venue: null,
    },
    thursday: { none: NO_THURSDAY },
  },
];

/** All scheduled events, in chronological order. */
export const allEvents: TermEvent[] = weeks.flatMap((w) =>
  "none" in w.thursday ? [w.tuesday] : [w.tuesday, w.thursday],
);

export function isEvent(x: TermWeek["thursday"]): x is TermEvent {
  return !("none" in x);
}
