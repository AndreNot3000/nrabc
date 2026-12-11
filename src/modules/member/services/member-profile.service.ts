import { prisma } from "@/shared/db/prisma";
import {
  UserProfile,
  FamilyUnit,
  FamilyMemberProfile,
  UpdateProfileInput,
  AddFamilyMemberInput,
  FamilyRoleType,
} from "../types/member.types";

// In-memory fallback repository for offline/development environments
const FALLBACK_PROFILES = new Map<string, UserProfile>([
  [
    "usr-member-01",
    {
      id: "usr-member-01",
      email: "member@nrabc.org",
      firstName: "Brother John",
      lastName: "Doe",
      phone: "+234 803 123 4567",
      avatarUrl: null,
      role: "MEMBER",
      membershipStatus: "ACTIVE",
      dateOfBirth: "1988-04-12",
      anniversaryDate: "2015-11-20",
      baptismDate: "2016-01-10",
      address: "Plot 14 Victoria Garden City",
      city: "Lekki, Lagos",
      emergencyContactName: "Sarah Doe",
      emergencyContactPhone: "+234 803 987 6543",
      family: {
        id: "fam-doe-01",
        familyName: "The Doe Household",
        address: "Plot 14 Victoria Garden City, Lekki, Lagos",
        primaryUserId: "usr-member-01",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        members: [
          {
            id: "fm-01",
            familyId: "fam-doe-01",
            name: "John Doe",
            role: "PRIMARY",
            dateOfBirth: "1988-04-12",
            allergiesNotes: "No known allergies",
            checkInCode: "SEC-1001",
          },
          {
            id: "fm-02",
            familyId: "fam-doe-01",
            name: "Sarah Doe",
            role: "SPOUSE",
            dateOfBirth: "1990-08-25",
            allergiesNotes: "Penicillin sensitivity",
            checkInCode: "SEC-1002",
          },
          {
            id: "fm-03",
            familyId: "fam-doe-01",
            name: "Samuel Doe",
            role: "CHILD",
            dateOfBirth: "2019-05-14",
            allergiesNotes: "Peanut allergy (mild) - carry antihistamine",
            checkInCode: "SEC-7821",
          },
          {
            id: "fm-04",
            familyId: "fam-doe-01",
            name: "Joy Doe",
            role: "CHILD",
            dateOfBirth: "2022-09-03",
            allergiesNotes: "None",
            checkInCode: "SEC-4190",
          },
        ],
      },
    },
  ],
  [
    "usr-admin-01",
    {
      id: "usr-admin-01",
      email: "admin@nrabc.org",
      firstName: "Admin",
      lastName: "Overseer",
      phone: "+234 802 000 1122",
      avatarUrl: null,
      role: "SUPER_ADMIN",
      membershipStatus: "ACTIVE",
      dateOfBirth: "1980-01-15",
      anniversaryDate: "2008-06-14",
      baptismDate: "2000-04-20",
      address: "12 Sanctuary Way",
      city: "Ikeja, Lagos",
      emergencyContactName: "Grace Overseer",
      emergencyContactPhone: "+234 802 000 1123",
      family: {
        id: "fam-admin-01",
        familyName: "The Overseer Household",
        address: "12 Sanctuary Way, Ikeja, Lagos",
        primaryUserId: "usr-admin-01",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        members: [
          {
            id: "fm-adm-01",
            familyId: "fam-admin-01",
            name: "Admin Overseer",
            role: "PRIMARY",
            dateOfBirth: "1980-01-15",
            allergiesNotes: "",
            checkInCode: "SEC-9001",
          },
        ],
      },
    },
  ],
  [
    "usr-pastor-01",
    {
      id: "usr-pastor-01",
      email: "pastor@nrabc.org",
      firstName: "David",
      lastName: "Emmanuel",
      phone: "+234 803 777 8899",
      avatarUrl: null,
      role: "PASTOR",
      membershipStatus: "ACTIVE",
      dateOfBirth: "1975-10-04",
      anniversaryDate: "2002-12-18",
      baptismDate: "1993-08-15",
      address: "Pastoral Lodge, Church Campus",
      city: "Victoria Island, Lagos",
      emergencyContactName: "Hannah Emmanuel",
      emergencyContactPhone: "+234 803 777 8890",
      family: {
        id: "fam-pastor-01",
        familyName: "The Emmanuel Family",
        address: "Pastoral Lodge, Church Campus, Victoria Island, Lagos",
        primaryUserId: "usr-pastor-01",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        members: [
          {
            id: "fm-pst-01",
            familyId: "fam-pastor-01",
            name: "David Emmanuel",
            role: "PRIMARY",
            dateOfBirth: "1975-10-04",
            allergiesNotes: "",
            checkInCode: "SEC-3001",
          },
          {
            id: "fm-pst-02",
            familyId: "fam-pastor-01",
            name: "Hannah Emmanuel",
            role: "SPOUSE",
            dateOfBirth: "1979-03-22",
            allergiesNotes: "",
            checkInCode: "SEC-3002",
          },
          {
            id: "fm-pst-03",
            familyId: "fam-pastor-01",
            name: "Joshua Emmanuel",
            role: "CHILD",
            dateOfBirth: "2010-07-11",
            allergiesNotes: "Asthma inhaler required for sports",
            checkInCode: "SEC-3003",
          },
        ],
      },
    },
  ],
  [
    "usr-finance-01",
    {
      id: "usr-finance-01",
      email: "finance@nrabc.org",
      firstName: "Angela",
      lastName: "Martins",
      phone: "+234 805 444 3322",
      avatarUrl: null,
      role: "FINANCE_OFFICER",
      membershipStatus: "ACTIVE",
      dateOfBirth: "1985-02-28",
      anniversaryDate: "2012-04-07",
      baptismDate: "2005-11-20",
      address: "18 Admiralty Way",
      city: "Lekki Phase 1, Lagos",
      emergencyContactName: "Dele Martins",
      emergencyContactPhone: "+234 805 444 3323",
      family: null,
    },
  ],
]);

