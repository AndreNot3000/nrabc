import { prisma } from "@/shared/db/prisma";
import {
  DepartmentCode,
  DepartmentMeta,
  ChurchVolunteer,
  ServiceSlot,
  VolunteerShiftAssignment,
  SchedulingConflict,
  AssignShiftInput,
  RespondShiftInput,
  VolunteerApplicationInput,
  DEPARTMENTS_CATALOG,
} from "../types/ministry.types";
import { detectSchedulingConflicts } from "./volunteer-conflict.service";

// -------------------------------------------------------------
// 1. DEPARTMENT DIRECTORY METADATA
// -------------------------------------------------------------

export { DEPARTMENTS_CATALOG };

// -------------------------------------------------------------
// 2. CURATED SERVICE SLOTS (Upcoming Sunday & Midweek)
// -------------------------------------------------------------

export const SERVICE_SLOTS_CATALOG: ServiceSlot[] = [
  {
    id: "slot-sun-1",
    name: "First Service (Faith & Glory)",
    date: "2026-10-25",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
  },
  {
    id: "slot-sun-2",
    name: "Second Service (Celebration & Wonders)",
    date: "2026-10-25",
    callTime: "10:00 AM",
    serviceDuration: "10:30 AM - 01:00 PM",
  },
  {
    id: "slot-wed-1",
    name: "Midweek Word Encounter & Communion",
    date: "2026-10-28",
    callTime: "05:30 PM",
    serviceDuration: "06:00 PM - 08:00 PM",
  },
];

// -------------------------------------------------------------
// 3. CURATED VOLUNTEERS ROSTER
// -------------------------------------------------------------

export const VOLUNTEERS_CATALOG: ChurchVolunteer[] = [
  {
    id: "vol-001",
    userId: "usr-member-01",
    name: "Brother Adewale Adeleke",
    email: "adewale@nrabc.org",
    phone: "+234 802 345 6789",
    departmentCode: "USHERS",
    qualifiedRoles: ["Head Usher", "Aisle Captain", "Offering Collector"],
    isAvailable: true,
    joinedYear: 2021,
  },
  {
    id: "vol-002",
    name: "Sister Folake Adeleke",
    email: "folake@nrabc.org",
    phone: "+234 802 345 6788",
    departmentCode: "CHILDREN",
    qualifiedRoles: ["Faith Explorers Lead (Ages 4-7)", "Child Security Gatekeeper"],
    isAvailable: true,
    joinedYear: 2022,
  },
  {
    id: "vol-003",
    name: "Brother Emmanuel Danjuma",
    email: "emmanuel.danjuma@example.com",
    phone: "+234 809 555 1234",
    departmentCode: "TECHNICAL",
    qualifiedRoles: ["Lighting Console Engineer", "Stage Manager"],
    isAvailable: true,
    joinedYear: 2023,
  },
  {
    id: "vol-004",
    name: "Sister Victoria Adeleke",
    email: "victoria.a@example.com",
    phone: "+234 803 777 9900",
    departmentCode: "CHOIR",
    qualifiedRoles: ["Soprano Vocalist", "Praise Leader"],
    isAvailable: true,
    joinedYear: 2020,
  },
  {
    id: "vol-005",
    name: "Brother Chukwudi Obi",
    email: "chukwudi.obi@example.com",
    phone: "+234 802 888 4422",
    departmentCode: "MEDIA",
    qualifiedRoles: ["Main Camera 1 (Center)", "Roaming Camera 2"],
    isAvailable: true,
    joinedYear: 2022,
  },
  {
    id: "vol-006",
    name: "Sister Kemi Oladipo",
    email: "kemi.oladipo@example.com",
    phone: "+234 803 444 1122",
    departmentCode: "GREETERS",
    qualifiedRoles: ["Portico Greeter", "First-Time Guest Host"],
    isAvailable: true,
    joinedYear: 2021,
  },
  {
    id: "vol-007",
    name: "Brother David Okafor",
    email: "david.okafor@example.com",
    phone: "+234 805 123 9988",
    departmentCode: "MEDIA",
    qualifiedRoles: ["Sound Engineer (FOH)", "Livestream Video Switcher"],
    isAvailable: true,
    joinedYear: 2019,
  },
  {
    id: "vol-008",
    name: "Sister Ngozi Eze",
    email: "ngozi.eze@example.com",
    phone: "+234 803 666 5544",
    departmentCode: "PRAYER",
    qualifiedRoles: ["Pre-Service Prayer Intercessor", "Altar Call Counselor"],
    isAvailable: true,
    joinedYear: 2020,
  },
  {
    id: "vol-009",
    name: "Brother Tunde Bakare",
    email: "tunde.bakare@example.com",
    phone: "+234 802 111 8899",
    departmentCode: "USHERS",
    qualifiedRoles: ["Offering Collector", "Aisle Captain"],
    isAvailable: true,
    joinedYear: 2024,
  },
  {
    id: "vol-010",
    name: "Sister Amaka Nwosu",
    email: "amaka.nwosu@example.com",
    phone: "+234 803 333 7711",
    departmentCode: "CHOIR",
    qualifiedRoles: ["Alto Vocalist", "Praise Leader"],
    isAvailable: true,
    joinedYear: 2022,
  },
];

