import { prisma } from "@/shared/db/prisma";
import { getEventBySlug } from "./event.service";
import {
  generateSignedPassToken,
  verifySignedPassToken,
  PassPayload,
} from "./event-pass-crypto.service";
import {
  EventRegistrationRecord,
  EventRegistrationInput,
  RegistrationTier,
} from "../types/event-registration.types";

// In-memory fallback repository for resilient offline operation
const FALLBACK_REGISTRATIONS = new Map<string, EventRegistrationRecord>();

// Seed sample pass 1 for dev & demo
const SAMPLE_PASS_PAYLOAD_1: PassPayload = {
  registrationId: "reg-demo-01",
  eventId: "evt-01",
  eventSlug: "annual-believers-faith-convention-2026",
  attendeeName: "John Doe",
  attendeeEmail: "member@nrabc.org",
  tier: "VIP_PARTNER",
  ticketReference: "REG-2026-VIP-8492",
  issuedAt: Date.now() - 86400000,
};
const SAMPLE_TOKEN_1 = generateSignedPassToken(SAMPLE_PASS_PAYLOAD_1);

FALLBACK_REGISTRATIONS.set(SAMPLE_TOKEN_1, {
  id: "reg-demo-01",
  eventId: "evt-01",
  eventTitle: "Annual Believers Faith Convention 2026",
  eventSlug: "annual-believers-faith-convention-2026",
  eventDateFormatted: "November 12 - 15, 2026",
  eventTimeString: "5:00 PM Daily",
  eventVenue: "Main Sanctuary & Faith Dome, NRABC Campus",
  eventAddress: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
  attendeeName: "John Doe",
  attendeeEmail: "member@nrabc.org",
  attendeePhone: "+234 802 345 6789",
  ticketTier: "VIP_PARTNER",
  ticketReference: "REG-2026-VIP-8492",
  passToken: SAMPLE_TOKEN_1,
  hasChildCare: true,
  childCareCount: 1,
  specialNotes: "First row seating requested for ministry prayer team",
  checkedIn: false,
  gateAssignment: "Gate A - VIP & Ministers Foyer",
  seatZone: "Reserved Front Row - Section Gold 2",
  createdAt: new Date(Date.now() - 86400000).toISOString(),
});

// Seed sample pass 2 for dev & demo
const SAMPLE_PASS_PAYLOAD_2: PassPayload = {
  registrationId: "reg-demo-02",
  eventId: "evt-02",
  eventSlug: "kingdom-couples-marriage-retreat-2026",
  attendeeName: "David & Grace Emmanuel",
  attendeeEmail: "pastor@nrabc.org",
  tier: "VIP_PARTNER",
  ticketReference: "REG-2026-BANQ-1104",
  issuedAt: Date.now() - 172800000,
};
const SAMPLE_TOKEN_2 = generateSignedPassToken(SAMPLE_PASS_PAYLOAD_2);

FALLBACK_REGISTRATIONS.set(SAMPLE_TOKEN_2, {
  id: "reg-demo-02",
  eventId: "evt-02",
  eventTitle: "Kingdom Couples Marriage Enrichment Banquet",
  eventSlug: "kingdom-couples-marriage-retreat-2026",
  eventDateFormatted: "December 05, 2026",
  eventTimeString: "6:00 PM WAT",
  eventVenue: "Grand Banquet Hall, NRABC Campus",
  eventAddress: "Plot 10 Sanctuary Boulevard, Victoria Island, Lagos",
  attendeeName: "David & Grace Emmanuel",
  attendeeEmail: "pastor@nrabc.org",
  attendeePhone: "+234 803 123 4567",
  ticketTier: "VIP_PARTNER",
  ticketReference: "REG-2026-BANQ-1104",
  passToken: SAMPLE_TOKEN_2,
  hasChildCare: true,
  childCareCount: 2,
  specialNotes: "Couple Table 01 - Keynote Table",
  checkedIn: true,
  checkedInAt: new Date(Date.now() - 3600000).toISOString(),
  gateAssignment: "Gate VIP - Grand Banquet Hall Entrance",
  seatZone: "Reserved Table 01",
  createdAt: new Date(Date.now() - 172800000).toISOString(),
});

