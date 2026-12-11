import { prisma } from "@/shared/db/prisma";
import {
  PrayerRequestItem,
  CreatePrayerInput,
  PrayerUserContext,
  PrayerCategory,
  PrayerVisibility,
  PrayerStatus,
} from "../types/prayer.types";
import {
  canUserViewPrayer,
  sanitizePrayerForAudience,
  filterAndSanitizePrayers,
} from "./prayer-permission.service";

// -------------------------------------------------------------
// IN-MEMORY FALLBACK STORE (Pre-seeded with realistic church data)
// -------------------------------------------------------------

const INITIAL_PRAYER_DATA: PrayerRequestItem[] = [
  {
    id: "pry-001",
    userId: "usr-member-01",
    submitterName: "Adewale Adeleke",
    isAnonymous: false,
    email: "adewale@nrabc.org",
    phone: "+234 802 345 6789",
    category: "HEALING",
    title: "Complete Restoration & Pediatric Healing for Little Joy",
    content: "Please stand in faith with our family as our 3-year-old daughter Joy battles severe recurrent bronchitis and high fever.",
    visibility: "PUBLIC_WALL",
    status: "PRAISE_REPORT",
    urgentCallback: false,
    assignedPastorId: "pastor-david",
    assignedPastorName: "Pastor David Emmanuel",
    pastorNotes: "Praise the Lord! We give all glory to Jesus for preserving little Joy and restoring her lungs to perfect health. Healing is the children's bread.",
    pastorFollowedUpAt: "2026-10-12T16:20:00Z",
    praiseReportText: "The pediatric medical team confirmed complete radiological resolution! She is happy, vibrant, breathing clearly, and back to playing without any pain. Thank you church family for your prayers!",
    praiseReportSharedAt: "2026-10-14T09:15:00Z",
    prayCount: 68,
    createdAt: "2026-10-05T10:00:00Z",
    updatedAt: "2026-10-14T09:15:00Z",
  },
  {
    id: "pry-002",
    userId: "usr-member-01",
    submitterName: "Adewale Adeleke",
    isAnonymous: false,
    email: "adewale@nrabc.org",
    phone: "+234 802 345 6789",
    category: "FINANCIAL",
    title: "Divine Favor & Expansion for Logistics Venture",
    content: "Praying for supernatural wisdom, right partnerships, and integrity as we expand our inter-state logistics operations across the South-West.",
    visibility: "CARE_INTERCESSORS",
    status: "IN_PRAYER",
    urgentCallback: false,
    assignedPastorId: "pastor-david",
    assignedPastorName: "Pastor David Emmanuel",
    pastorNotes: "Spoke with Bro. Adewale. Agreed in prayer over Deuteronomy 28:8. Believing God for strategic wisdom and protective cover over the fleet.",
    pastorFollowedUpAt: "2026-10-18T14:30:00Z",
    prayCount: 24,
    createdAt: "2026-10-16T11:00:00Z",
    updatedAt: "2026-10-18T14:30:00Z",
  },
  {
    id: "pry-003",
    userId: "usr-member-02",
    submitterName: "Dr. Chioma Nwachukwu",
    isAnonymous: false,
    category: "PRAISE",
    title: "Successful Surgical Outcome & Supernatural Recovery",
    content: "I want to return all thanks to God! The complex neurosurgical procedure on my mother at the teaching hospital was a total success with zero complications.",
    visibility: "PUBLIC_WALL",
    status: "PRAISE_REPORT",
    urgentCallback: false,
    assignedPastorId: "pastor-ruth",
    assignedPastorName: "Pastor Ruth Alabi",
    pastorNotes: "Rejoiced with Dr. Chioma over this mighty testimony of divine guidance in the theater.",
    pastorFollowedUpAt: "2026-10-19T10:00:00Z",
    praiseReportText: "Mom was discharged in record time, walking unassisted, and praising the Lord! What God cannot do does not exist.",
    praiseReportSharedAt: "2026-10-19T11:00:00Z",
    prayCount: 114,
    createdAt: "2026-10-11T08:00:00Z",
    updatedAt: "2026-10-19T11:00:00Z",
  },
  {
    id: "pry-004",
    userId: "usr-member-03",
    submitterName: "Anonymous Disciple",
    isAnonymous: true,
    category: "FAMILY",
    title: "Restoration of Marital Harmony & Mutual Forgiveness",
    content: "Believing God for emotional healing, softening of hearts, and reconciliation in our marriage after months of painful distance.",
    visibility: "PUBLIC_WALL",
    status: "PRAISE_REPORT",
    urgentCallback: false,
    assignedPastorId: "pastor-david",
    assignedPastorName: "Pastor David Emmanuel",
    pastorNotes: "Held intensive pastoral counseling sessions. Both spouses committed to biblical forgiveness and mutual renewal.",
    pastorFollowedUpAt: "2026-10-15T18:00:00Z",
    praiseReportText: "God melted the hardness of hearts! We attended marriage communion together last Sunday with deep peace and rekindled affection. All glory to Jesus!",
    praiseReportSharedAt: "2026-10-16T12:00:00Z",
    prayCount: 89,
    createdAt: "2026-09-20T14:00:00Z",
    updatedAt: "2026-10-16T12:00:00Z",
  },
  {
    id: "pry-005",
    userId: "usr-member-04",
    submitterName: "Bro. Emmanuel Danjuma",
    isAnonymous: false,
    category: "FINANCIAL",
    title: "Long-Awaited Employment at Multi-National Energy Company",
    content: "Standing on Philippians 4:19 for a career breakthrough after 14 months of unemployment following my NYSC discharge.",
    visibility: "PUBLIC_WALL",
    status: "PRAISE_REPORT",
    urgentCallback: false,
    assignedPastorId: "pastor-david",
    assignedPastorName: "Pastor David Emmanuel",
    pastorNotes: "Prayed with Emmanuel during Tuesday hour of grace.",
    pastorFollowedUpAt: "2026-10-17T09:00:00Z",
    praiseReportText: "Received an official appointment letter this morning with an expatriate compensation package exceeding my wildest expectations! Jehovah Jireh has done it!",
    praiseReportSharedAt: "2026-10-17T15:30:00Z",
    prayCount: 142,
    createdAt: "2026-10-01T07:30:00Z",
    updatedAt: "2026-10-17T15:30:00Z",
  },
  {
    id: "pry-006",
    userId: "usr-member-05",
    submitterName: "Sis. Victoria Adeleke",
    isAnonymous: false,
    category: "SALVATION",
    title: "Salvation & Conviction for Brothers in Ogun State",
    content: "Asking the church family to agree with me in intercession that the veil over my two younger brothers will be torn, and they will surrender their lives to Jesus Christ.",
    visibility: "PUBLIC_WALL",
    status: "IN_PRAYER",
    urgentCallback: false,
    prayCount: 38,
    createdAt: "2026-10-18T16:00:00Z",
    updatedAt: "2026-10-18T16:00:00Z",
  },
  {
    id: "pry-007",
    userId: "usr-member-06",
    submitterName: "Bro. Chukwuemeka Eze",
    isAnonymous: false,
    category: "DELIVERANCE",
    title: "Spiritual Breakthrough & Breaking Generational Stagnation",
    content: "Seeking targeted warfare prayers with the Care Intercessor team against patterns of limitation and near-success syndrome.",
    visibility: "CARE_INTERCESSORS",
    status: "IN_PRAYER",
    urgentCallback: false,
    prayCount: 19,
    createdAt: "2026-10-19T20:00:00Z",
    updatedAt: "2026-10-19T20:00:00Z",
  },
  {
    id: "pry-008",
    userId: "usr-member-07",
    submitterName: "Mrs. Folashade Adele",
    isAnonymous: true,
    email: "folashade@example.com",
    phone: "+234 803 111 2233",
    category: "GUIDANCE",
    title: "Confidential Pastoral Counseling & Crisis Mediation",
    content: "Requesting an urgent confidential session with Pastor David concerning an urgent family legal inheritance conflict.",
    visibility: "PASTORAL_ONLY",
    status: "NEW",
    urgentCallback: true,
    prayCount: 1,
    createdAt: "2026-10-20T08:00:00Z",
    updatedAt: "2026-10-20T08:00:00Z",
  },
];