function generateCheckInCode(): string {
  return `SEC-${Math.floor(1000 + Math.random() * 9000)}`;
}

/**
 * Retrieves the full profile of a member including their linked family unit
 */
export async function getMemberProfile(userId: string): Promise<UserProfile | null> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        familyMemberships: {
          include: {
            family: {
              include: {
                members: {
                  include: {
                    user: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (user) {
      // Find linked family if any
      let family: FamilyUnit | null = null;
      const primaryMembership = user.familyMemberships[0];

      if (primaryMembership && primaryMembership.family) {
        const fam = primaryMembership.family;
        family = {
          id: fam.id,
          familyName: fam.familyName,
          address: fam.address || undefined,
          primaryUserId: user.id,
          createdAt: fam.createdAt.toISOString(),
          updatedAt: fam.updatedAt.toISOString(),
          members: fam.members.map((m) => ({
            id: m.id,
            familyId: fam.id,
            name: m.user ? `${m.user.firstName} ${m.user.lastName}` : "Household Member",
            role: m.familyRole as FamilyRoleType,
            checkInCode: generateCheckInCode(),
          })),
        };
      }

      return {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone || undefined,
        avatarUrl: user.avatarUrl,
        role: user.role,
        membershipStatus: user.membershipStatus,
        family,
      };
    }
  } catch (err) {
    console.warn("Database unavailable for profile lookup; querying in-memory fallback for:", userId);
  }

  // Fallback map check
  const fallback = FALLBACK_PROFILES.get(userId);
  if (fallback) {
    return fallback;
  }

  // Default fallback for any newly registered or unknown user ID
  return {
    id: userId,
    email: "member@nrabc.org",
    firstName: "Brother",
    lastName: "Member",
    phone: "+234 800 000 0000",
    avatarUrl: null,
    role: "MEMBER",
    membershipStatus: "ACTIVE",
    family: null,
  };
}

/**
 * Updates a member's personal contact and spiritual milestone profile
 */
export async function updateMemberProfile(
  userId: string,
  input: UpdateProfileInput
): Promise<UserProfile> {
  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        phone: input.phone?.trim() || null,
      },
    });

    // Also update fallback cache
    const existing = FALLBACK_PROFILES.get(userId);
    const updatedProfile: UserProfile = {
      ...(existing || {
        id: updated.id,
        email: updated.email,
        role: updated.role,
        membershipStatus: updated.membershipStatus,
        avatarUrl: updated.avatarUrl,
      }),
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      phone: input.phone?.trim() || undefined,
      dateOfBirth: input.dateOfBirth?.trim() || undefined,
      anniversaryDate: input.anniversaryDate?.trim() || undefined,
      baptismDate: input.baptismDate?.trim() || undefined,
      address: input.address?.trim() || undefined,
      city: input.city?.trim() || undefined,
      emergencyContactName: input.emergencyContactName?.trim() || undefined,
      emergencyContactPhone: input.emergencyContactPhone?.trim() || undefined,
    };

    FALLBACK_PROFILES.set(userId, updatedProfile);
    return updatedProfile;
  } catch (err) {
    console.warn("Database unavailable; updating profile in in-memory repository for:", userId);

    const existing = FALLBACK_PROFILES.get(userId) || {
      id: userId,
      email: "member@nrabc.org",
      role: "MEMBER",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      firstName: input.firstName,
      lastName: input.lastName,
    };

    const updatedProfile: UserProfile = {
      ...existing,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      phone: input.phone?.trim() || undefined,
      dateOfBirth: input.dateOfBirth?.trim() || undefined,
      anniversaryDate: input.anniversaryDate?.trim() || undefined,
      baptismDate: input.baptismDate?.trim() || undefined,
      address: input.address?.trim() || undefined,
      city: input.city?.trim() || undefined,
      emergencyContactName: input.emergencyContactName?.trim() || undefined,
      emergencyContactPhone: input.emergencyContactPhone?.trim() || undefined,
    };

    FALLBACK_PROFILES.set(userId, updatedProfile);
    return updatedProfile;
  }
}

