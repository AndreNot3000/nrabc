export type PrayerVisibility = "PASTORAL_ONLY" | "CARE_INTERCESSORS" | "PUBLIC_WALL";

export type PrayerStatus = "NEW" | "IN_PRAYER" | "FOLLOWED_UP" | "PRAISE_REPORT" | "ARCHIVED";

export type PrayerCategory =
  | "HEALING"
  | "FAMILY"
  | "DELIVERANCE"
  | "FINANCIAL"
  | "SALVATION"
  | "GUIDANCE"
  | "PRAISE"
  | "GENERAL";

export interface PrayerCategoryMeta {
  id: PrayerCategory;
  label: string;
  description: string;
  badgeColor: string;
}

export const PRAYER_CATEGORIES: Record<PrayerCategory, PrayerCategoryMeta> = {
  HEALING: {
    id: "HEALING",
    label: "Healing & Health",
    description: "Physical, emotional, and bodily restoration",
    badgeColor: "border-rose-500/30 text-rose-400 bg-rose-500/10",
  },
  FAMILY: {
    id: "FAMILY",
    label: "Family & Marriage",
    description: "Spousal unity, children, parenting, and household peace",
    badgeColor: "border-sky-500/30 text-sky-400 bg-sky-500/10",
  },
  DELIVERANCE: {
    id: "DELIVERANCE",
    label: "Deliverance & Breakthrough",
    description: "Spiritual warfare, breaking yokes, and divine liberty",
    badgeColor: "border-purple-500/30 text-purple-400 bg-purple-500/10",
  },
  FINANCIAL: {
    id: "FINANCIAL",
    label: "Financial & Career",
    description: "Employment, business favor, debt cancellation, and provision",
    badgeColor: "border-emerald-500/30 text-emerald-400 bg-emerald-500/10",
  },
  SALVATION: {
    id: "SALVATION",
    label: "Salvation & Missions",
    description: "Unsaved loved ones, backsliders, and evangelistic fruit",
    badgeColor: "border-amber-500/30 text-amber-400 bg-amber-500/10",
  },
  GUIDANCE: {
    id: "GUIDANCE",
    label: "Wisdom & Direction",
    description: "Critical life decisions, clarity, and divine guidance",
    badgeColor: "border-blue-500/30 text-blue-400 bg-blue-500/10",
  },
  PRAISE: {
    id: "PRAISE",
    label: "Praise & Thanksgiving",
    description: "Celebrating answered prayer and testifying of God's goodness",
    badgeColor: "border-gold/40 text-gold bg-gold/10",
  },
  GENERAL: {
    id: "GENERAL",
    label: "General Intercession",
    description: "Church, nation, spiritual growth, and ongoing requests",
    badgeColor: "border-slate-500/30 text-slate-300 bg-slate-500/10",
  },
};

export interface PrayerRequestItem {
  id: string;
  userId?: string | null;
  submitterName: string;
  isAnonymous: boolean;
  email?: string | null;
  phone?: string | null;
  category: PrayerCategory;
  title?: string;
  content: string;
  visibility: PrayerVisibility;
  status: PrayerStatus;
  urgentCallback: boolean;
  assignedPastorId?: string | null;
  assignedPastorName?: string | null;
  pastorNotes?: string | null;
  pastorFollowedUpAt?: string | null;
  praiseReportText?: string | null;
  praiseReportSharedAt?: string | null;
  prayCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PrayerUserContext {
  id: string;
  role: string;
  email?: string;
  isIntercessor?: boolean;
}

export interface CreatePrayerInput {
  submitterName: string;
  isAnonymous?: boolean;
  email?: string;
  phone?: string;
  category: PrayerCategory;
  title?: string;
  content: string;
  visibility: PrayerVisibility;
  urgentCallback?: boolean;
}

export interface SubmitPraiseReportInput {
  prayerId: string;
  praiseReportText: string;
  sharePublicly?: boolean;
}