const FALLBACK_PRAYER_STORE = new Map<string, PrayerRequestItem>(
  INITIAL_PRAYER_DATA.map((p) => [p.id, p])
);

// -------------------------------------------------------------
// SERVICE METHODS
// -------------------------------------------------------------

/**
 * Retrieves public prayer wall requests and praise reports
 */
export async function getPublicPraiseWallPrayers(
  categoryFilter?: PrayerCategory | "ALL"
): Promise<PrayerRequestItem[]> {
  try {
    // Attempt DB query
    const dbPrayers = await prisma.prayerRequest.findMany({
      where: {
        visibility: "PUBLIC_WALL",
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    if (dbPrayers && dbPrayers.length > 0) {
      const items: PrayerRequestItem[] = dbPrayers.map((p) => ({
        id: p.id,
        userId: p.userId,
        submitterName: p.submitter || "Church Member",
        isAnonymous: !p.submitter,
        category: "GENERAL",
        content: p.content,
        visibility: p.visibility as PrayerVisibility,
        status: p.status as PrayerStatus,
        urgentCallback: false,
        pastorNotes: p.pastorNotes,
        prayCount: 12,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }));

      return filterAndSanitizePrayers(items, null);
    }
  } catch {
    // Use fallback store
  }

  // Filter fallback in-memory store
  const allPrayers = Array.from(FALLBACK_PRAYER_STORE.values())
    .filter((p) => p.visibility === "PUBLIC_WALL")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const filtered = categoryFilter && categoryFilter !== "ALL"
    ? allPrayers.filter((p) => p.category === categoryFilter)
    : allPrayers;

  return filterAndSanitizePrayers(filtered, null);
}

/**
 * Retrieves prayer requests submitted by a specific authenticated member
 */
export async function getMemberPrayerRequests(
  userId: string,
  userRole = "MEMBER"
): Promise<PrayerRequestItem[]> {
  try {
    const dbPrayers = await prisma.prayerRequest.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    if (dbPrayers && dbPrayers.length > 0) {
      return dbPrayers.map((p) => ({
        id: p.id,
        userId: p.userId,
        submitterName: p.submitter || "Member",
        isAnonymous: !p.submitter,
        category: "GENERAL",
        content: p.content,
        visibility: p.visibility as PrayerVisibility,
        status: p.status as PrayerStatus,
        urgentCallback: false,
        pastorNotes: p.pastorNotes,
        prayCount: 1,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }));
    }
  } catch {
    // DB fallback
  }

  const userContext: PrayerUserContext = { id: userId, role: userRole };
  const userPrayers = Array.from(FALLBACK_PRAYER_STORE.values())
    .filter((p) => p.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return filterAndSanitizePrayers(userPrayers, userContext);
}

/**
 * Submits a new prayer request with dual-mode storage
 */
export async function submitPrayerRequest(
  input: CreatePrayerInput,
  user?: PrayerUserContext | null
): Promise<PrayerRequestItem> {
  const newId = `pry-${Date.now().toString().slice(-6)}`;
  const now = new Date().toISOString();

  const isAnon = input.isAnonymous ?? false;
  const submitter = isAnon ? "Anonymous Disciple" : input.submitterName;

  const newItem: PrayerRequestItem = {
    id: newId,
    userId: user?.id || null,
    submitterName: submitter,
    isAnonymous: isAnon,
    email: input.email || user?.email || null,
    phone: input.phone || null,
    category: input.category,
    title: input.title || `${input.category.toLowerCase().replace(/_/g, " ")} prayer`,
    content: input.content,
    visibility: input.visibility,
    status: "NEW",
    urgentCallback: input.urgentCallback ?? false,
    assignedPastorId: "pastor-david",
    assignedPastorName: "Pastoral Care Team",
    pastorNotes: null,
    praiseReportText: null,
    prayCount: 1,
    createdAt: now,
    updatedAt: now,
  };

  // Try DB
  try {
    await prisma.prayerRequest.create({
      data: {
        userId: user?.id || null,
        submitter: isAnon ? null : input.submitterName,
        email: input.email,
        phone: input.phone,
        content: input.content,
        visibility: input.visibility,
        status: "NEW",
      },
    });
  } catch {
    // Continue with in-memory persistence
  }

  // Save in fallback store
  FALLBACK_PRAYER_STORE.set(newId, newItem);

  return sanitizePrayerForAudience(newItem, user);
}

/**
 * Increments the "I Prayed for This" community intercession counter
 */
export async function incrementPrayCount(
  prayerId: string
): Promise<{ success: boolean; newCount: number }> {
  const prayer = FALLBACK_PRAYER_STORE.get(prayerId);
  if (!prayer) {
    return { success: false, newCount: 0 };
  }

  prayer.prayCount += 1;
  prayer.updatedAt = new Date().toISOString();
  FALLBACK_PRAYER_STORE.set(prayerId, prayer);

  return { success: true, newCount: prayer.prayCount };
}

/**
 * Converts an answered prayer request into a public or congregational Praise Report
 */
export async function convertToPraiseReport(
  prayerId: string,
  praiseText: string,
  sharePublicly: boolean,
  user: PrayerUserContext
): Promise<PrayerRequestItem> {
  const prayer = FALLBACK_PRAYER_STORE.get(prayerId);
  if (!prayer) {
    throw new Error("Prayer request not found");
  }

  if (prayer.userId && user.id !== prayer.userId && user.role !== "PASTOR" && user.role !== "SUPER_ADMIN") {
    throw new Error("Unauthorized to update this prayer request");
  }

  const now = new Date().toISOString();
  prayer.status = "PRAISE_REPORT";
  prayer.praiseReportText = praiseText;
  prayer.praiseReportSharedAt = now;
  prayer.updatedAt = now;

  if (sharePublicly) {
    prayer.visibility = "PUBLIC_WALL";
  }

  // Attempt DB update
  try {
    await prisma.prayerRequest.update({
      where: { id: prayerId },
      data: {
        status: "PRAISE_REPORT",
        visibility: sharePublicly ? "PUBLIC_WALL" : prayer.visibility,
      },
    });
  } catch {
    // DB fallback
  }

  FALLBACK_PRAYER_STORE.set(prayerId, prayer);
  return sanitizePrayerForAudience(prayer, user);
}

/**
 * Adds confidential pastoral counsel / follow-up notes
 */
export async function addPastorNote(
  prayerId: string,
  note: string,
  pastor: PrayerUserContext
): Promise<PrayerRequestItem> {
  if (pastor.role !== "PASTOR" && pastor.role !== "SUPER_ADMIN") {
    throw new Error("Access denied: Pastoral role required to log pastoral care notes.");
  }

  const prayer = FALLBACK_PRAYER_STORE.get(prayerId);
  if (!prayer) {
    throw new Error("Prayer request not found");
  }

  const now = new Date().toISOString();
  prayer.pastorNotes = note;
  prayer.status = "FOLLOWED_UP";
  prayer.pastorFollowedUpAt = now;
  prayer.assignedPastorId = pastor.id;
  prayer.assignedPastorName = "Pastor " + (pastor.role === "SUPER_ADMIN" ? "Executive Council" : "David Emmanuel");
  prayer.updatedAt = now;

  try {
    await prisma.prayerRequest.update({
      where: { id: prayerId },
      data: {
        pastorNotes: note,
        status: "FOLLOWED_UP",
      },
    });
  } catch {
    // DB fallback
  }

  FALLBACK_PRAYER_STORE.set(prayerId, prayer);
  return prayer;
}
