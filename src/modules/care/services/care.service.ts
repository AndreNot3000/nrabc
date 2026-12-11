import { prisma } from "@/shared/db/prisma";
import {
  CareCaseItem,
  CareCaseStatus,
  CareUrgency,
  CareMinister,
  CareInteractionLog,
  CareDashboardMetrics,
  CreateCareCaseInput,
  LogCareInteractionInput,
} from "../types/care.types";

// -------------------------------------------------------------
// CURATED MINISTERS ROSTER
// -------------------------------------------------------------

export const CARE_MINISTERS_ROSTER: CareMinister[] = [
  {
    id: "min-01",
    name: "Pastor David Emmanuel",
    title: "Senior Pastor & Presiding Elder",
    role: "PASTOR",
    email: "pastor.david@nrabc.org",
    phone: "+234 803 000 1111",
    activeCaseCount: 2,
  },
  {
    id: "min-02",
    name: "Pastor Ruth Alabi",
    title: "Pastoral Care & Hospital Chaplaincy Lead",
    role: "PASTOR",
    email: "pastor.ruth@nrabc.org",
    phone: "+234 803 000 2222",
    activeCaseCount: 2,
  },
  {
    id: "min-03",
    name: "Minister Joy Eze",
    title: "Family Life & Benevolence Coordinator",
    role: "MINISTRY_LEADER",
    email: "joy.eze@nrabc.org",
    phone: "+234 803 000 3333",
    activeCaseCount: 1,
  },
  {
    id: "min-04",
    name: "Deacon Philip Adebayo",
    title: "Elderly Visitation & Follow-Up Deacon",
    role: "VOLUNTEER",
    email: "philip.adebayo@nrabc.org",
    phone: "+234 803 000 4444",
    activeCaseCount: 1,
  },
];

// -------------------------------------------------------------
// IN-MEMORY FALLBACK CASES
// -------------------------------------------------------------