// Seed sample pass 3 (General Delegate)
const SAMPLE_PASS_PAYLOAD_3: PassPayload = {
  registrationId: "reg-demo-03",
  eventId: "evt-01",
  eventSlug: "annual-believers-faith-convention-2026",
  attendeeName: "Brother Samuel Adeleke",
  attendeeEmail: "samuel.adeleke@gmail.com",
  tier: "FREE_DELEGATE",
  ticketReference: "REG-2026-DEL-3312",
  issuedAt: Date.now() - 43200000,
};
const SAMPLE_TOKEN_3 = generateSignedPassToken(SAMPLE_PASS_PAYLOAD_3);

FALLBACK_REGISTRATIONS.set(SAMPLE_TOKEN_3, {
  id: "reg-demo-03",
  eventId: "evt-01",
  eventTitle: "Annual Believers Faith Convention 2026",
  eventSlug: "annual-believers-faith-convention-2026",
  eventDateFormatted: "November 12 - 15, 2026",
  eventTimeString: "5:00 PM Daily",
  eventVenue: "Main Sanctuary & Faith Dome, NRABC Campus",
  attendeeName: "Brother Samuel Adeleke",
  attendeeEmail: "samuel.adeleke@gmail.com",
  attendeePhone: "+234 809 111 2233",
  ticketTier: "FREE_DELEGATE",
  ticketReference: "REG-2026-DEL-3312",
  passToken: SAMPLE_TOKEN_3,
  hasChildCare: false,
  childCareCount: 0,
  checkedIn: false,
  gateAssignment: "Gate B & C - Main Sanctuary Entrance",
  seatZone: "General Floor - Main Auditorium",
  createdAt: new Date(Date.now() - 43200000).toISOString(),
});

// Seed sample pass 4 (Leadership / Minister Pass)
const SAMPLE_PASS_PAYLOAD_4: PassPayload = {
  registrationId: "reg-demo-04",
  eventId: "evt-01",
  eventSlug: "annual-believers-faith-convention-2026",
  attendeeName: "Pastor Deborah Okoro",
  attendeeEmail: "pastor.deborah@nrabc.org",
  tier: "MINISTER_PASS",
  ticketReference: "REG-2026-MIN-5821",
  issuedAt: Date.now() - 259200000,
};
const SAMPLE_TOKEN_4 = generateSignedPassToken(SAMPLE_PASS_PAYLOAD_4);

FALLBACK_REGISTRATIONS.set(SAMPLE_TOKEN_4, {
  id: "reg-demo-04",
  eventId: "evt-01",
  eventTitle: "Annual Believers Faith Convention 2026",
  eventSlug: "annual-believers-faith-convention-2026",
  eventDateFormatted: "November 12 - 15, 2026",
  eventTimeString: "5:00 PM Daily",
  eventVenue: "Main Sanctuary & Faith Dome, NRABC Campus",
  attendeeName: "Pastor Deborah Okoro",
  attendeeEmail: "pastor.deborah@nrabc.org",
  attendeePhone: "+234 805 444 7788",
  ticketTier: "MINISTER_PASS",
  ticketReference: "REG-2026-MIN-5821",
  passToken: SAMPLE_TOKEN_4,
  hasChildCare: true,
  childCareCount: 1,
  checkedIn: false,
  gateAssignment: "Gate A - Ministers Red Carpet Wing",
  seatZone: "Presbytery & Leadership Seating",
  createdAt: new Date(Date.now() - 259200000).toISOString(),
});

