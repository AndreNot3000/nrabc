"use server";

import { revalidatePath } from "next/cache";
import {
  checkInAttendee,
  undoCheckInAttendee,
  getEventAttendanceStats,
  searchEventAttendees,
  getSamplePassTokens,
} from "../services/event-registration.service";
import { EventRegistrationRecord } from "../types/event-registration.types";

export interface ScanResult {
  success: boolean;
  alreadyCheckedIn?: boolean;
  registration?: EventRegistrationRecord;
  error?: string;
  scannedAt: string;
}

/**
 * Server action to process an incoming QR scan or ticket reference
 */
export async function scanTicketAction(
  tokenOrRef: string,
  gateSelected?: string
): Promise<ScanResult> {
  if (!tokenOrRef || !tokenOrRef.trim()) {
    return {
      success: false,
      error: "Empty scan payload. Please present a valid QR pass.",
      scannedAt: new Date().toISOString(),
    };
  }

  const result = await checkInAttendee(tokenOrRef.trim());

  if (result.success && result.registration) {
    revalidatePath("/portal/scanner");
    revalidatePath(`/events/${result.registration.eventSlug}`);

    return {
      success: true,
      registration: result.registration,
      scannedAt: new Date().toISOString(),
    };
  }

  if (result.alreadyCheckedIn && result.registration) {
    return {
      success: false,
      alreadyCheckedIn: true,
      registration: result.registration,
      error: result.error || "Pass already admitted previously.",
      scannedAt: new Date().toISOString(),
    };
  }

  return {
    success: false,
    error: result.error || "Invalid or unrecognized pass code.",
    scannedAt: new Date().toISOString(),
  };
}

/**
 * Server action to revert an accidental check-in
 */
export async function undoCheckInAction(tokenOrRef: string) {
  const res = await undoCheckInAttendee(tokenOrRef);
  if (res.success && res.registration) {
    revalidatePath("/portal/scanner");
    revalidatePath(`/events/${res.registration.eventSlug}`);
  }
  return res;
}

/**
 * Server action to search attendees for manual lookup fallback
 */
export async function searchAttendeesAction(
  eventSlug: string,
  query: string,
  filter: "ALL" | "CHECKED_IN" | "UNCHECKED" = "ALL"
) {
  const attendees = await searchEventAttendees(eventSlug, query, filter);
  return { success: true, attendees };
}

/**
 * Server action to fetch real-time attendance statistics
 */
export async function getAttendanceStatsAction(eventSlug: string) {
  const stats = await getEventAttendanceStats(eventSlug);
  return { success: true, stats };
}

/**
 * Returns pre-seeded test pass tokens for usher practice
 */
export async function getTestScanTokensAction() {
  return getSamplePassTokens();
}
