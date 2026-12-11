"use client";

import * as React from "react";
import {
  DepartmentCode,
  DepartmentMeta,
  ServiceSlot,
  ChurchVolunteer,
  VolunteerShiftAssignment,
} from "../types/ministry.types";
import { DEPARTMENTS_CATALOG } from "../services/ministry.service";
import { assignShiftAction } from "../actions/ministry.actions";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  X,
  UserCheck,
  AlertTriangle,
  Loader2,
  Calendar,
  Clock,
  CheckCircle2,
} from "lucide-react";

interface AssignVolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
  slots: ServiceSlot[];
  departments: DepartmentMeta[];
  volunteers: ChurchVolunteer[];
  existingAssignments: VolunteerShiftAssignment[];
  onAssignmentCreated: (newShift: VolunteerShiftAssignment) => void;
}

export function AssignVolunteerModal({
  isOpen,
  onClose,
  slots,
  departments,
  volunteers,
  existingAssignments,
  onAssignmentCreated,
}: AssignVolunteerModalProps) {
  const [selectedSlotId, setSelectedSlotId] = React.useState(slots[0]?.id || "");
  const [selectedDeptCode, setSelectedDeptCode] = React.useState<DepartmentCode>("USHERS");
  const [roleName, setRoleName] = React.useState("");
  const [selectedVolunteerId, setSelectedVolunteerId] = React.useState("");
  const [notes, setNotes] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  // When department changes, default to first available role
  const currentDept = DEPARTMENTS_CATALOG[selectedDeptCode];
  React.useEffect(() => {
    if (currentDept && currentDept.roles.length > 0) {
      setRoleName(currentDept.roles[0]);
    }
  }, [selectedDeptCode, currentDept]);

  if (!isOpen) return null;

  // Filter volunteers for selected department first, then show other volunteers
  const deptVolunteers = volunteers.filter((v) => v.departmentCode === selectedDeptCode);
  const otherVolunteers = volunteers.filter((v) => v.departmentCode !== selectedDeptCode);

  // Check for conflicts in real-time
  const selectedSlot = slots.find((s) => s.id === selectedSlotId);
  const existingConflictShift = existingAssignments.find(
    (a) =>
      a.slotId === selectedSlotId &&
      a.volunteerId === selectedVolunteerId &&
      a.status !== "DECLINED"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlotId || !selectedVolunteerId || !roleName.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    const res = await assignShiftAction({
      serviceDate: selectedSlot?.date || "2026-10-25",
      slotId: selectedSlotId,
      departmentCode: selectedDeptCode,
      roleName: roleName.trim(),
      volunteerId: selectedVolunteerId,
      notes: notes.trim() || undefined,
    });

    setIsLoading(false);

    if (res.success && res.data) {
      onAssignmentCreated(res.data as VolunteerShiftAssignment);
      onClose();
    } else {
      setErrorMessage(res.message || "Failed to schedule volunteer.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0C0E16] border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl font-bold text-white">
              Schedule Volunteer Shift
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Service Slot Selector */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
              Service Slot *
            </label>
            <select
              value={selectedSlotId}
              onChange={(e) => setSelectedSlotId(e.target.value)}
              className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
            >
              {slots.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#0C0E16]">
                  {s.name} ({s.date} • {s.serviceDuration})
                </option>
              ))}
            </select>
          </div>

          {/* Department Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
                Department *
              </label>
              <select
                value={selectedDeptCode}
                onChange={(e) => setSelectedDeptCode(e.target.value as DepartmentCode)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
              >
                {departments.map((d) => (
                  <option key={d.code} value={d.code} className="bg-[#0C0E16]">
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
                Duty Role *
              </label>
              <select
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
              >
                {currentDept?.roles.map((r) => (
                  <option key={r} value={r} className="bg-[#0C0E16]">
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Volunteer Selection */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
              Volunteer *
            </label>
            <select
              required
              value={selectedVolunteerId}
              onChange={(e) => setSelectedVolunteerId(e.target.value)}
              className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="" disabled className="bg-[#0C0E16] text-slate-500">
                Select a volunteer from roster...
              </option>
              <optgroup label={`${currentDept?.name} Members`} className="bg-[#0C0E16]">
                {deptVolunteers.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({v.phone})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Cross-Department Volunteers" className="bg-[#0C0E16]">
                {otherVolunteers.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({v.departmentCode})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Real-Time Conflict Warning Alert */}
          {existingConflictShift && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs space-y-1 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-semibold text-rose-400">
                <AlertTriangle className="h-4 w-4" />
                <span>Scheduling Collision Detected!</span>
              </div>
              <p className="text-[11px] font-light leading-relaxed">
                This volunteer is already assigned to{" "}
                <strong className="text-white">
                  {existingConflictShift.departmentCode} ({existingConflictShift.roleName})
                </strong>{" "}
                during this exact service slot. Scheduling them here will trigger a double-booking conflict.
              </p>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
              Special Instructions / Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Arrive 15 mins early for technical sound check"
              className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="gold"
              size="sm"
              disabled={isLoading || !selectedVolunteerId || !roleName}
              className="text-black font-semibold shadow-gold-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Scheduling...
                </>
              ) : (
                "Confirm Shift Assignment"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