// Seed sample pass 5 (Youth Pass)
const SAMPLE_PASS_PAYLOAD_5: PassPayload = {
  registrationId: "reg-demo-05",
  eventId: "evt-01",
  eventSlug: "annual-believers-faith-convention-2026",
  attendeeName: "Brother Joshua Eze",
  attendeeEmail: "joshua.eze@campusfaith.ng",
  tier: "YOUTH_PASS",
  ticketReference: "REG-2026-YTH-7109",
  issuedAt: Date.now() - 129600000,
};
const SAMPLE_TOKEN_5 = generateSignedPassToken(SAMPLE_PASS_PAYLOAD_5);

FALLBACK_REGISTRATIONS.set(SAMPLE_TOKEN_5, {
  id: "reg-demo-05",
  eventId: "evt-01",
  eventTitle: "Annual Believers Faith Convention 2026",
  eventSlug: "annual-believers-faith-convention-2026",
  eventDateFormatted: "November 12 - 15, 2026",
  eventTimeString: "5:00 PM Daily",
  eventVenue: "Main Sanctuary & Faith Dome, NRABC Campus",
  attendeeName: "Brother Joshua Eze",
  attendeeEmail: "joshua.eze@campusfaith.ng",
  attendeePhone: "+234 812 999 8877",
  ticketTier: "YOUTH_PASS",
  ticketReference: "REG-2026-YTH-7109",
  passToken: SAMPLE_TOKEN_5,
  hasChildCare: false,
  childCareCount: 0,
  checkedIn: false,
  gateAssignment: "Youth Discovery Center Gate 4",
  seatZone: "IGNITE Youth Arena",
  createdAt: new Date(Date.now() - 129600000).toISOString(),
});

/**
 * Creates a new event registration, generates an HMAC signed pass token,
 * and records capacity increment.
 */
export async function createEventRegistration(
  input: EventRegistrationInput
): Promise<{ success: boolean; registration?: EventRegistrationRecord; error?: string }> {
  try {
    const event = await getEventBySlug(input.eventSlug);
    if (!event) {
      return { success: false, error: "Event gathering not found." };
    }

    if (event.seatsRemaining <= 0) {
      return { success: false, error: "Sorry, this gathering has reached maximum capacity." };
    }

    // Determine short tier code for human-friendly reference
    let tierCode = "DEL";
    if (input.tier === "VIP_PARTNER") tierCode = "VIP";
    else if (input.tier === "MINISTER_PASS") tierCode = "MIN";
    else if (input.tier === "YOUTH_PASS") tierCode = "YTH";

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const ticketRef = `REG-2026-${tierCode}-${randomSuffix}`;
    const regId = `reg-${Date.now()}-${randomSuffix}`;

    // Gate Assignment logic based on tier
    let gateAssignment = "Gate B & C - Main Sanctuary Entrance";
    let seatZone = "General Seating - Main Auditorium";
    if (input.tier === "VIP_PARTNER") {
      gateAssignment = "Gate A - VIP & Ministers Foyer";
      seatZone = "Reserved Front Orchestra - Section Gold";
    } else if (input.tier === "MINISTER_PASS") {
      gateAssignment = "Gate A - Ministers Red Carpet Wing";
      seatZone = "Presbytery & Leadership Seating";
    } else if (input.tier === "YOUTH_PASS") {
      gateAssignment = "Youth Discovery Center Gate 4";
      seatZone = "IGNITE Youth Arena";
    }

    // Cryptographically sign pass payload
    const payload: PassPayload = {
      registrationId: regId,
      eventId: event.id,
      eventSlug: event.slug,
      attendeeName: input.fullName.trim(),
      attendeeEmail: input.email.trim().toLowerCase(),
      tier: input.tier,
      ticketReference: ticketRef,
      issuedAt: Date.now(),
    };
    const passToken = generateSignedPassToken(payload);

    const record: EventRegistrationRecord = {
      id: regId,
      eventId: event.id,
      eventTitle: event.title,
      eventSlug: event.slug,
      eventDateFormatted: event.dateFormatted,
      eventTimeString: event.timeString,
      eventVenue: event.venue,
      eventAddress: event.address,
      attendeeName: input.fullName.trim(),
      attendeeEmail: input.email.trim().toLowerCase(),
      attendeePhone: input.phone.trim(),
      ticketTier: input.tier,
      ticketReference: ticketRef,
      passToken,
      hasChildCare: event.hasChildCare && Boolean(input.childCareCount && input.childCareCount > 0),
      childCareCount: input.childCareCount || 0,
      specialNotes: input.specialNotes?.trim(),
      checkedIn: false,
      gateAssignment,
      seatZone,
      createdAt: new Date().toISOString(),
    };

    // Attempt Prisma database write
    try {
      await prisma.$transaction([
        prisma.eventRegistration.create({
          data: {
            id: regId,
            eventId: event.id,
            attendeeName: input.fullName.trim(),
            attendeeEmail: input.email.trim().toLowerCase(),
            attendeePhone: input.phone.trim(),
            tier: input.tier as any,
            ticketRef,
            qrToken: passToken,
            isCheckedIn: false,
            notes: input.specialNotes?.trim(),
          },
        }),
        prisma.event.update({
          where: { id: event.id },
          data: { registeredCount: { increment: 1 } },
        }),
      ]);
    } catch (dbErr) {
      // In-memory fallback
      FALLBACK_REGISTRATIONS.set(passToken, record);
    }

    // Always keep fallback map populated for instant token lookup
    FALLBACK_REGISTRATIONS.set(passToken, record);

    return { success: true, registration: record };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to process event registration.",
    };
  }
}

