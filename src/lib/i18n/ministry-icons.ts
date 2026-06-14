import { Baby, BookOpen, Hand, HeartHandshake, Music, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { MinistryId } from "./types";

export const ministryIcons: Record<MinistryId, LucideIcon> = {
  worship: Music,
  children: Baby,
  youth: Users,
  bible: BookOpen,
  prayer: Hand,
  community: HeartHandshake,
};