const INITIAL_CARE_CASES: CareCaseItem[] = [
  {
    id: "case-101",
    memberId: "usr-member-07",
    memberName: "Sister Funke Balogun",
    phone: "+234 803 111 2233",
    email: "funke.balogun@example.com",
    careType: "HOSPITAL_VISIT",
    urgency: "CRITICAL",
    status: "IN_PROGRESS",
    subject: "Emergency Hospital Bedside Chaplaincy",
    details:
      "Sister Funke was admitted to Lagos University Teaching Hospital (LUTH), Surgical Ward 3, following acute complications. Family requested urgent pastoral bedside anointing and warfare intercession.",
    location: "LUTH Idi-Araba, Ward 3 Bed 14",
    assignedMinisterId: "min-02",
    assignedMinisterName: "Pastor Ruth Alabi",
    assignedAt: "2026-10-20T09:30:00Z",
    logs: [
      {
        id: "log-101-1",
        caseId: "case-101",
        ministerId: "min-02",
        ministerName: "Pastor Ruth Alabi",
        interactionType: "PHONE_CALL",
        summary:
          "Telephone consultation with husband Bro. Femi. Confirmed scheduled post-op monitoring and agreed in prayer for stable vitals.",
        scriptureReferenced: "Jeremiah 30:17 - 'For I will restore health unto thee'",
        followUpDate: "2026-10-21T10:00:00Z",
        createdAt: "2026-10-20T11:00:00Z",
      },
      {
        id: "log-101-2",
        caseId: "case-101",
        ministerId: "min-02",
        ministerName: "Pastor Ruth Alabi",
        interactionType: "HOSPITAL_VISIT",
        summary:
          "Bedside hospital visit at LUTH Ward 3. Anointed Sister Funke with oil. Her vitals have stabilized and medical team reports positive response to therapy.",
        scriptureReferenced: "James 5:14-15",
        followUpDate: "2026-10-22T14:00:00Z",
        createdAt: "2026-10-21T08:30:00Z",
      },
    ],
    createdAt: "2026-10-20T08:00:00Z",
    updatedAt: "2026-10-21T08:30:00Z",
  },
  {
    id: "case-102",
    memberId: null,
    memberName: "Brother Chukwudi Obi",
    phone: "+234 802 888 4422",
    careType: "BEREAVEMENT",
    urgency: "CRITICAL",
    status: "TRIAGE",
    subject: "Bereavement Support — Loss of Father",
    details:
      "Elder Nnamdi Obi (Father of Brother Chukwudi) passed on to glory in Enugu yesterday. Family is in deep grief and requires immediate pastoral condolence visit and guidance on Christian memorial rites.",
    location: "Surulere Family Residence, Lagos",
    assignedMinisterId: null,
    assignedMinisterName: null,
    assignedAt: null,
    logs: [],
    createdAt: "2026-10-21T06:45:00Z",
    updatedAt: "2026-10-21T06:45:00Z",
  },
  {
    id: "case-103",
    memberId: "usr-member-04",
    memberName: "Brother Emmanuel Danjuma",
    phone: "+234 809 555 1234",
    email: "emmanuel.danjuma@example.com",
    careType: "CRISIS_COUNSEL",
    urgency: "MEDIUM",
    status: "IN_PROGRESS",
    subject: "Career Transition & Expatriate Relocation Counseling",
    details:
      "Following answered prayer on his multinational energy contract, Bro. Emmanuel requested pastoral counsel on family relocation logistics and kingdom stewardship.",
    location: "Senior Pastor's Study, NRABC Sanctuary",
    assignedMinisterId: "min-01",
    assignedMinisterName: "Pastor David Emmanuel",
    assignedAt: "2026-10-18T10:00:00Z",
    logs: [
      {
        id: "log-103-1",
        caseId: "case-103",
        ministerId: "min-01",
        ministerName: "Pastor David Emmanuel",
        interactionType: "COUNSELING_SESSION",
        summary:
          "In-depth pastoral session discussing ethical boundaries in executive role and establishing church family connections in new city.",
        scriptureReferenced: "Joshua 1:8 - 'This book of the law shall not depart'",
        followUpDate: "2026-10-25T16:00:00Z",
        createdAt: "2026-10-18T14:00:00Z",
      },
    ],
    createdAt: "2026-10-17T16:00:00Z",
    updatedAt: "2026-10-18T14:00:00Z",
  },
  {
    id: "case-104",
    memberId: "usr-member-08",
    memberName: "Mrs. Folashade Adele",
    phone: "+234 803 999 7788",
    careType: "MARITAL_COUNSEL",
    urgency: "HIGH",
    status: "ASSIGNED",
    subject: "Confidential Family & Inheritance Mediation",
    details:
      "Discreet request for senior pastoral mediation concerning extended family inheritance tensions before external legal measures are taken.",
    location: "NRABC Boardroom",
    assignedMinisterId: "min-01",
    assignedMinisterName: "Pastor David Emmanuel",
    assignedAt: "2026-10-20T14:00:00Z",
    logs: [
      {
        id: "log-104-1",
        caseId: "case-104",
        ministerId: "min-01",
        ministerName: "Pastor David Emmanuel",
        interactionType: "PHONE_CALL",
        summary:
          "Confirmed availability of key parties for Saturday morning closed mediation session.",
        scriptureReferenced: "Matthew 5:9 - 'Blessed are the peacemakers'",
        followUpDate: "2026-10-24T11:00:00Z",
        createdAt: "2026-10-20T16:30:00Z",
      },
    ],
    createdAt: "2026-10-20T12:00:00Z",
    updatedAt: "2026-10-20T16:30:00Z",
  },
  {
    id: "case-105",
    memberId: "usr-member-09",
    memberName: "Elder Samuel & Deaconess Grace",
    phone: "+234 801 222 3344",
    careType: "GENERAL_CARE",
    urgency: "LOW",
    status: "RESOLVED",
    subject: "Golden Jubilee Home Blessing & Holy Communion",
    details:
      "Home pastoral visitation to minister Holy Communion and celebrate 50 years of Christian marriage with founding elders.",
    location: "Victoria Island Residence",
    assignedMinisterId: "min-04",
    assignedMinisterName: "Deacon Philip Adebayo",
    assignedAt: "2026-10-14T09:00:00Z",
    logs: [
      {
        id: "log-105-1",
        caseId: "case-105",
        ministerId: "min-04",
        ministerName: "Deacon Philip Adebayo",
        interactionType: "HOME_VISITATION",
        summary:
          "Administered Holy Communion in their living room. Elders shared words of wisdom and prayed for the pastoral team. Complete joy and spiritual peace.",
        scriptureReferenced: "Psalm 92:14 - 'They shall still bring forth fruit in old age'",
        createdAt: "2026-10-15T15:00:00Z",
      },
    ],
    createdAt: "2026-10-12T10:00:00Z",
    updatedAt: "2026-10-15T15:00:00Z",
  },
  {
    id: "case-106",
    memberId: "usr-member-01",
    memberName: "Adewale & Folake Adeleke (Little Joy)",
    phone: "+234 802 345 6789",
    email: "adewale@nrabc.org",
    careType: "HOSPITAL_VISIT",
    urgency: "LOW",
    status: "RESOLVED",
    subject: "Pediatric Post-Discharge Thanksgiving Visit",
    details:
      "Pastoral follow-up following the complete radiological recovery of 3-year-old Joy from bronchitis.",
    location: "Adeleke Family Residence, Ikeja",
    assignedMinisterId: "min-02",
    assignedMinisterName: "Pastor Ruth Alabi",
    assignedAt: "2026-10-13T10:00:00Z",
    logs: [
      {
        id: "log-106-1",
        caseId: "case-106",
        ministerId: "min-02",
        ministerName: "Pastor Ruth Alabi",
        interactionType: "HOME_VISITATION",
        summary:
          "Rejoiced with the family. Joy is vibrant, eating well, and running happily. Offered thanksgiving prayers.",
        scriptureReferenced: "Psalm 103:2-3 - 'Bless the Lord, O my soul, and forget not all His benefits'",
        createdAt: "2026-10-14T17:00:00Z",
      },
    ],
    createdAt: "2026-10-10T09:00:00Z",
    updatedAt: "2026-10-14T17:00:00Z",
  },
];

