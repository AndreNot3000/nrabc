import {
  ChildRecord,
  ChildCheckInSession,
  ClassroomDepartment,
  CheckInChildInput,
} from "../types/child-security.types";

// In-memory fallback repository for child records & check-in sessions
const FALLBACK_CHILDREN: ChildRecord[] = [
  {
    id: "ch-01",
    firstName: "David",
    lastName: "Doe",
    age: 5,
    classroom: "EXPLORERS",
    securityPin: "SEC-4921",
    parentName: "John Doe",
    parentPhone: "+234 802 345 6789",
    parentEmail: "member@nrabc.org",
    allergies: "Peanuts & Tree Nuts",
    specialMedicalNotes: "EpiPen kept in teachers desk",
    emergencyContactName: "Jane Doe",
    emergencyContactPhone: "+234 802 345 6780",
  },
  {
    id: "ch-02",
    firstName: "Sarah",
    lastName: "Doe",
    age: 2,
    classroom: "TODDLERS",
    securityPin: "SEC-4921",
    parentName: "John Doe",
    parentPhone: "+234 802 345 6789",
    parentEmail: "member@nrabc.org",
    allergies: undefined,
    specialMedicalNotes: "Diaper bag labeled 'Sarah Doe' in cubby #4",
    emergencyContactName: "Jane Doe",
    emergencyContactPhone: "+234 802 345 6780",
  },
  {
    id: "ch-03",
    firstName: "Elijah",
    lastName: "Adeleke",
    age: 9,
    classroom: "DISCIPLES",
    securityPin: "SEC-8812",
    parentName: "Bishop Kingsley Adeleke",
    parentPhone: "+234 803 999 1122",
    allergies: undefined,
    specialMedicalNotes: "Asthma inhaler in blue backpack",
    emergencyContactName: "Grace Adeleke",
    emergencyContactPhone: "+234 803 999 1123",
  },
  {
    id: "ch-04",
    firstName: "Hannah",
    lastName: "Emmanuel",
    age: 6,
    classroom: "EXPLORERS",
    securityPin: "SEC-1104",
    parentName: "Pastor David Emmanuel",
    parentPhone: "+234 803 123 4567",
    parentEmail: "pastor@nrabc.org",
    allergies: undefined,
    specialMedicalNotes: undefined,
    emergencyContactName: "Pastor Mrs. Grace Emmanuel",
    emergencyContactPhone: "+234 803 123 4568",
  },
  {
    id: "ch-05",
    firstName: "Daniel",
    lastName: "Okonkwo",
    age: 3,
    classroom: "TODDLERS",
    securityPin: "SEC-7339",
    parentName: "Deaconess Angela Okonkwo",
    parentPhone: "+234 805 111 4455",
    allergies: "Lactose Intolerant",
    specialMedicalNotes: "Soy milk provided in lunch box",
  },
];

// Active sessions map
const SESSIONS_STORE = new Map<string, ChildCheckInSession>();

// Seed active sessions for today
const today = new Date();
const timeString = (hoursAgo: number, minutesAgo: number) => {
  const d = new Date(Date.now() - (hoursAgo * 3600000 + minutesAgo * 60000));
  return d.toISOString();
};

SESSIONS_STORE.set("sess-01", {
  id: "sess-01",
  childId: "ch-01",
  childName: "David Doe",
  age: 5,
  classroom: "EXPLORERS",
  securityPin: "SEC-4921",
  parentName: "John Doe",
  parentPhone: "+234 802 345 6789",
  allergies: "Peanuts & Tree Nuts",
  specialMedicalNotes: "EpiPen kept in teachers desk",
  checkedInAt: timeString(1, 45), // 1h 45m ago
  status: "CHECKED_IN",
  checkedInByStaff: "Sister Ruth (Head Teacher)",
});

SESSIONS_STORE.set("sess-02", {
  id: "sess-02",
  childId: "ch-02",
  childName: "Sarah Doe",
  age: 2,
  classroom: "TODDLERS",
  securityPin: "SEC-4921",
  parentName: "John Doe",
  parentPhone: "+234 802 345 6789",
  allergies: undefined,
  specialMedicalNotes: "Diaper bag labeled 'Sarah Doe' in cubby #4",
  checkedInAt: timeString(1, 42),
  status: "CHECKED_IN",
  checkedInByStaff: "Sister Ruth (Head Teacher)",
});

SESSIONS_STORE.set("sess-03", {
  id: "sess-03",
  childId: "ch-03",
  childName: "Elijah Adeleke",
  age: 9,
  classroom: "DISCIPLES",
  securityPin: "SEC-8812",
  parentName: "Bishop Kingsley Adeleke",
  parentPhone: "+234 803 999 1122",
  allergies: undefined,
  specialMedicalNotes: "Asthma inhaler in blue backpack",
  checkedInAt: timeString(1, 20),
  status: "CHECKED_IN",
  checkedInByStaff: "Brother Timothy (Youth Lead)",
});

SESSIONS_STORE.set("sess-04", {
  id: "sess-04",
  childId: "ch-05",
  childName: "Daniel Okonkwo",
  age: 3,
  classroom: "TODDLERS",
  securityPin: "SEC-7339",
  parentName: "Deaconess Angela Okonkwo",
  parentPhone: "+234 805 111 4455",
  allergies: "Lactose Intolerant",
  specialMedicalNotes: "Soy milk provided in lunch box",
  checkedInAt: timeString(2, 10),
  status: "CHECKED_IN",
  checkedInByStaff: "Sister Ruth (Head Teacher)",
});

