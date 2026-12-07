/**
 * Mission copy and membership eligibility.
 * Text in `constitutionalObjects` and `aimAndPurpose` is verbatim; do not
 * edit without a constitutional amendment / Committee approval.
 */

export const constitutionalObjects =
  "The Club's objects are the support, development, improvement and promotion of thoughtful discussion, peer support, and open, inclusive and respectful dialogue for the religious and ex-religious alike in the University of Oxford insofar as such objects are charitable; and the income and property of the Club shall be applied solely to those objects.";

export const aimAndPurpose = {
  intro: [
    "The Oxford Ex-Religious Society exists to promote thoughtful discussion, peer support and open, inclusive and respectful dialogue for the religious and ex-religious alike across the University of Oxford. Stepping away from, or questioning, a religious upbringing or faith community can be an isolating experience, often accompanied by shifts in identity, family dynamics and social belonging. Our primary aim is to provide a welcoming, non-judgemental community where students who have left or are questioning a religious background can connect with peers who understand these experiences, alongside religious students and allies interested in constructive, good-faith conversation.",
    "In accordance with the University’s Code of Practice on Freedom of Speech and our society’s Code of Conduct, we encourage rigorous, intellectually honest exploration of religious ideas, doctrines, institutions and lived experiences whilst maintaining a strict distinction between critiquing ideas and respecting individuals. To ensure members feel comfortable speaking openly about their personal background, all peer discussions operate under clear expectations of mutual courtesy, privacy and confidentiality, with no tolerance for personal hostility, harassment or proselytising.",
    "To achieve these aims, the society will run a consistent weekly programme of one to two events throughout term, balancing informal peer support with structured intellectual engagement. Our events will generally adhere to the following structure:",
  ],
  programme: [
    {
      title: "Weekly informal peer discussions",
      body: "Our core recurring event is an informal, confidential discussion group exploring practical and personal themes associated with leaving or questioning religious life, such as navigating the loss of a religious community, handling judgement or tension with family and finding a renewed sense of purpose.",
    },
    {
      title: "Guest speakers and structured dialogues",
      body: "Alongside our informal discussions, we will host periodic structured sessions on selected weeks. These will include invited speakers, prominent individuals sharing personal reflections on leaving religion or navigating faith, as well as moderated, prompt-led discussions and informal debates examining philosophical, cultural and social questions surrounding religion and secularity.",
    },
  ],
  closing:
    "Through this combination of peer support and open dialogue, the Oxford Ex-Religious Society aims to enrich student welfare and intellectual life at Oxford. We plan to offer a grounded, respectful space where students from all backgrounds can reflect, listen and engage thoughtfully with one another.",
};

export const eligibility = {
  automatic: {
    title: "Automatically eligible",
    clause: "Constitution, Clauses 3–4",
    items: [
      "All matriculated student members of the University of Oxford",
      "Visiting Students of the University of Oxford",
    ],
  },
  discretionary: {
    title: "Eligible at Committee discretion",
    clause: "Constitution, Clauses 5–6",
    items: [
      "Students on University diploma and certificate courses",
      "Non-matriculated students of Permanent Private Halls (PPHs)",
      "Members of Ruskin College and Ripon College Cuddesdon",
      "Oxford Brookes University students and other external members, up to 20% of total membership",
    ],
  },
};