/**
 * Retrieves registration details by validating the HMAC signed pass token.
 */
export async function getRegistrationByPassToken(
  token: string
): Promise<EventRegistrationRecord | null> {
  const verified = verifySignedPassToken(token);
  if (!verified) {
    return null;
  }

  // Check fallback cache first for instant retrieval
  if (FALLBACK_REGISTRATIONS.has(token)) {
    return FALLBACK_REGISTRATIONS.get(token)!;
  }

  // Attempt database query
  try {
    const dbReg = await prisma.eventRegistration.findUnique({
      where: { qrToken: token },
      include: { event: true },
    });

    if (dbReg) {
      let gate = "Gate B & C - Main Sanctuary Entrance";
      if (dbReg.tier === "VIP_PARTNER") gate = "Gate A - VIP & Ministers Foyer";
      else if (dbReg.tier === "MINISTER_PASS") gate = "Gate A - Ministers Red Carpet Wing";

      const record: EventRegistrationRecord = {
        id: dbReg.id,
        eventId: dbReg.eventId,
        eventTitle: dbReg.event.title,
        eventSlug: dbReg.event.slug,
        eventDateFormatted: new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(dbReg.event.startDate),
        eventTimeString: dbReg.event.timeString,
        eventVenue: dbReg.event.venue,
        eventAddress: dbReg.event.address || undefined,
        attendeeName: dbReg.attendeeName,
        attendeeEmail: dbReg.attendeeEmail,
        attendeePhone: dbReg.attendeePhone || "",
        ticketTier: dbReg.tier as RegistrationTier,
        ticketReference: dbReg.ticketRef,
        passToken: dbReg.qrToken,
        hasChildCare: false,
        childCareCount: 0,
        specialNotes: dbReg.notes || undefined,
        checkedIn: dbReg.isCheckedIn,
        checkedInAt: dbReg.checkedInAt?.toISOString(),
        gateAssignment: gate,
        createdAt: dbReg.createdAt.toISOString(),
      };

      FALLBACK_REGISTRATIONS.set(token, record);
      return record;
    }
  } catch (err) {
    // Database offline; fallback handles it
  }

  // Fallback synthetic reconstruction from verified payload if needed
  const event = await getEventBySlug(verified.eventSlug);
  if (event) {
    const record: EventRegistrationRecord = {
      id: verified.registrationId,
      eventId: event.id,
      eventTitle: event.title,
      eventSlug: event.slug,
      eventDateFormatted: event.dateFormatted,
      eventTimeString: event.timeString,
      eventVenue: event.venue,
      eventAddress: event.address,
      attendeeName: verified.attendeeName,
      attendeeEmail: verified.attendeeEmail,
      attendeePhone: "+234 800 000 0000",
      ticketTier: verified.tier as RegistrationTier,
      ticketReference: verified.ticketReference,
      passToken: token,
      hasChildCare: false,
      childCareCount: 0,
      checkedIn: false,
      gateAssignment:
        verified.tier === "VIP_PARTNER"
          ? "Gate A - VIP & Ministers Foyer"
          : "Gate B & C - Main Sanctuary Entrance",
      createdAt: new Date(verified.issuedAt).toISOString(),
    };
    FALLBACK_REGISTRATIONS.set(token, record);
    return record;
  }

  return null;
}

