export type RegistrationTier =
  | "FREE_DELEGATE"
  | "VIP_PARTNER"
  | "MINISTER_PASS"
  | "YOUTH_PASS";

export interface EventRegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  eventSlug: string;
  eventDateFormatted: string;
  eventTimeString: string;
  eventVenue: string;
  eventAddress?: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string;
  ticketTier: RegistrationTier;
  ticketReference: string;
  passToken: string;
  hasChildCare: boolean;
  childCareCount: number;
  specialNotes?: string;
  checkedIn: boolean;
  checkedInAt?: string;
  gateAssignment: string;
  seatZone?: string;
  createdAt: string;
}

export interface EventRegistrationInput {
  eventSlug: string;
  fullName: string;
  email: string;
  phone: string;
  tier: RegistrationTier;
  childCareCount?: number;
  specialNotes?: string;
}