const FALLBACK_CARE_STORE = new Map<string, CareCaseItem>(
  INITIAL_CARE_CASES.map((c) => [c.id, c])
);

// -------------------------------------------------------------
// SERVICE METHODS
// -------------------------------------------------------------

/**
 * Calculates real-time pastoral care operational metrics
 */
export async function getCareDashboardMetrics(): Promise<CareDashboardMetrics> {
  const allCases = Array.from(FALLBACK_CARE_STORE.values());

  const totalActiveCases = allCases.filter(
    (c) => c.status !== "RESOLVED" && c.status !== "FOLLOWED_UP"
  ).length;

  const criticalCases = allCases.filter(
    (c) => (c.urgency === "CRITICAL" || c.urgency === "HIGH") && c.status !== "RESOLVED"
  ).length;

  const unassignedTriage = allCases.filter(
    (c) => c.status === "TRIAGE" || !c.assignedMinisterId
  ).length;

  let interactionsThisWeek = 0;
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  for (const c of allCases) {
    for (const l of c.logs) {
      if (new Date(l.createdAt).getTime() >= oneWeekAgo) {
        interactionsThisWeek++;
      }
    }
  }

  const resolvedThisMonth = allCases.filter((c) => c.status === "RESOLVED").length;

  return {
    totalActiveCases,
    criticalCases,
    unassignedTriage,
    interactionsThisWeek,
    resolvedThisMonth,
  };
}

/**
 * Retrieves care cases matching optional filters
 */
