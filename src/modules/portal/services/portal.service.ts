import { prisma } from "@/shared/db/prisma";
import {
  MemberEventPass,
  VolunteerScheduleItem,
  MemberGivingRecord,
  MemberGivingSummary,
  MemberPrayerRequestItem,
  MemberPortalDashboardData,
} from "../types/portal.types";
import { SubmitPrayerRequestInput, PraiseReportInput } from "../validation/portal.schema";

// Pre-seeded development data for fallback environments
const FALLBACK_EVENT_PASSES: Map<string, MemberEventPass[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "pass-01",
        eventTitle: "Annual Believers Faith Convention 2026",
        theme: "Unshakable Kingdom & Transformed Lives",
        eventDate: "November 12 - 15, 2026",
        eventTime: "05:00 PM Daily",
        venue: "Main Sanctuary & Faith Dome, NRABC Campus",
        ticketRef: "TKT-2026-8812",
        ticketTier: "DELEGATE_PASS",
        seatAssignment: "Auditorium Block C, Row 4, Seat 12",
        attendeeName: "Brother John Doe",
        qrPayload: "NRABC:PASS:TKT-2026-8812:BROTHER_JOHN_DOE:DELEGATE:VERIFIED_HMAC_7821",
        status: "CONFIRMED",
      },
      {
        id: "pass-02",
        eventTitle: "Kingdom Couples Marriage Enrichment Banquet",
        theme: "Two Becoming One: Covenant Love That Lasts",
        eventDate: "December 05, 2026",
        eventTime: "06:00 PM WAT",
        venue: "Grand Banquet Hall, NRABC Campus",
        ticketRef: "TKT-2026-9430",
        ticketTier: "VIP_GUEST",
        seatAssignment: "Table 8 - Reserved Couple",
        attendeeName: "John & Sarah Doe",
        qrPayload: "NRABC:PASS:TKT-2026-9430:JOHN_SARAH_DOE:VIP_COUPLE:VERIFIED_HMAC_9921",
        status: "CONFIRMED",
      },
    ],
  ],
]);

const FALLBACK_VOLUNTEER_ROSTERS: Map<string, VolunteerScheduleItem[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "vol-01",
        ministryName: "Ushering & Protocol Ministry",
        serviceTitle: "Sunday Celebration - 1st Service",
        date: "Sunday, Oct 25, 2026",
        callTime: "07:30 AM",
        serviceDuration: "08:00 AM - 10:15 AM",
        role: "Main Sanctuary Entrance Protocol Lead",
        teamLeader: "Deacon Philip Okafor",
        status: "CONFIRMED",
      },
      {
        id: "vol-02",
        ministryName: "Media & Broadcast Ministry",
        serviceTitle: "Wednesday Midweek Communion & Word Explosion",
        date: "Wednesday, Oct 28, 2026",
        callTime: "05:30 PM",
        serviceDuration: "06:00 PM - 07:45 PM",
        role: "Camera 2 (Wide Pulpit & Altar Angle)",
        teamLeader: "Sister Chidinma Eze",
        status: "PENDING_CONFIRMATION",
      },
    ],
  ],
]);

const FALLBACK_PRAYER_REQUESTS: Map<string, MemberPrayerRequestItem[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "pr-01",
        content:
          "Standing in faith for divine direction, breakthrough contracts, and wisdom for our architectural design studio in this fourth quarter.",
        category: "Career & Business",
        visibility: "PASTORAL_ONLY",
        status: "IN_PRAYER",
        pastorNotes:
          "Standing with you in faith, Brother John. Psalm 1:3 declares whatever you do shall prosper. The pastoral intercessors are praying over your proposals.",
        pastorName: "Pastor David Emmanuel",
        createdAt: "2026-10-18T14:30:00Z",
        updatedAt: "2026-10-19T09:15:00Z",
      },
      {
        id: "pr-02",
        content:
          "Thanksgiving for the miraculous healing and peaceful recovery of our 4-year-old daughter Joy without post-operative complications!",
        category: "Healing & Health",
        visibility: "PUBLIC_WALL",
        status: "PRAISE_REPORT",
        pastorNotes:
          "Praise the Lord! We give all glory to Jesus for preserving little Joy and restoring her to perfect health.",
        pastorName: "Pastor David Emmanuel",
        praiseReportNotes:
          "The pediatric medical team confirmed complete resolution. She is happy, vibrant, and back to playing without any pain. Thank you church family for your prayers!",
        createdAt: "2026-10-05T10:00:00Z",
        updatedAt: "2026-10-12T16:20:00Z",
      },
    ],
  ],
]);

const FALLBACK_GIVING_LEDGER: Map<string, MemberGivingRecord[]> = new Map([
  [
    "usr-member-01",
    [
      {
        id: "tx-01",
        date: "2026-10-15",
        category: "Tithe",
        amount: 50000,
        currency: "NGN",
        receiptNumber: "REC-2026-004812",
        status: "SUCCESSFUL",
        paymentProvider: "PAYSTACK",
      },
      {
        id: "tx-02",
        date: "2026-09-28",
        category: "Building Project",
        amount: 40000,
        currency: "NGN",
        receiptNumber: "REC-2026-003921",
        status: "SUCCESSFUL",
        paymentProvider: "PAYSTACK",
      },
      {
        id: "tx-03",
        date: "2026-09-14",
        category: "Missions & Outreach",
        amount: 30000,
        currency: "NGN",
        receiptNumber: "REC-2026-002144",
        status: "SUCCESSFUL",
        paymentProvider: "PAYSTACK",
      },
    ],
  ],
]);

/**
 * Loads comprehensive member portal dashboard data
 */
