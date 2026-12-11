/**
 * Types & Domain Models for Executive Dashboard & Backoffice Analytics
 * Card 7.1: Executive Dashboard & Analytics (/admin)
 */

export interface WeeklyAttendanceRecord {
  weekId: string;
  weekLabel: string; // e.g. "Sep 06", "Sep 13", "Oct 18"
  date: string; // YYYY-MM-DD
  firstService: number;
  secondService: number;
  childrenChurch: number;
  totalAttendance: number;
  growthPercentage?: number;
}

export type GivingCategoryType =
  | "TITHE"
  | "OFFERING"
  | "BUILDING_PROJECT"
  | "MISSIONS"
  | "WELFARE_BENEVOLENCE";

export interface GivingCategoryAllocation {
  category: GivingCategoryType;
  label: string;
  totalAmount: number;
  currency: string;
  percentageShare: number;
  transactionCount: number;
  colorClass: string;
}

export interface PastoralCareExecutiveSummary {
  totalActiveCases: number;
  criticalCases: number;
  unassignedTriage: number;
  interactionsThisWeek: number;
  resolvedThisMonth: number;
}

export interface VolunteerReadinessSummary {
  upcomingServiceDate: string;
  serviceTitle: string;
  totalRequiredShifts: number;
  confirmedShifts: number;
  pendingShifts: number;
  substituteNeededShifts: number;
  readinessPercentage: number;
  activeConflictsCount: number;
}

export type AlertSeverity = "CRITICAL" | "WARNING" | "INFO";

export type AlertCategory =
  | "CARE_TRIAGE"
  | "VOLUNTEER_CONFLICT"
  | "FINANCE_RECONCILIATION"
  | "EVENT_CAPACITY"
  | "CHILD_SECURITY";

export interface AdminOperationalAlert {
  id: string;
  severity: AlertSeverity;
  category: AlertCategory;
  title: string;
  description: string;
  actionLabel: string;
  actionUrl: string;
  timestamp: string;
}

export interface ExecutiveMetricsTile {
  title: string;
  value: string;
  numericValue: number;
  changeLabel: string;
  changePositive: boolean;
  subtext: string;
  iconName: "users" | "heart" | "shield-alert" | "user-check" | "calendar";
}

export interface ExecutiveDashboardData {
  summaryMetrics: {
    sundayAttendance: ExecutiveMetricsTile;
    monthlyGiving: ExecutiveMetricsTile;
    pastoralCare: ExecutiveMetricsTile;
    volunteerReadiness: ExecutiveMetricsTile;
  };
  attendanceTrends: WeeklyAttendanceRecord[];
  givingAllocations: GivingCategoryAllocation[];
  pastoralCareSummary: PastoralCareExecutiveSummary;
  volunteerReadiness: VolunteerReadinessSummary;
  operationalAlerts: AdminOperationalAlert[];
  lastReconciledAt: string;
}
