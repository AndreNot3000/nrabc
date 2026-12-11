export type ClassroomDepartment = "TODDLERS" | "EXPLORERS" | "DISCIPLES";

export interface ChildRecord {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  classroom: ClassroomDepartment;
  securityPin: string; // e.g. "SEC-4921"
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  allergies?: string;
  specialMedicalNotes?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

export interface ChildCheckInSession {
  id: string;
  childId: string;
  childName: string;
  age: number;
  classroom: ClassroomDepartment;
  securityPin: string;
  parentName: string;
  parentPhone: string;
  allergies?: string;
  specialMedicalNotes?: string;
  checkedInAt: string;
  checkedOutAt?: string;
  status: "CHECKED_IN" | "CHECKED_OUT";
  checkedInByStaff: string;
  pickedUpByParent?: string;
}

export interface CheckInChildInput {
  childName: string;
  age: number;
  classroom: ClassroomDepartment;
  parentName: string;
  parentPhone: string;
  allergies?: string;
  specialMedicalNotes?: string;
  customPin?: string;
}
