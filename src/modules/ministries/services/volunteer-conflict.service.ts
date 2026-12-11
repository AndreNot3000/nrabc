import {
  VolunteerShiftAssignment,
  SchedulingConflict,
  DepartmentMeta,
  DepartmentCode,
} from "../types/ministry.types";

/**
 * Intelligent Volunteer Scheduling Conflict & Fatigue Detector
 * Prevents double-booking across departments, warns of volunteer fatigue, and alerts on substitute vacancies.
 */

export function detectSchedulingConflicts(
  assignments: VolunteerShiftAssignment[],
  departmentMetaMap: Record<DepartmentCode, DepartmentMeta>
): SchedulingConflict[] {
  const conflicts: SchedulingConflict[] = [];

  // Group assignments by date
  const byDateMap = new Map<string, VolunteerShiftAssignment[]>();
  for (const a of assignments) {
    const list = byDateMap.get(a.serviceDate) || [];
    list.push(a);
    byDateMap.set(a.serviceDate, list);
  }

  // 1. Check for Double-Booking (Same Volunteer in 2 Roles in Same Slot)
  for (const [date, dayAssignments] of byDateMap.entries()) {
    const volunteerSlotMap = new Map<string, VolunteerShiftAssignment[]>();

    for (const a of dayAssignments) {
      if (a.status === "DECLINED") continue;
      const key = `${a.volunteerId}__${a.slotId}`;
      const list = volunteerSlotMap.get(key) || [];
      list.push(a);
      volunteerSlotMap.set(key, list);
    }

    for (const [key, clashes] of volunteerSlotMap.entries()) {
      if (clashes.length > 1) {
        const vName = clashes[0].volunteerName;
        const slotName = clashes[0].slotName;
        const depts = clashes.map((c) => c.departmentCode).join(" and ");

        conflicts.push({
          id: `conf-double-${key}`,
          severity: "CRITICAL_OVERLAP",
          volunteerId: clashes[0].volunteerId,
          volunteerName: vName,
          slotId: clashes[0].slotId,
          date,
          title: `Double-Booking Clash: ${vName}`,
          description: `${vName} is concurrently scheduled in both ${depts} for ${slotName}. Reassign one role to prevent an unmanned post.`,
          conflictingShiftIds: clashes.map((c) => c.id),
        });
      }
    }

    // 2. Check for Fatigue (Scheduled for 3 or more slots on the same day)
    const volunteerDayCount = new Map<string, VolunteerShiftAssignment[]>();
    for (const a of dayAssignments) {
      if (a.status === "DECLINED") continue;
      const list = volunteerDayCount.get(a.volunteerId) || [];
      list.push(a);
      volunteerDayCount.set(a.volunteerId, list);
    }

    for (const [vId, shifts] of volunteerDayCount.entries()) {
      if (shifts.length >= 3) {
        const vName = shifts[0].volunteerName;
        conflicts.push({
          id: `conf-fatigue-${vId}-${date}`,
          severity: "FATIGUE_WARNING",
          volunteerId: vId,
          volunteerName: vName,
          date,
          title: `Volunteer Fatigue Warning: ${vName}`,
          description: `${vName} is scheduled across ${shifts.length} separate services on ${date}. Consider rotating to avoid burnout.`,
          conflictingShiftIds: shifts.map((s) => s.id),
        });
      }
    }

    // 3. Check for Substitute Requests Requiring Replacement
    for (const a of dayAssignments) {
      if (a.status === "SUBSTITUTE_REQUESTED") {
        conflicts.push({
          id: `conf-sub-${a.id}`,
          severity: "CRITICAL_OVERLAP",
          volunteerId: a.volunteerId,
          volunteerName: a.volunteerName,
          departmentCode: a.departmentCode,
          slotId: a.slotId,
          date: a.serviceDate,
          title: `Substitute Needed: ${a.departmentCode} (${a.roleName})`,
          description: `${a.volunteerName} requested a substitute for ${a.slotName}. Reason: ${
            a.substituteReason || "Unforeseen personal commitment"
          }.`,
          conflictingShiftIds: [a.id],
        });
      }
    }

    // 4. Check for Understaffed Departments in this date's slots
    const slotDeptMap = new Map<string, number>();
    for (const a of dayAssignments) {
      if (a.status === "CONFIRMED" || a.status === "PENDING_CONFIRMATION") {
        const key = `${a.slotId}__${a.departmentCode}`;
        slotDeptMap.set(key, (slotDeptMap.get(key) || 0) + 1);
      }
    }

    // Check against department minimum staff requirement
    const distinctSlots = Array.from(new Set(dayAssignments.map((a) => a.slotId)));
    for (const slotId of distinctSlots) {
      const sample = dayAssignments.find((a) => a.slotId === slotId);
      const slotName = sample ? sample.slotName : slotId;

      for (const [code, meta] of Object.entries(departmentMetaMap)) {
        const dCode = code as DepartmentCode;
        const key = `${slotId}__${dCode}`;
        const count = slotDeptMap.get(key) || 0;

        // If fewer than 50% of minimum required
        if (count > 0 && count < Math.ceil(meta.minStaffRequired * 0.6)) {
          conflicts.push({
            id: `conf-understaff-${slotId}-${dCode}`,
            severity: "UNDERSTAFFED_ALERT",
            departmentCode: dCode,
            slotId,
            date,
            title: `Understaffed Alert: ${meta.name}`,
            description: `${meta.name} has only ${count} assigned volunteers for ${slotName} (minimum recommended: ${meta.minStaffRequired}).`,
            conflictingShiftIds: [],
          });
        }
      }
    }
  }

  return conflicts;
}