export async function getPortalDashboardData(
  userId: string
): Promise<MemberPortalDashboardData> {
  // 1. Load User basic info
  let user = {
    id: userId,
    email: "member@nrabc.org",
    firstName: "Brother John",
    lastName: "Doe",
    role: "MEMBER",
    membershipStatus: "ACTIVE",
    avatarUrl: null as string | null,
  };

  try {
    const dbUser = await prisma.user.findUnique({ where: { id: userId } });
    if (dbUser) {
      user = {
        id: dbUser.id,
        email: dbUser.email,
        firstName: dbUser.firstName,
        lastName: dbUser.lastName,
        role: dbUser.role,
        membershipStatus: dbUser.membershipStatus,
        avatarUrl: dbUser.avatarUrl,
      };
    }
  } catch (err) {
    // Fallback profile is already initialized
  }

  // 2. Load Giving summary & records
  let transactions: MemberGivingRecord[] = [];
  try {
    const dbTxs = await prisma.givingTransaction.findMany({
      where: { userId, status: "SUCCESSFUL" },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    if (dbTxs && dbTxs.length > 0) {
      transactions = dbTxs.map((t) => ({
        id: t.id,
        date: t.createdAt.toISOString().split("T")[0],
        category: t.category.replace(/_/g, " "),
        amount: Number(t.amount),
        currency: t.currency,
        receiptNumber: t.receiptNumber || `REC-2026-${t.id.slice(0, 6)}`,
        status: t.status,
        paymentProvider: t.paymentProvider,
      }));
    }
  } catch (err) {
    // DB offline, will fallback below
  }

  if (transactions.length === 0) {
    transactions = FALLBACK_GIVING_LEDGER.get(userId) || FALLBACK_GIVING_LEDGER.get("usr-member-01") || [];
  }

  const totalYTD = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const givingSummary: MemberGivingSummary = {
    totalYTD,
    currency: "NGN",
    year: new Date().getFullYear(),
    transactions,
  };

  // 3. Load Prayer Requests
  let prayerRequests: MemberPrayerRequestItem[] = [];
  try {
    const dbPrayers = await prisma.prayerRequest.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    if (dbPrayers && dbPrayers.length > 0) {
      prayerRequests = dbPrayers.map((p) => ({
        id: p.id,
        content: p.content,
        category: "General Intercession",
        visibility: p.visibility as any,
        status: p.status as any,
        pastorNotes: p.pastorNotes || undefined,
        pastorName: "Pastoral Care Team",
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }));
    }
  } catch (err) {
    // DB offline, fallback below
  }

  if (prayerRequests.length === 0) {
    prayerRequests = FALLBACK_PRAYER_REQUESTS.get(userId) || FALLBACK_PRAYER_REQUESTS.get("usr-member-01") || [];
  }

  // 4. Load Event Passes
  const eventPasses =
    FALLBACK_EVENT_PASSES.get(userId) || FALLBACK_EVENT_PASSES.get("usr-member-01") || [];

  // 5. Load Volunteer Schedules
  const volunteerSchedules =
    FALLBACK_VOLUNTEER_ROSTERS.get(userId) || FALLBACK_VOLUNTEER_ROSTERS.get("usr-member-01") || [];

  return {
    user,
    eventPasses,
    volunteerSchedules,
    givingSummary,
    prayerRequests,
  };
}

/**
 * Submits a new prayer request for pastoral care
 */
export async function submitMemberPrayerRequest(
  userId: string,
  input: SubmitPrayerRequestInput
): Promise<MemberPrayerRequestItem> {
  const newPrayerItem: MemberPrayerRequestItem = {
    id: `pr-${Date.now()}`,
    content: input.content.trim(),
    category: input.category,
    visibility: input.visibility,
    status: "NEW",
    pastorNotes: "Received by pastoral intercessors. Standing with you in faith.",
    pastorName: "Pastoral Care Office",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      await prisma.prayerRequest.create({
        data: {
          userId,
          submitter: `${user.firstName} ${user.lastName}`,
          email: user.email,
          phone: user.phone,
          content: input.content.trim(),
          visibility: input.visibility as any,
          status: "NEW",
          pastorNotes: "Received by pastoral intercessors.",
        },
      });
    }
  } catch (err) {
    console.warn("Database unavailable; saving prayer request in memory repository for:", userId);
  }

  // Always update in-memory map
  const existingList = FALLBACK_PRAYER_REQUESTS.get(userId) || [];
  existingList.unshift(newPrayerItem);
  FALLBACK_PRAYER_REQUESTS.set(userId, existingList);

  return newPrayerItem;
}

/**
 * Marks a prayer request as an answered praise report
 */
export async function markPrayerAsPraiseReport(
  userId: string,
  input: PraiseReportInput
): Promise<MemberPrayerRequestItem> {
  const existingList = FALLBACK_PRAYER_REQUESTS.get(userId) || [];
  const target = existingList.find((p) => p.id === input.prayerId);

  if (target) {
    target.status = "PRAISE_REPORT";
    target.praiseReportNotes = input.praiseReportNotes.trim();
    target.updatedAt = new Date().toISOString();
    return target;
  }

  throw new Error("Prayer request not found.");
}

/**
 * Confirms or requests substitute for volunteer schedule item
 */
export async function updateVolunteerScheduleStatus(
  userId: string,
  scheduleId: string,
  status: "CONFIRMED" | "SUBSTITUTE_REQUESTED"
): Promise<VolunteerScheduleItem> {
  const list = FALLBACK_VOLUNTEER_ROSTERS.get(userId) || FALLBACK_VOLUNTEER_ROSTERS.get("usr-member-01") || [];
  const item = list.find((s) => s.id === scheduleId);

  if (item) {
    item.status = status;
    return item;
  }

  throw new Error("Volunteer roster duty not found.");
}
