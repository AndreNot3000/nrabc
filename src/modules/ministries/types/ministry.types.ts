export type DepartmentCode =
  | "USHERS"
  | "CHOIR"
  | "MEDIA"
  | "GREETERS"
  | "TECHNICAL"
  | "CHILDREN"
  | "PRAYER";

export type ShiftStatus =
  | "CONFIRMED"
  | "PENDING_CONFIRMATION"
  | "SUBSTITUTE_REQUESTED"
  | "DECLINED";

export type ConflictSeverity = "CRITICAL_OVERLAP" | "FATIGUE_WARNING" | "UNDERSTAFFED_ALERT";

export interface DepartmentMeta {
  code: DepartmentCode;
  name: string;
  tagline: string;
  description: string;
  leaderName: string;
  leaderTitle: string;
  leaderEmail: string;
  meetingTime: string; // e.g. "Saturdays 04:00 PM"
  minStaffRequired: number; // e.g. 6 ushers per service
  roles: string[]; // e.g. ["Aisle Captain", "Offering Collector", "VIP Protocol"]
  badgeColor: string;
  iconName: string;
}

export const DEPARTMENTS_CATALOG: Record<DepartmentCode, DepartmentMeta> = {
  USHERS: {
    code: "USHERS",
    name: "Ushers & Protocol Guild",
    tagline: "Excellence in Sanctuary Order & Welcome",
    description:
      "Creating an atmosphere of reverence, warmth, and orderly flow from the entrance doors to the main sanctuary seating.",
    leaderName: "Deacon Philip Adebayo",
    leaderTitle: "Head of Protocol & Sanctuary Order",
    leaderEmail: "ushers@nrabc.org",
    meetingTime: "Every Saturday at 04:30 PM",
    minStaffRequired: 8,
    roles: [
      "Head Usher",
      "Aisle Captain",
      "Offering Collector",
      "VIP Protocol Host",
      "Emergency Exit Monitor",
    ],
    badgeColor: "border-gold/40 text-gold bg-gold/10",
    iconName: "Users",
  },
  CHOIR: {
    code: "CHOIR",
    name: "Voices of Grace Choir & Orchestra",
    tagline: "Atmosphere of Prophetic Worship & Praise",
    description:
      "Leading God's congregation into the Holy of Holies through choral excellence, prophetic psalmody, and skilled instrumentation.",
    leaderName: "Minister Deborah Adeleke",
    leaderTitle: "Music Director & Worship Pastor",
    leaderEmail: "music@nrabc.org",
    meetingTime: "Thursdays at 06:30 PM & Saturdays at 05:00 PM",
    minStaffRequired: 12,
    roles: [
      "Praise Leader",
      "Soprano Vocalist",
      "Alto Vocalist",
      "Tenor Vocalist",
      "Lead Keyboardist",
      "Drummer",
      "Bass Guitarist",
    ],
    badgeColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
    iconName: "Music",
  },
  MEDIA: {
    code: "MEDIA",
    name: "Media, Broadcast & Creative Arts",
    tagline: "Broadcasting the Gospel to the Nations",
    description:
      "Engineering live streaming, multicam cinematography, stage visual projections, sound optimization, and digital archives.",
    leaderName: "Brother Toluwanimi Alabi",
    leaderTitle: "Director of Media & Livestream Engineering",
    leaderEmail: "media@nrabc.org",
    meetingTime: "Saturdays at 03:00 PM (Rigging & Sound Check)",
    minStaffRequired: 6,
    roles: [
      "Livestream Video Switcher",
      "Main Camera 1 (Center)",
      "Roaming Camera 2",
      "Sound Engineer (FOH)",
      "Visuals & Lyrics Projection",
      "Online Chat Moderator",
    ],
    badgeColor: "border-sky-500/40 text-sky-400 bg-sky-500/10",
    iconName: "Camera",
  },
  GREETERS: {
    code: "GREETERS",
    name: "Hospitality & Greeters Team",
    tagline: "The First Smile of Christ's Love",
    description:
      "Welcoming first-time guests, guiding visitors to their seats, assisting mothers with prams, and staffing the Welcome Center.",
    leaderName: "Sister Kemi Oladipo",
    leaderTitle: "First Impressions Lead",
    leaderEmail: "welcome@nrabc.org",
    meetingTime: "Saturdays at 04:00 PM",
    minStaffRequired: 6,
    roles: [
      "Portico Greeter",
      "First-Time Guest Host",
      "Information Desk Guide",
      "Sanctuary Entrance Host",
    ],
    badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    iconName: "HeartHandshake",
  },
  TECHNICAL: {
    code: "TECHNICAL",
    name: "Technical, Stage & Facilities",
    tagline: "Infrastructure of Divine Worship",
    description:
      "Lighting design, stage rigging, power redundancy (dual generators), acoustic dampening, and climate comfort systems.",
    leaderName: "Deacon Victor Danjuma",
    leaderTitle: "Technical & Facilities Director",
    leaderEmail: "tech@nrabc.org",
    meetingTime: "Saturdays at 02:00 PM",
    minStaffRequired: 4,
    roles: [
      "Lighting Console Engineer",
      "Stage Manager",
      "Power & Generator Engineer",
      "Climate & HVAC Lead",
    ],
    badgeColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
    iconName: "Wrench",
  },
  CHILDREN: {
    code: "CHILDREN",
    name: "Kingdom Kids Sunday School",
    tagline: "Nurturing Generations in Truth",
    description:
      "Loving biblical instruction, crafts, memory verses, and secure classroom supervision for ages 1 through 12.",
    leaderName: "Sister Blessing Eze",
    leaderTitle: "Children's Ministry Director",
    leaderEmail: "kids@nrabc.org",
    meetingTime: "Saturdays at 04:00 PM",
    minStaffRequired: 6,
    roles: [
      "Toddlers Lead (Ages 1-3)",
      "Faith Explorers Lead (Ages 4-7)",
      "Junior Disciples Lead (Ages 8-12)",
      "Child Security Gatekeeper",
    ],
    badgeColor: "border-rose-500/40 text-rose-400 bg-rose-500/10",
    iconName: "Baby",
  },
  PRAYER: {
    code: "PRAYER",
    name: "Intercessory Altar & Warfare",
    tagline: "Continuous Fire on the Altar",
    description:
      "Pre-service prayer cover, altar counseling, midnight warfare vigils, and standing in the gap for every member petition.",
    leaderName: "Pastor Ruth Alabi",
    leaderTitle: "Intercessory Pastor & Prayer Coordinator",
    leaderEmail: "prayer@nrabc.org",
    meetingTime: "Daily at 06:00 AM & Saturdays at 07:00 AM",
    minStaffRequired: 6,
    roles: [
      "Pre-Service Prayer Intercessor",
      "Altar Call Counselor",
      "Emergency Warfare Intercessor",
    ],
    badgeColor: "border-blue-500/40 text-blue-400 bg-blue-500/10",
    iconName: "Flame",
  },
};

