"use client";

import * as React from "react";
import {
  DepartmentCode,
  DepartmentMeta,
  ServiceSlot,
  ChurchVolunteer,
  VolunteerShiftAssignment,
  SchedulingConflict,
  DEPARTMENTS_CATALOG,
} from "../types/ministry.types";
import { ScheduleConflictBanner } from "./ScheduleConflictBanner";
import { VolunteerShiftCard } from "./VolunteerShiftCard";
import { AssignVolunteerModal } from "./AssignVolunteerModal";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Calendar,
  Clock,
  Users,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Filter,
  ShieldCheck,
  Search,
} from "lucide-react";

interface DepartmentRosterConsoleProps {
  initialAssignments: VolunteerShiftAssignment[];
  initialConflicts: SchedulingConflict[];
  departments: DepartmentMeta[];
  slots: ServiceSlot[];
  volunteers: ChurchVolunteer[];
}

export function DepartmentRosterConsole({
  initialAssignments,
  initialConflicts,
  departments,
  slots,
  volunteers,
}: DepartmentRosterConsoleProps) {
  const [assignments, setAssignments] = React.useState<VolunteerShiftAssignment[]>(initialAssignments);
  const [conflicts, setConflicts] = React.useState<SchedulingConflict[]>(initialConflicts);

  // Active filters
  const [selectedSlotId, setSelectedSlotId] = React.useState<string>("ALL");
  const [selectedDeptCode, setSelectedDeptCode] = React.useState<DepartmentCode | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Modal
  const [isAssignModalOpen, setIsAssignModalOpen] = React.useState(false);

  // Filtered shifts
  const filteredAssignments = React.useMemo(() => {
    return assignments.filter((a) => {
      if (selectedSlotId !== "ALL" && a.slotId !== selectedSlotId) return false;
      if (selectedDeptCode !== "ALL" && a.departmentCode !== selectedDeptCode) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          a.volunteerName.toLowerCase().includes(q) ||
          a.roleName.toLowerCase().includes(q) ||
          a.departmentCode.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [assignments, selectedSlotId, selectedDeptCode, searchQuery]);

  // Operational metrics
  const stats = React.useMemo(() => {
    const total = assignments.length;
    const confirmed = assignments.filter((a) => a.status === "CONFIRMED").length;
    const subRequests = assignments.filter((a) => a.status === "SUBSTITUTE_REQUESTED").length;
    const activeConflicts = conflicts.filter((c) => c.severity === "CRITICAL_OVERLAP").length;
    return { total, confirmed, subRequests, activeConflicts };
  }, [assignments, conflicts]);

  const handleAssignmentCreated = (newShift: VolunteerShiftAssignment) => {
    setAssignments((prev) => [newShift, ...prev]);
  };

  const handleShiftUpdated = (updatedShift: VolunteerShiftAssignment) => {
    setAssignments((prev) =>
      prev.map((s) => (s.id === updatedShift.id ? updatedShift : s))
    );
  };

  const handleConflictResolveClick = (conflict: SchedulingConflict) => {
    if (conflict.slotId) {
      setSelectedSlotId(conflict.slotId);
    }
    if (conflict.departmentCode) {
      setSelectedDeptCode(conflict.departmentCode);
    }
    if (conflict.volunteerName) {
      setSearchQuery(conflict.volunteerName);
    }
  };

  const conflictingShiftIds = React.useMemo(() => {
    const set = new Set<string>();
    for (const c of conflicts) {
      for (const id of c.conflictingShiftIds) {
        set.add(id);
      }
    }
    return set;
  }, [conflicts]);

  return (
    <div className="space-y-8">
      {/* 1. TOP HEADER & METRICS */}
      <div className="rounded-3xl border border-gold/30 bg-gradient-to-r from-[#12141F] via-[#161928] to-[#0D0F17] p-6 sm:p-8 shadow-gold-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="gold">Ministry Rosters & Operations</Badge>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs gap-1">
              <ShieldCheck className="h-3 w-3" />
              Conflict Engine Active
            </Badge>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Volunteer Shifts & Duty Rosters
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-light leading-relaxed">
            Coordinate departmental rosters across Ushers, Choir, Media, Greeters, Technical, Sunday School, and Intercessory Prayer with automated double-booking prevention.
          </p>
        </div>

        <Button
          variant="gold"
          size="lg"
          onClick={() => setIsAssignModalOpen(true)}
          className="text-black font-semibold gap-2 shadow-gold shrink-0"
        >
          <Plus className="h-4 w-4" />
          Schedule Volunteer
        </Button>
      </div>

      {/* 2. OPERATIONAL ROSTER METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl p-4 bg-white/[0.02] border border-white/10 space-y-1">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 block">
            Scheduled Posts
          </span>
          <div className="text-2xl font-serif font-bold text-white">
            {stats.total}
          </div>
          <p className="text-[10px] text-slate-500">Across 7 departments</p>
        </div>

        <div className="rounded-2xl p-4 bg-emerald-500/5 border border-emerald-500/30 space-y-1">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-emerald-400 block">
            Confirmed Ready
          </span>
          <div className="text-2xl font-serif font-bold text-emerald-400">
            {stats.confirmed}
          </div>
          <p className="text-[10px] text-emerald-300/70">
            {Math.round((stats.confirmed / (stats.total || 1)) * 100)}% attendance readiness
          </p>
        </div>

        <div className="rounded-2xl p-4 bg-amber-500/5 border border-amber-500/30 space-y-1">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-amber-400 block">
            Substitute Vacancies
          </span>
          <div className="text-2xl font-serif font-bold text-amber-400">
            {stats.subRequests}
          </div>
          <p className="text-[10px] text-amber-300/70">Requires stand-in volunteer</p>
        </div>

        <div className="rounded-2xl p-4 bg-rose-500/5 border border-rose-500/30 space-y-1">
          <span className="text-[10px] uppercase font-semibold tracking-wider text-rose-400 block">
            Clash Alerts
          </span>
          <div className="text-2xl font-serif font-bold text-rose-400">
            {stats.activeConflicts}
          </div>
          <p className="text-[10px] text-rose-300/70">Double-bookings detected</p>
        </div>
      </div>

      {/* 3. AUTOMATED CONFLICT DETECTION BANNER */}
      <ScheduleConflictBanner
        conflicts={conflicts}
        onSelectConflict={handleConflictResolveClick}
      />

      {/* 4. FILTER CONTROLS */}
      <div className="space-y-4">
        {/* Service Slot Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-xs overflow-x-auto">
          <button
            onClick={() => setSelectedSlotId("ALL")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
              selectedSlotId === "ALL"
                ? "bg-gold text-black font-semibold shadow-gold-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All Service Slots
          </button>
          {slots.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSlotId(s.id)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 flex items-center gap-1.5 ${
                selectedSlotId === s.id
                  ? "bg-gold text-black font-semibold shadow-gold-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Calendar className="h-3 w-3" />
              <span>{s.name}</span>
            </button>
          ))}
        </div>

        {/* Search & Department Selector */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Department Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedDeptCode("ALL")}
              className={`px-3 py-1 rounded-xl text-xs font-medium shrink-0 transition-all ${
                selectedDeptCode === "ALL"
                  ? "bg-white/10 text-white border border-white/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Departments
            </button>
            {departments.map((d) => (
              <button
                key={d.code}
                onClick={() => setSelectedDeptCode(d.code)}
                className={`px-3 py-1 rounded-xl text-xs font-medium shrink-0 transition-all ${
                  selectedDeptCode === d.code
                    ? "bg-gold/15 text-gold border border-gold/40 font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {d.name.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search volunteer name or role..."
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 5. SHIFT ASSIGNMENTS GRID */}
      {filteredAssignments.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
          <Users className="h-10 w-10 text-gold/40 mx-auto" />
          <p className="text-sm text-slate-400 font-light">
            No shift assignments match your current filter selections.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedSlotId("ALL");
              setSelectedDeptCode("ALL");
              setSearchQuery("");
            }}
            className="text-xs text-gold border-gold/30"
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssignments.map((assignment) => (
            <VolunteerShiftCard
              key={assignment.id}
              assignment={assignment}
              onUpdated={handleShiftUpdated}
              hasClash={conflictingShiftIds.has(assignment.id)}
            />
          ))}
        </div>
      )}

      {/* 6. ASSIGN VOLUNTEER MODAL */}
      <AssignVolunteerModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        slots={slots}
        departments={departments}
        volunteers={volunteers}
        existingAssignments={assignments}
        onAssignmentCreated={handleAssignmentCreated}
      />
    </div>
  );
}
