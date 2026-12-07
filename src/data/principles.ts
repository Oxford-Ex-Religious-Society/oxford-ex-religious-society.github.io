import type { LucideIcon } from "lucide-react";
import { LockKeyhole, MessagesSquare, Users } from "lucide-react";

export interface Principle {
  title: string;
  body: string;
  icon: LucideIcon;
  href: string;
}

export const principles: Principle[] = [
  {
    title: "Confidentiality & Privacy",
    body: "Personal stories and identities shared at events remain strictly confidential. There is zero photography or recording without explicit prior consent.",
    icon: LockKeyhole,
    href: "/about/#documents",
  },
  {
    title: "Open Dialogue & Free Speech",
    body: "Grounded in the University's Code of Practice on Freedom of Speech, critiquing ideas and institutions respectfully while protecting individuals from hostility or proselytising.",
    icon: MessagesSquare,
    href: "/about/#aim",
  },
  {
    title: "Inclusive Community",
    body: "Welcoming ex-religious, questioning and religious students, as well as allies, across all Oxford colleges and halls.",
    icon: Users,
    href: "/about/#membership",
  },
];
