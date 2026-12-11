export type CareCaseStatus =
  | "TRIAGE"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "FOLLOWED_UP"
  | "REFERRED"
  | "RESOLVED";

export type CareUrgency = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type CareType =
  | "HOSPITAL_VISIT"
  | "BEREAVEMENT"
  | "MARITAL_COUNSEL"
  | "CRISIS_COUNSEL"
  | "URGENT_CALL"
  | "WELFARE_BENEVOLENCE"
  | "NEW_CONVERT"
  | "GENERAL_CARE";

export type InteractionType =
  | "PHONE_CALL"
  | "HOSPITAL_VISIT"
  | "HOME_VISITATION"
  | "COUNSELING_SESSION"
  | "PRAYER_SESSION"
  | "BENEVOLENCE_DISPATCH";

export interface CareTypeMeta {
  id: CareType;
  label: string;
  description: string;
  badgeColor: string;
  iconName: string;
}

export const CARE_TYPES: Record<CareType, CareTypeMeta> = {
  HOSPITAL_VISIT: {
    id: "HOSPITAL_VISIT",
    label: "Hospital Visitation & Healing",
    description: "Inpatient and acute medical bedside ministry",
    badgeColor: "border-rose-500/40 text-rose-400 bg-rose-500/10",
    iconName: "Activity",
  },
  BEREAVEMENT: {
    id: "BEREAVEMENT",
    label: "Bereavement & Grief Support",
    description: "Loss of loved one, funeral support, and family mourning",
    badgeColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
    iconName: "HeartCrack",
  },
  MARITAL_COUNSEL: {
    id: "MARITAL_COUNSEL",
    label: "Marital & Family Counseling",
    description: "Spousal mediation, pre-marital, and household peace",
    badgeColor: "border-sky-500/40 text-sky-400 bg-sky-500/10",
    iconName: "Users",
  },
  CRISIS_COUNSEL: {
    id: "CRISIS_COUNSEL",
    label: "Spiritual Crisis & Guidance",
    description: "Acute distress, spiritual warfare, and emergency direction",
    badgeColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
    iconName: "AlertTriangle",
  },
  URGENT_CALL: {
    id: "URGENT_CALL",
    label: "Urgent Pastoral Telephone Call",
    description: "Immediate telephone counseling or check-in request",
    badgeColor: "border-blue-500/40 text-blue-400 bg-blue-500/10",
    iconName: "PhoneCall",
  },
  WELFARE_BENEVOLENCE: {
    id: "WELFARE_BENEVOLENCE",
    label: "Welfare & Benevolence Relief",
    description: "Food provision, urgent relief support, and physical care",
    badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    iconName: "Gift",
  },
  NEW_CONVERT: {
    id: "NEW_CONVERT",
    label: "New Convert Discipleship",
    description: "First-time decision follow-up and foundational discipleship",
    badgeColor: "border-gold/40 text-gold bg-gold/10",
    iconName: "Sparkles",
  },
  GENERAL_CARE: {
    id: "GENERAL_CARE",
    label: "General Pastoral Care",
    description: "Routine check-in, home blessing, or elder visitation",
    badgeColor: "border-slate-500/40 text-slate-300 bg-slate-500/10",
    iconName: "HeartHandshake",
  },
};

export interface CareInteractionLog {
  id: string;
  caseId: string;
  ministerId: string;
  ministerName: string;
  interactionType: InteractionType;
  summary: string;
  scriptureReferenced?: string;
  followUpDate?: string;
  createdAt: string;
}

export interface CareCaseItem {
  id: string;
  memberId?: string | null;
  memberName: string;
  email?: string | null;
  phone?: string | null;
  careType: CareType;
  urgency: CareUrgency;
  status: CareCaseStatus;
  subject: string;
  details: string;
  location?: string; // Hospital name, home address, or church office
  assignedMinisterId?: string | null;
  assignedMinisterName?: string | null;
  assignedAt?: string | null;
  logs: CareInteractionLog[];
  relatedPrayerId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CareMinister {
  id: string;
  name: string;
  title: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  activeCaseCount: number;
}

export interface CreateCareCaseInput {
  memberName: string;
  memberId?: string;
  email?: string;
  phone?: string;
  careType: CareType;
  urgency: CareUrgency;
  subject: string;
  details: string;
  location?: string;
  assignedMinisterId?: string;
}

export interface LogCareInteractionInput {
  caseId: string;
  interactionType: InteractionType;
  summary: string;
  scriptureReferenced?: string;
  followUpDate?: string;
  updateStatusTo?: CareCaseStatus;
}

export interface AssignMinisterInput {
  caseId: string;
  ministerId: string;
}

export interface CareDashboardMetrics {
  totalActiveCases: number;
  criticalCases: number;
  unassignedTriage: number;
  interactionsThisWeek: number;
  resolvedThisMonth: number;
}