/**
 * Creates or updates a household family unit
 */
export async function saveFamilyUnit(
  userId: string,
  familyName: string,
  address?: string
): Promise<FamilyUnit> {
  const profile = await getMemberProfile(userId);
  const now = new Date().toISOString();

  if (profile?.family) {
    // Update existing family
    profile.family.familyName = familyName.trim();
    if (address !== undefined) {
      profile.family.address = address.trim();
    }
    profile.family.updatedAt = now;
    FALLBACK_PROFILES.set(userId, profile);
    return profile.family;
  }

  // Create new family unit
  const newFamily: FamilyUnit = {
    id: `fam-${Date.now()}`,
    familyName: familyName.trim(),
    address: address?.trim() || profile?.address || undefined,
    primaryUserId: userId,
    createdAt: now,
    updatedAt: now,
    members: [
      {
        id: `fm-${Date.now()}-1`,
        familyId: `fam-${Date.now()}`,
        name: profile ? `${profile.firstName} ${profile.lastName}` : "Household Head",
        role: "PRIMARY",
        dateOfBirth: profile?.dateOfBirth,
        allergiesNotes: "No known allergies",
        checkInCode: generateCheckInCode(),
      },
    ],
  };

  if (profile) {
    profile.family = newFamily;
    FALLBACK_PROFILES.set(userId, profile);
  }

  return newFamily;
}

/**
 * Adds a new member (Spouse, Child, Dependent) to the user's family unit
 */
export async function addFamilyMember(
  userId: string,
  input: AddFamilyMemberInput
): Promise<FamilyMemberProfile> {
  let profile = await getMemberProfile(userId);

  if (!profile?.family) {
    // Automatically initialize family unit if not created yet
    const familyName = profile ? `The ${profile.lastName} Household` : "The Family Household";
    await saveFamilyUnit(userId, familyName, profile?.address);
    profile = await getMemberProfile(userId);
  }

  if (!profile || !profile.family) {
    throw new Error("Unable to initialize family unit");
  }

  const newMember: FamilyMemberProfile = {
    id: `fm-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    familyId: profile.family.id,
    name: input.name.trim(),
    role: input.role,
    dateOfBirth: input.dateOfBirth?.trim() || undefined,
    allergiesNotes: input.allergiesNotes?.trim() || undefined,
    checkInCode: generateCheckInCode(),
  };

  profile.family.members.push(newMember);
  profile.family.updatedAt = new Date().toISOString();
  FALLBACK_PROFILES.set(userId, profile);

  return newMember;
}

/**
 * Removes a member from the user's family unit
 */
export async function removeFamilyMember(
  userId: string,
  memberId: string
): Promise<{ success: boolean }> {
  const profile = await getMemberProfile(userId);

  if (!profile?.family) {
    return { success: false };
  }

  // Prevent deleting PRIMARY account holder
  const targetMember = profile.family.members.find((m) => m.id === memberId);
  if (targetMember?.role === "PRIMARY") {
    throw new Error("Cannot remove primary household account holder.");
  }

  profile.family.members = profile.family.members.filter((m) => m.id !== memberId);
  profile.family.updatedAt = new Date().toISOString();
  FALLBACK_PROFILES.set(userId, profile);

  return { success: true };
}