export interface ChurchVolunteer {
  id: string;
  userId?: string | null;
  name: string;
  email: string;
  phone: string;
  departmentCode: DepartmentCode;
  qualifiedRoles: string[];
  isAvailable: boolean;
  avatarUrl?: string;
  joinedYear: number;
}

export interface ServiceSlot {
  id: string;
  name: string; // e.g. "First Service (Faith & Glory)", "Second Service (Celebration)", "Midweek Communion"
  date: string; // "YYYY-MM-DD"
  callTime: string; // "07:30 AM"
  serviceDuration: string; // "08:00 AM - 10:15 AM"
}

export interface VolunteerShiftAssignment {
  id: string;
  serviceDate: string; // "YYYY-MM-DD"
  slotId: string;
  slotName: string;
  callTime: string;
  serviceDuration: string;
  departmentCode: DepartmentCode;
  roleName: string;
  volunteerId: string;
  volunteerName: string;
  volunteerPhone?: string;
  status: ShiftStatus;
  notes?: string;
  substituteRequestedAt?: string;
  substituteReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SchedulingConflict {
  id: string;
  severity: ConflictSeverity;
  volunteerId?: string;
  volunteerName?: string;
  departmentCode?: DepartmentCode;
  slotId?: string;
  date: string;
  title: string;
  description: string;
  conflictingShiftIds: string[];
}

export interface VolunteerApplicationInput {
  fullName: string;
  email: string;
  phone: string;
  departmentCode: DepartmentCode;
  spiritualGifts?: string;
  experienceNotes?: string;
  preferredServiceTime?: string;
}

export interface AssignShiftInput {
  serviceDate: string;
  slotId: string;
  departmentCode: DepartmentCode;
  roleName: string;
  volunteerId: string;
  notes?: string;
}

export interface RespondShiftInput {
  assignmentId: string;
  status: ShiftStatus;
  substituteReason?: string;
}
