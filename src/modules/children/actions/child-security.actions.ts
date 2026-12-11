"use server";

import { revalidatePath } from "next/cache";
import {
  checkInChild,
  verifyAndCheckOutChild,
  undoChildCheckOut,
  getSundaySchoolSessions,
  getRegisteredChildren,
} from "../services/child-security.service";
import {
  CheckInChildInput,
  ClassroomDepartment,
} from "../types/child-security.types";

export async function checkInChildAction(data: CheckInChildInput) {
  const result = await checkInChild(data);
  if (result.success) {
    revalidatePath("/portal/children");
    revalidatePath("/portal");
  }
  return result;
}

export async function verifyPickupAction(sessionId: string, inputPin: string) {
  const result = await verifyAndCheckOutChild(sessionId, inputPin);
  if (result.success) {
    revalidatePath("/portal/children");
    revalidatePath("/portal");
  }
  return result;
}

export async function undoChildCheckOutAction(sessionId: string) {
  const result = await undoChildCheckOut(sessionId);
  if (result.success) {
    revalidatePath("/portal/children");
  }
  return result;
}

export async function getSundaySchoolSessionsAction(classroom?: string) {
  return await getSundaySchoolSessions(classroom as ClassroomDepartment);
}

export async function getRegisteredChildrenAction() {
  return await getRegisteredChildren();
}