/**
 * Searches registration by ticket reference or pass token for check-in scanners.
 */
export async function getRegistrationByReference(
  refOrToken: string
): Promise<EventRegistrationRecord | null> {
  // If it's a signed token with dot
  if (refOrToken.includes(".")) {
    return getRegistrationByPassToken(refOrToken);
  }

  const cleanRef = refOrToken.trim().toUpperCase();

  // Check fallback store
  for (const reg of FALLBACK_REGISTRATIONS.values()) {
    if (reg.ticketReference.toUpperCase() === cleanRef) {
      return reg;
    }
  }

  // Try DB
  try {
    const dbReg = await prisma.eventRegistration.findUnique({
      where: { ticketRef: cleanRef },
      include: { event: true },
    });

    if (dbReg) {
      return getRegistrationByPassToken(dbReg.qrToken);
    }
  } catch (err) {}

  return null;
}

/**
 * Checks in an attendee, marking the pass as used and preventing duplicate admittance.
 */
export async function checkInAttendee(
  tokenOrRef: string
): Promise<{ success: boolean; alreadyCheckedIn?: boolean; registration?: EventRegistrationRecord; error?: string }> {
  const reg = await getRegistrationByReference(tokenOrRef);
  if (!reg) {
    return { success: false, error: "Invalid pass: No matching registration record found." };
  }

  if (reg.checkedIn) {
    return {
      success: false,
      alreadyCheckedIn: true,
      registration: reg,
      error: `Pass already admitted at ${new Date(reg.checkedInAt || Date.now()).toLocaleTimeString()}`,
    };
  }

  // Mark checked in
  reg.checkedIn = true;
  reg.checkedInAt = new Date().toISOString();
  FALLBACK_REGISTRATIONS.set(reg.passToken, reg);

  try {
    await prisma.eventRegistration.update({
      where: { id: reg.id },
      data: {
        isCheckedIn: true,
        checkedInAt: new Date(),
      },
    });
  } catch (err) {}

  return { success: true, registration: reg };
}

/**
 * Reverts an attendee's check-in status (undo accidental scan).
 */
export async function undoCheckInAttendee(
  tokenOrRef: string
): Promise<{ success: boolean; registration?: EventRegistrationRecord; error?: string }> {
  const reg = await getRegistrationByReference(tokenOrRef);
  if (!reg) {
    return { success: false, error: "Registration not found." };
  }

  reg.checkedIn = false;
  reg.checkedInAt = undefined;
  FALLBACK_REGISTRATIONS.set(reg.passToken, reg);

  try {
    await prisma.eventRegistration.update({
      where: { id: reg.id },
      data: {
        isCheckedIn: false,
        checkedInAt: null,
      },
    });
  } catch (err) {}

  return { success: true, registration: reg };
}

/**
 * Returns live check-in attendance stats for an event gathering.
 */
