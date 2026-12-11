export type EventCategory =
  | "CONFERENCE"
  | "RETREAT"
  | "WORSHIP_NIGHT"
  | "SEMINAR"
  | "YOUTH"
  | "SPECIAL_SERVICE";

export type EventStatus = "DRAFT" | "PUBLISHED" | "SOLD_OUT" | "COMPLETED" | "CANCELLED";

export type RegistrationTier =
  | "FREE_DELEGATE"
  | "VIP_PARTNER"
  | "MINISTER_PASS"
  | "YOUTH_PASS";

export interface EventSpeaker {
  name: string;
  title: string;
  ministry: string;
  photoUrl?: string;
  bio: string;
}

export interface EventSession {
  time: string;
  title: string;
  speaker: string;
  room: string;
}

export interface EventDailySchedule {
  day: string; // e.g. "Day 1"
  date: string; // e.g. "Thursday, Nov 12"
  title: string; // e.g. "Opening Impartation & Word Explosion"
  sessions: EventSession[];
}

export interface EventTicketTier {
  tier: RegistrationTier;
  name: string;
  price: number;
  currency: string;
  description: string;
  perks: string[];
  availableSeats: number;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  theme?: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  startDate: string;
  endDate: string;
  dateFormatted: string;
  timeString: string;
  venue: string;
  address?: string;
  bannerUrl: string;
  capacity: number;
  registeredCount: number;
  seatsRemaining: number;
  percentFilled: number;
  hasChildCare: boolean;
  speakers: EventSpeaker[];
  schedule: EventDailySchedule[];
  tiers: EventTicketTier[];
}

export interface EventQueryParams {
  query?: string;
  category?: string;
  timeframe?: "all" | "this-month" | "upcoming";
}