export async function getCareCases(filters?: {
  status?: string;
  urgency?: string;
  ministerId?: string;
  search?: string;
}): Promise<CareCaseItem[]> {
  let cases = Array.from(FALLBACK_CARE_STORE.values());

  if (filters?.status && filters.status !== "ALL") {
    cases = cases.filter((c) => c.status === filters.status);
  }

  if (filters?.urgency && filters.urgency !== "ALL") {
    cases = cases.filter((c) => c.urgency === filters.urgency);
  }

  if (filters?.ministerId && filters.ministerId !== "ALL") {
    if (filters.ministerId === "UNASSIGNED") {
      cases = cases.filter((c) => !c.assignedMinisterId);
    } else {
      cases = cases.filter((c) => c.assignedMinisterId === filters.ministerId);
    }
  }

  if (filters?.search) {
    const q = filters.search.toLowerCase().trim();
    cases = cases.filter(
      (c) =>
        c.memberName.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.details.toLowerCase().includes(q) ||
        (c.location && c.location.toLowerCase().includes(q))
    );
  }

  // Sort: Critical first, then newest
  return cases.sort((a, b) => {
    const urgencyOrder: Record<CareUrgency, number> = {
      CRITICAL: 4,
      HIGH: 3,
      MEDIUM: 2,
      LOW: 1,
    };
    const urgDiff = urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
    if (urgDiff !== 0) return urgDiff;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

/**
 * Retrieves a single care case by ID
 */
export async function getCareCaseById(id: string): Promise<CareCaseItem | null> {
  const item = FALLBACK_CARE_STORE.get(id);
  return item || null;
}

/**
 * Returns list of ministers available for pastoral care assignment
 */
export async function getCareMinisters(): Promise<CareMinister[]> {
  const allCases = Array.from(FALLBACK_CARE_STORE.values());
  return CARE_MINISTERS_ROSTER.map((m) => {
    const activeCount = allCases.filter(
      (c) => c.assignedMinisterId === m.id && c.status !== "RESOLVED"
    ).length;
    return {
      ...m,
      activeCaseCount: activeCount,
    };
  });
}

/**
 * Creates a new pastoral care case
 */
export async function createCareCase(
  input: CreateCareCaseInput,
  loggedByName?: string
): Promise<CareCaseItem> {
  const newId = `case-${Date.now().toString().slice(-6)}`;
  const now = new Date().toISOString();

  let assignedMinisterName: string | null = null;
  if (input.assignedMinisterId) {
    const min = CARE_MINISTERS_ROSTER.find((m) => m.id === input.assignedMinisterId);
    if (min) assignedMinisterName = min.name;
  }

  const newCase: CareCaseItem = {
    id: newId,
    memberId: input.memberId || null,
    memberName: input.memberName,
    email: input.email || null,
    phone: input.phone || null,
    careType: input.careType,
    urgency: input.urgency,
    status: input.assignedMinisterId ? "ASSIGNED" : "TRIAGE",
    subject: input.subject,
    details: input.details,
    location: input.location || undefined,
    assignedMinisterId: input.assignedMinisterId || null,
    assignedMinisterName,
    assignedAt: input.assignedMinisterId ? now : null,
    logs: [],
    createdAt: now,
    updatedAt: now,
  };

  FALLBACK_CARE_STORE.set(newId, newCase);
  return newCase;
}

/**
 * Assigns or reallocates a care case to a designated pastor/minister
 */
export async function assignMinisterToCase(
  caseId: string,
  ministerId: string,
  assignedBy = "Senior Pastor"
): Promise<CareCaseItem> {
  const item = FALLBACK_CARE_STORE.get(caseId);
  if (!item) throw new Error("Care case not found");

  const minister = CARE_MINISTERS_ROSTER.find((m) => m.id === ministerId);
  if (!minister) throw new Error("Minister not found");

  const now = new Date().toISOString();
  item.assignedMinisterId = minister.id;
  item.assignedMinisterName = minister.name;
  item.assignedAt = now;
  item.status = item.status === "TRIAGE" ? "ASSIGNED" : item.status;
  item.updatedAt = now;

  // Add system assignment log
  item.logs.unshift({
    id: `log-sys-${Date.now().toString().slice(-5)}`,
    caseId,
    ministerId: minister.id,
    ministerName: minister.name,
    interactionType: "PHONE_CALL",
    summary: `Case assigned to ${minister.name} by ${assignedBy}.`,
    createdAt: now,
  });

  FALLBACK_CARE_STORE.set(caseId, item);
  return item;
}

/**
 * Updates the care status or urgency of an existing case
 */
export async function updateCaseStatus(
  caseId: string,
  status: CareCaseStatus,
  urgency?: CareUrgency
): Promise<CareCaseItem> {
  const item = FALLBACK_CARE_STORE.get(caseId);
  if (!item) throw new Error("Care case not found");

  const now = new Date().toISOString();
  item.status = status;
  if (urgency) item.urgency = urgency;
  item.updatedAt = now;

  FALLBACK_CARE_STORE.set(caseId, item);
  return item;
}

/**
 * Logs a confidential pastoral interaction (call, visit, counseling)
 */
export async function logCareInteraction(
  input: LogCareInteractionInput,
  minister: { id: string; name: string }
): Promise<CareCaseItem> {
  const item = FALLBACK_CARE_STORE.get(input.caseId);
  if (!item) throw new Error("Care case not found");

  const now = new Date().toISOString();
  const newLog: CareInteractionLog = {
    id: `log-${Date.now().toString().slice(-6)}`,
    caseId: input.caseId,
    ministerId: minister.id,
    ministerName: minister.name,
    interactionType: input.interactionType,
    summary: input.summary,
    scriptureReferenced: input.scriptureReferenced || undefined,
    followUpDate: input.followUpDate || undefined,
    createdAt: now,
  };

  item.logs.unshift(newLog);
  if (input.updateStatusTo) {
    item.status = input.updateStatusTo;
  } else if (item.status === "ASSIGNED" || item.status === "TRIAGE") {
    item.status = "IN_PROGRESS";
  }
  item.updatedAt = now;

  FALLBACK_CARE_STORE.set(input.caseId, item);
  return item;
}