SESSIONS_STORE.set("sess-05", {
  id: "sess-05",
  childId: "ch-04",
  childName: "Hannah Emmanuel",
  age: 6,
  classroom: "EXPLORERS",
  securityPin: "SEC-1104",
  parentName: "Pastor David Emmanuel",
  parentPhone: "+234 803 123 4567",
  checkedInAt: timeString(3, 0),
  checkedOutAt: timeString(0, 30),
  status: "CHECKED_OUT",
  checkedInByStaff: "Sister Ruth (Head Teacher)",
  pickedUpByParent: "Pastor Mrs. Grace Emmanuel",
});

/**
 * Returns all registered children in the church directory
 */
export async function getRegisteredChildren(): Promise<ChildRecord[]> {
  return [...FALLBACK_CHILDREN];
}

/**
 * Returns active check-in sessions filtered optionally by classroom
 */
export async function getSundaySchoolSessions(
  classroom?: ClassroomDepartment
): Promise<{
  sessions: ChildCheckInSession[];
  stats: {
    totalCheckedIn: number;
    toddlersCount: number;
    explorersCount: number;
    disciplesCount: number;
    medicalAlertCount: number;
  };
}> {
  let list = Array.from(SESSIONS_STORE.values());

  if (classroom) {
    list = list.filter((s) => s.classroom === classroom);
  }

  // Calculate statistics across all active sessions
  const allActive = Array.from(SESSIONS_STORE.values()).filter(
    (s) => s.status === "CHECKED_IN"
  );
  const totalCheckedIn = allActive.length;
  const toddlersCount = allActive.filter((s) => s.classroom === "TODDLERS").length;
  const explorersCount = allActive.filter((s) => s.classroom === "EXPLORERS").length;
  const disciplesCount = allActive.filter((s) => s.classroom === "DISCIPLES").length;
  const medicalAlertCount = allActive.filter(
    (s) => Boolean(s.allergies) || Boolean(s.specialMedicalNotes)
  ).length;

  return {
    sessions: list.sort((a, b) => {
      // Checked in first, then newest
      if (a.status !== b.status) {
        return a.status === "CHECKED_IN" ? -1 : 1;
      }
      return new Date(b.checkedInAt).getTime() - new Date(a.checkedInAt).getTime();
    }),
    stats: {
      totalCheckedIn,
      toddlersCount,
      explorersCount,
      disciplesCount,
      medicalAlertCount,
    },
  };
}

/**
 * Checks in a child, generating a matching parent pickup security PIN
 */
export async function checkInChild(
  input: CheckInChildInput,
  staffName = "Sunday School Teacher"
): Promise<{ success: boolean; session?: ChildCheckInSession; error?: string }> {
  try {
    if (!input.childName || !input.childName.trim()) {
      return { success: false, error: "Child name is required." };
    }
    if (!input.parentName || !input.parentPhone) {
      return { success: false, error: "Parent contact details are required." };
    }

    // Generate security PIN (e.g. SEC-5829)
    const pin =
      input.customPin?.trim().toUpperCase() ||
      `SEC-${Math.floor(1000 + Math.random() * 9000)}`;

    const sessionId = `sess-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const session: ChildCheckInSession = {
      id: sessionId,
      childId: `ch-${Date.now()}`,
      childName: input.childName.trim(),
      age: input.age || 4,
      classroom: input.classroom,
      securityPin: pin,
      parentName: input.parentName.trim(),
      parentPhone: input.parentPhone.trim(),
      allergies: input.allergies?.trim() || undefined,
      specialMedicalNotes: input.specialMedicalNotes?.trim() || undefined,
      checkedInAt: new Date().toISOString(),
      status: "CHECKED_IN",
      checkedInByStaff: staffName,
    };

    SESSIONS_STORE.set(sessionId, session);

    return { success: true, session };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to check in child." };
  }
}

/**
 * Verifies parent claim ticket PIN and authorizes child release
 */
export async function verifyAndCheckOutChild(
  sessionId: string,
  inputPin: string,
  staffName = "Sunday School Teacher"
): Promise<{
  success: boolean;
  session?: ChildCheckInSession;
  error?: string;
  isPinMismatch?: boolean;
}> {
  const session = SESSIONS_STORE.get(sessionId);
  if (!session) {
    return { success: false, error: "Child session not found." };
  }

  if (session.status === "CHECKED_OUT") {
    return {
      success: false,
      error: `Child was already picked up at ${new Date(
        session.checkedOutAt || Date.now()
      ).toLocaleTimeString()}`,
    };
  }

  // Normalize PIN comparison (handles both "SEC-4921" or "4921")
  const cleanInput = inputPin.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const cleanExpected = session.securityPin.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");

  // Also allow matching if user typed just the digits: e.g. "4921" vs "SEC4921"
  const isMatch =
    cleanInput === cleanExpected ||
    (cleanExpected.startsWith("SEC") && cleanExpected.substring(3) === cleanInput);

  if (!isMatch) {
    return {
      success: false,
      isPinMismatch: true,
      error:
        "SECURITY ALERT: The provided PIN does not match the parent claim credential! Do not release child.",
    };
  }

  // Authorized checkout
  session.status = "CHECKED_OUT";
  session.checkedOutAt = new Date().toISOString();
  session.pickedUpByParent = session.parentName;
  SESSIONS_STORE.set(sessionId, session);

  return { success: true, session };
}

/**
 * Reverts child checkout (undo accidental pickup)
 */
export async function undoChildCheckOut(sessionId: string): Promise<{
  success: boolean;
  session?: ChildCheckInSession;
  error?: string;
}> {
  const session = SESSIONS_STORE.get(sessionId);
  if (!session) {
    return { success: false, error: "Child session not found." };
  }

  session.status = "CHECKED_IN";
  session.checkedOutAt = undefined;
  session.pickedUpByParent = undefined;
  SESSIONS_STORE.set(sessionId, session);

  return { success: true, session };
}