export async function getEventAttendanceStats(eventSlug: string): Promise<{
  totalRegistered: number;
  admittedCount: number;
  remainingCount: number;
  admittedPercent: number;
  gateBreakdown: Record<string, { registered: number; admitted: number }>;
  recentCheckIns: EventRegistrationRecord[];
}> {
  // Aggregate from fallback memory store
  const registrationsForEvent = Array.from(FALLBACK_REGISTRATIONS.values()).filter(
    (r) => r.eventSlug === eventSlug
  );

  const totalRegistered = registrationsForEvent.length;
  const admitted = registrationsForEvent.filter((r) => r.checkedIn);
  const admittedCount = admitted.length;
  const remainingCount = Math.max(0, totalRegistered - admittedCount);
  const admittedPercent =
    totalRegistered > 0 ? Math.round((admittedCount / totalRegistered) * 100) : 0;

  const gateBreakdown: Record<string, { registered: number; admitted: number }> = {};
  for (const reg of registrationsForEvent) {
    const gate = reg.gateAssignment || "Main Gate";
    if (!gateBreakdown[gate]) {
      gateBreakdown[gate] = { registered: 0, admitted: 0 };
    }
    gateBreakdown[gate].registered++;
    if (reg.checkedIn) {
      gateBreakdown[gate].admitted++;
    }
  }

  // Sort recent check-ins by checkedInAt desc
  const recentCheckIns = admitted
    .sort((a, b) => {
      const timeA = a.checkedInAt ? new Date(a.checkedInAt).getTime() : 0;
      const timeB = b.checkedInAt ? new Date(b.checkedInAt).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, 10);

  return {
    totalRegistered,
    admittedCount,
    remainingCount,
    admittedPercent,
    gateBreakdown,
    recentCheckIns,
  };
}

/**
 * Searches attendees for manual lookup fallback by name, email, or ticketRef.
 */
export async function searchEventAttendees(
  eventSlug: string,
  query: string,
  filter: "ALL" | "CHECKED_IN" | "UNCHECKED" = "ALL"
): Promise<EventRegistrationRecord[]> {
  const q = query.trim().toLowerCase();
  const list = Array.from(FALLBACK_REGISTRATIONS.values()).filter(
    (r) => r.eventSlug === eventSlug
  );

  return list.filter((r) => {
    // Filter status
    if (filter === "CHECKED_IN" && !r.checkedIn) return false;
    if (filter === "UNCHECKED" && r.checkedIn) return false;

    // Filter query
    if (!q) return true;
    return (
      r.attendeeName.toLowerCase().includes(q) ||
      r.attendeeEmail.toLowerCase().includes(q) ||
      r.ticketReference.toLowerCase().includes(q) ||
      r.ticketTier.toLowerCase().includes(q)
    );
  });
}

/**
 * Returns demo pass tokens for quick usher testing
 */
export function getSamplePassTokens(): {
  label: string;
  token: string;
  ref: string;
  isAlreadyCheckedIn?: boolean;
}[] {
  return [
    {
      label: "Faith Convention (VIP Pass - John Doe) [UNCHECKED]",
      token: SAMPLE_TOKEN_1,
      ref: "REG-2026-VIP-8492",
      isAlreadyCheckedIn: false,
    },
    {
      label: "Faith Convention (Minister Pass - Pastor Deborah) [UNCHECKED]",
      token: SAMPLE_TOKEN_4,
      ref: "REG-2026-MIN-5821",
      isAlreadyCheckedIn: false,
    },
    {
      label: "Faith Convention (General Delegate - Bro Samuel) [UNCHECKED]",
      token: SAMPLE_TOKEN_3,
      ref: "REG-2026-DEL-3312",
      isAlreadyCheckedIn: false,
    },
    {
      label: "Faith Convention (Youth Delegate - Bro Joshua) [UNCHECKED]",
      token: SAMPLE_TOKEN_5,
      ref: "REG-2026-YTH-7109",
      isAlreadyCheckedIn: false,
    },
    {
      label: "Couples Banquet (VIP Table - Pastor David) [ALREADY CHECKED IN]",
      token: SAMPLE_TOKEN_2,
      ref: "REG-2026-BANQ-1104",
      isAlreadyCheckedIn: true,
    },
  ];
}