// -------------------------------------------------------------
// 4. IN-MEMORY SHIFT ASSIGNMENTS STORE
// -------------------------------------------------------------

const INITIAL_ASSIGNMENTS: VolunteerShiftAssignment[] = [
  // First Service - Sunday Oct 25
  {
    id: "shift-01",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "USHERS",
    roleName: "Head Usher",
    volunteerId: "vol-001",
    volunteerName: "Brother Adewale Adeleke",
    volunteerPhone: "+234 802 345 6789",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-18T10:00:00Z",
  },
  // Intentional Double-Booking clash for demonstration of conflict detector:
  {
    id: "shift-02",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "MEDIA",
    roleName: "Main Camera 1 (Center)",
    volunteerId: "vol-001",
    volunteerName: "Brother Adewale Adeleke",
    volunteerPhone: "+234 802 345 6789",
    status: "PENDING_CONFIRMATION",
    createdAt: "2026-10-18T11:00:00Z",
    updatedAt: "2026-10-18T11:00:00Z",
  },
  // Sister Victoria substitute request for demonstration:
  {
    id: "shift-03",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "CHOIR",
    roleName: "Soprano Vocalist",
    volunteerId: "vol-004",
    volunteerName: "Sister Victoria Adeleke",
    volunteerPhone: "+234 803 777 9900",
    status: "SUBSTITUTE_REQUESTED",
    substituteRequestedAt: "2026-10-21T09:00:00Z",
    substituteReason: "Urgent interstate family travel to Ogun State.",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-21T09:00:00Z",
  },
  {
    id: "shift-04",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "GREETERS",
    roleName: "Portico Greeter",
    volunteerId: "vol-006",
    volunteerName: "Sister Kemi Oladipo",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T08:00:00Z",
  },
  {
    id: "shift-05",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "TECHNICAL",
    roleName: "Lighting Console Engineer",
    volunteerId: "vol-003",
    volunteerName: "Brother Emmanuel Danjuma",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-18T14:00:00Z",
  },
  {
    id: "shift-06",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "CHILDREN",
    roleName: "Faith Explorers Lead (Ages 4-7)",
    volunteerId: "vol-002",
    volunteerName: "Sister Folake Adeleke",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T10:00:00Z",
  },
  {
    id: "shift-07",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-1",
    slotName: "First Service (Faith & Glory)",
    callTime: "07:30 AM",
    serviceDuration: "08:00 AM - 10:15 AM",
    departmentCode: "PRAYER",
    roleName: "Pre-Service Prayer Intercessor",
    volunteerId: "vol-008",
    volunteerName: "Sister Ngozi Eze",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T12:00:00Z",
  },
  // Second Service - Sunday Oct 25
  {
    id: "shift-08",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-2",
    slotName: "Second Service (Celebration & Wonders)",
    callTime: "10:00 AM",
    serviceDuration: "10:30 AM - 01:00 PM",
    departmentCode: "USHERS",
    roleName: "Aisle Captain",
    volunteerId: "vol-009",
    volunteerName: "Brother Tunde Bakare",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T11:00:00Z",
  },
  {
    id: "shift-09",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-2",
    slotName: "Second Service (Celebration & Wonders)",
    callTime: "10:00 AM",
    serviceDuration: "10:30 AM - 01:00 PM",
    departmentCode: "MEDIA",
    roleName: "Sound Engineer (FOH)",
    volunteerId: "vol-007",
    volunteerName: "Brother David Okafor",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T15:00:00Z",
  },
  {
    id: "shift-10",
    serviceDate: "2026-10-25",
    slotId: "slot-sun-2",
    slotName: "Second Service (Celebration & Wonders)",
    callTime: "10:00 AM",
    serviceDuration: "10:30 AM - 01:00 PM",
    departmentCode: "CHOIR",
    roleName: "Alto Vocalist",
    volunteerId: "vol-010",
    volunteerName: "Sister Amaka Nwosu",
    status: "CONFIRMED",
    createdAt: "2026-10-18T10:00:00Z",
    updatedAt: "2026-10-19T16:00:00Z",
  },
];

const FALLBACK_ASSIGNMENTS_STORE = new Map<string, VolunteerShiftAssignment>(
  INITIAL_ASSIGNMENTS.map((s) => [s.id, s])
);

// -------------------------------------------------------------
// 5. SERVICE METHODS
// -------------------------------------------------------------

/**
 * Returns list of all church departments
 */
