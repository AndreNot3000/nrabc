export type FamilyRoleType = "PRIMARY" | "SPOUSE" | "CHILD" | "DEPENDENT";

export interface FamilyMemberProfile {
  id: string;
  familyId: string;
  name: string;
  role: FamilyRoleType;
  dateOfBirth?: string;
  allergiesNotes?: string;
  checkInCode: string; // Tamper-evident check-in security code anchor (e.g. SEC-4419)
}

export interface FamilyUnit {
  id: string;
  familyName: string;
  address?: string;
  primaryUserId: string;
  members: FamilyMemberProfile[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string | null;
  role: string;
  membershipStatus: string;
  dateOfBirth?: string;
  anniversaryDate?: string;
  baptismDate?: string;
  address?: string;
  city?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  family?: FamilyUnit | null;
}

export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: string;
  anniversaryDate?: string;
  baptismDate?: string;
  address?: string;
  city?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

export interface AddFamilyMemberInput {
  name: string;
  role: FamilyRoleType;
  dateOfBirth?: string;
  allergiesNotes?: string;
}
