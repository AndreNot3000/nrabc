export interface MemberEventPass {
  id: string;
  eventTitle: string;
  theme?: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  ticketRef: string; // e.g. TKT-2026-8812
  ticketTier: "DELEGATE_PASS" | "VIP_GUEST" | "GENERAL_ADMISSION" | "LEADERSHIP";
  seatAssignment?: string;
  attendeeName: string;
  qrPayload: string; // Tamper-evident QR code token string
  status: "CONFIRMED" | "CHECKED_IN" | "CANCELLED";
}

export interface VolunteerScheduleItem {
  id: string;
  ministryName: string;
  serviceTitle: string;
  date: string;
  callTime: string; // e.g. "07:30 AM"
  serviceDuration: string; // e.g. "08:00 AM - 10:30 AM"
  role: string;
  teamLeader: string;
  status: "CONFIRMED" | "PENDING_CONFIRMATION" | "SUBSTITUTE_REQUESTED";
}

export interface MemberGivingRecord {
  id: string;
  date: string;
  category: string;
  amount: number;
  currency: string;
  receiptNumber: string;
  status: string;
  paymentProvider: string;
}

export interface MemberGivingSummary {
  totalYTD: number;
  currency: string;
  year: number;
  transactions: MemberGivingRecord[];
}

export interface MemberPrayerRequestItem {
  id: string;
  content: string;
  category: string;
  visibility: "PASTORAL_ONLY" | "CARE_INTERCESSORS" | "PUBLIC_WALL";
  status: "NEW" | "IN_PRAYER" | "FOLLOWED_UP" | "PRAISE_REPORT" | "ARCHIVED";
  pastorNotes?: string;
  pastorName?: string;
  praiseReportNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MemberPortalDashboardData {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    membershipStatus: string;
    avatarUrl?: string | null;
  };
  eventPasses: MemberEventPass[];
  volunteerSchedules: VolunteerScheduleItem[];
  givingSummary: MemberGivingSummary;
  prayerRequests: MemberPrayerRequestItem[];
}