export async function getDepartments(): Promise<DepartmentMeta[]> {
  return Object.values(DEPARTMENTS_CATALOG);
}

/**
 * Returns single department metadata by code
 */
export async function getDepartmentByCode(
  code: DepartmentCode
): Promise<DepartmentMeta | null> {
  return DEPARTMENTS_CATALOG[code] || null;
}

/**
 * Returns list of church volunteers (optionally filtered by department)
 */
export async function getVolunteers(
  departmentCode?: DepartmentCode
): Promise<ChurchVolunteer[]> {
  if (departmentCode) {
    return VOLUNTEERS_CATALOG.filter((v) => v.departmentCode === departmentCode);
  }
  return VOLUNTEERS_CATALOG;
}

/**
 * Returns service slots available for scheduling
 */
export async function getServiceSlots(): Promise<ServiceSlot[]> {
  return SERVICE_SLOTS_CATALOG;
}

/**
 * Retrieves shift assignments with optional date/slot/department filtering
 */
export async function getVolunteerShiftAssignments(filters?: {
  date?: string;
  slotId?: string;
  departmentCode?: DepartmentCode | "ALL";
}): Promise<VolunteerShiftAssignment[]> {
  let list = Array.from(FALLBACK_ASSIGNMENTS_STORE.values());

  if (filters?.date) {
    list = list.filter((s) => s.serviceDate === filters.date);
  }

  if (filters?.slotId && filters.slotId !== "ALL") {
    list = list.filter((s) => s.slotId === filters.slotId);
  }

  if (filters?.departmentCode && filters.departmentCode !== "ALL") {
    list = list.filter((s) => s.departmentCode === filters.departmentCode);
  }

  return list.sort((a, b) => new Date(a.callTime).getTime() - new Date(b.callTime).getTime());
}

/**
 * Runs conflict detection engine across current assignments
 */
export async function getSchedulingConflicts(date?: string): Promise<SchedulingConflict[]> {
  const allAssignments = Array.from(FALLBACK_ASSIGNMENTS_STORE.values());
  const scoped = date ? allAssignments.filter((a) => a.serviceDate === date) : allAssignments;
  return detectSchedulingConflicts(scoped, DEPARTMENTS_CATALOG);
}

/**
 * Assigns a volunteer to a shift slot
 */
export async function assignVolunteerToShift(
  input: AssignShiftInput
): Promise<VolunteerShiftAssignment> {
  const volunteer = VOLUNTEERS_CATALOG.find((v) => v.id === input.volunteerId);
  if (!volunteer) throw new Error("Volunteer not found");

  const slot = SERVICE_SLOTS_CATALOG.find((s) => s.id === input.slotId);
  if (!slot) throw new Error("Service slot not found");

  const newId = `shift-${Date.now().toString().slice(-6)}`;
  const now = new Date().toISOString();

  const newAssignment: VolunteerShiftAssignment = {
    id: newId,
    serviceDate: input.serviceDate || slot.date,
    slotId: slot.id,
    slotName: slot.name,
    callTime: slot.callTime,
    serviceDuration: slot.serviceDuration,
    departmentCode: input.departmentCode,
    roleName: input.roleName,
    volunteerId: volunteer.id,
    volunteerName: volunteer.name,
    volunteerPhone: volunteer.phone,
    status: "PENDING_CONFIRMATION",
    notes: input.notes,
    createdAt: now,
    updatedAt: now,
  };

  FALLBACK_ASSIGNMENTS_STORE.set(newId, newAssignment);
  return newAssignment;
}

/**
 * Responds to a shift assignment (Confirm, Request Substitute, Decline)
 */
export async function respondToShiftAssignment(
  input: RespondShiftInput
): Promise<VolunteerShiftAssignment> {
  const assignment = FALLBACK_ASSIGNMENTS_STORE.get(input.assignmentId);
  if (!assignment) throw new Error("Shift assignment not found");

  const now = new Date().toISOString();
  assignment.status = input.status;
  if (input.status === "SUBSTITUTE_REQUESTED") {
    assignment.substituteRequestedAt = now;
    assignment.substituteReason = input.substituteReason || "Personal scheduling conflict";
  }
  assignment.updatedAt = now;

  FALLBACK_ASSIGNMENTS_STORE.set(input.assignmentId, assignment);
  return assignment;
}

/**
 * Submits a new member volunteer application to join a department
 */
export async function submitVolunteerApplication(
  input: VolunteerApplicationInput
): Promise<{ success: boolean; applicationId: string; message: string }> {
  const appId = `app-vol-${Date.now().toString().slice(-6)}`;
  const dept = DEPARTMENTS_CATALOG[input.departmentCode];

  // Can log audit event or notify department leader
  return {
    success: true,
    applicationId: appId,
    message: `Thank you for answering the call! Your volunteer application for ${dept.name} has been submitted to ${dept.leaderName}. The team coordinator will contact you for orientation.`,
  };
}
