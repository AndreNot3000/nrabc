import { PrayerRequestItem, PrayerUserContext, PrayerVisibility } from "../types/prayer.types";

/**
 * Confidentiality & Ecclesiastical Permission Service for Prayer Requests
 * Ensures strict pastoral boundaries so confidential requests are never leaked.
 */

export function canUserViewPrayer(
  user: PrayerUserContext | null | undefined,
  prayer: PrayerRequestItem
): boolean {
  // 1. Author can always see their own prayer request
  if (user?.id && prayer.userId && user.id === prayer.userId) {
    return true;
  }

  // 2. Pastoral Leadership (Pastors and Super Admins) have full spiritual oversight
  if (user?.role === "PASTOR" || user?.role === "SUPER_ADMIN") {
    return true;
  }

  // 3. Visibility Tier Restrictions
  switch (prayer.visibility) {
    case "PASTORAL_ONLY":
      // Strictly pastors/super admins or the author (already checked above)
      return false;

    case "CARE_INTERCESSORS":
      // Accessible only if the user is verified as an Intercessor or Ministry Leader
      if (
        user &&
        (user.isIntercessor ||
          user.role === "MINISTRY_LEADER" ||
          user.role === "PASTOR" ||
          user.role === "SUPER_ADMIN")
      ) {
        return true;
      }
      return false;

    case "PUBLIC_WALL":
      // Public wall is open to all for community intercession and praise
      return true;

    default:
      return false;
  }
}

/**
 * Sanitizes a prayer request for public or congregational display.
 * Masks personal details if submitted anonymously and protects internal pastoral notes.
 */
export function sanitizePrayerForAudience(
  prayer: PrayerRequestItem,
  viewer: PrayerUserContext | null | undefined
): PrayerRequestItem {
  const isAuthor = viewer?.id && prayer.userId && viewer.id === prayer.userId;
  const isPastor = viewer?.role === "PASTOR" || viewer?.role === "SUPER_ADMIN";

  // If viewed by pastor or author, return full record
  if (isPastor || isAuthor) {
    return prayer;
  }

  // Congregational or Public sanitization
  return {
    ...prayer,
    // Mask name if anonymous
    submitterName: prayer.isAnonymous ? "Anonymous Church Member" : prayer.submitterName,
    // Redact private contact info from congregation
    email: undefined,
    phone: undefined,
    // Redact internal pastoral follow-up notes unless user is author receiving pastoral feedback
    pastorNotes: isAuthor ? prayer.pastorNotes : undefined,
  };
}

/**
 * Filters and sanitizes a list of prayers according to the viewer's security credentials.
 */
export function filterAndSanitizePrayers(
  prayers: PrayerRequestItem[],
  viewer: PrayerUserContext | null | undefined
): PrayerRequestItem[] {
  return prayers
    .filter((p) => canUserViewPrayer(viewer, p))
    .map((p) => sanitizePrayerForAudience(p, viewer));
}
