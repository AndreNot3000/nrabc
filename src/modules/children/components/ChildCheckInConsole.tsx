"use client";

import * as React from "react";
import {
  ChildCheckInSession,
  ClassroomDepartment,
  ChildRecord,
} from "../types/child-security.types";
import {
  checkInChildAction,
  verifyPickupAction,
  undoChildCheckOutAction,
  getSundaySchoolSessionsAction,
  getRegisteredChildrenAction,
} from "../actions/child-security.actions";
import { ChildSecurityBadge } from "./ChildSecurityBadge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Baby,
  ShieldCheck,
  AlertTriangle,
  Lock,
  CheckCircle2,
  XCircle,
  Plus,
  Printer,
  Search,
  Users,
  Clock,
  Phone,
  RotateCcw,
  Sparkles,
  KeyRound,
  X,
  Loader2,
  Check,
} from "lucide-react";

export function ChildCheckInConsole() {
  const [activeClassroom, setActiveClassroom] = React.useState<ClassroomDepartment | "ALL">("ALL");
  const [sessions, setSessions] = React.useState<ChildCheckInSession[]>([]);
  const [registeredChildren, setRegisteredChildren] = React.useState<ChildRecord[]>([]);
  const [stats, setStats] = React.useState({
    totalCheckedIn: 4,
    toddlersCount: 2,
    explorersCount: 1,
    disciplesCount: 1,
    medicalAlertCount: 2,
  });

  // Modals state
  const [isCheckInModalOpen, setIsCheckInModalOpen] = React.useState(false);
  const [selectedBadgeSession, setSelectedBadgeSession] = React.useState<ChildCheckInSession | null>(null);

  // Pickup Verification Modal state
  const [pickupSession, setPickupSession] = React.useState<ChildCheckInSession | null>(null);
  const [pickupPinInput, setPickupPinInput] = React.useState("");
  const [pickupVerificationResult, setPickupVerificationResult] = React.useState<{
    success: boolean;
    message?: string;
    error?: string;
  } | null>(null);
  const [isVerifyingPickup, setIsVerifyingPickup] = React.useState(false);

  // Check-In Form State
  const [childName, setChildName] = React.useState("");
  const [age, setAge] = React.useState(4);
  const [classroom, setClassroom] = React.useState<ClassroomDepartment>("EXPLORERS");
  const [parentName, setParentName] = React.useState("");
  const [parentPhone, setParentPhone] = React.useState("");
  const [allergies, setAllergies] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [isSubmittingCheckIn, setIsSubmittingCheckIn] = React.useState(false);
  const [checkInError, setCheckInError] = React.useState<string | null>(null);

  // Load active sessions & known children
  const loadData = React.useCallback(async () => {
    try {
      const param = activeClassroom === "ALL" ? undefined : activeClassroom;
      const [sessRes, childRes] = await Promise.all([
        getSundaySchoolSessionsAction(param),
        getRegisteredChildrenAction(),
      ]);
      setSessions(sessRes.sessions);
      setStats(sessRes.stats);
      setRegisteredChildren(childRes);
    } catch (err) {}
  }, [activeClassroom]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  // Fast pre-fill from church directory
  const handleSelectKnownChild = (child: ChildRecord) => {
    setChildName(`${child.firstName} ${child.lastName}`);
    setAge(child.age);
    setClassroom(child.classroom);
    setParentName(child.parentName);
    setParentPhone(child.parentPhone);
    setAllergies(child.allergies || "");
    setNotes(child.specialMedicalNotes || "");
  };

  // Submit new child check-in
  const handleCheckInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingCheckIn(true);
    setCheckInError(null);

    try {
      const res = await checkInChildAction({
        childName,
        age: Number(age),
        classroom,
        parentName,
        parentPhone,
        allergies,
        specialMedicalNotes: notes,
      });

      if (!res.success || !res.session) {
        setCheckInError(res.error || "Failed to check in child.");
        setIsSubmittingCheckIn(false);
        return;
      }

      // Refresh list, close modal, and display security badge immediately
      await loadData();
      setIsCheckInModalOpen(false);
      setSelectedBadgeSession(res.session);

      // Reset form
      setChildName("");
      setAge(4);
      setAllergies("");
      setNotes("");
    } catch (err: any) {
      setCheckInError(err?.message || "An unexpected error occurred.");
    } finally {
      setIsSubmittingCheckIn(false);
    }
  };

  // Handle pickup verification
  const handleVerifyPickup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupSession || !pickupPinInput.trim()) return;

    setIsVerifyingPickup(true);
    setPickupVerificationResult(null);

    try {
      const res = await verifyPickupAction(pickupSession.id, pickupPinInput.trim());

      if (res.success && res.session) {
        setPickupVerificationResult({
          success: true,
          message: "✓ AUTHORIZED PICKUP CONFIRMED: Parent security PIN matched. Child released safely.",
        });
        await loadData();
      } else {
        setPickupVerificationResult({
          success: false,
          error: res.error || "PIN mismatch. Do not release child without verification.",
        });
      }
    } finally {
      setIsVerifyingPickup(false);
    }
  };

  // Undo check-out action
  const handleUndoCheckOut = async (sessionId: string) => {
    await undoChildCheckOutAction(sessionId);
    await loadData();
  };

  return (
    <div className="space-y-8">
      {/* ----------------------------------------------------------- */}
      {/* 1. TOP STATS & EMERGENCY HIGHLIGHT GAUGE                   */}
      {/* ----------------------------------------------------------- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card variant="glass-gold" className="p-4 border-gold/40 space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-gold font-bold block">
            IN SUNDAY SCHOOL
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif font-bold text-white">
              {stats.totalCheckedIn}
            </span>
            <span className="text-xs text-slate-400">Children Active</span>
          </div>
        </Card>

        <Card variant="glass" className="p-4 border-white/10 space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
            TODDLERS (1 - 3 YRS)
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif font-bold text-white">
              {stats.toddlersCount}
            </span>
            <span className="text-xs text-slate-400">In Toddler Room</span>
          </div>
        </Card>

        <Card variant="glass" className="p-4 border-white/10 space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
            EXPLORERS & JUNIORS
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif font-bold text-white">
              {stats.explorersCount + stats.disciplesCount}
            </span>
            <span className="text-xs text-slate-400">In Classrooms</span>
          </div>
        </Card>

        <Card
          variant={stats.medicalAlertCount > 0 ? "glass" : "glass"}
          className={`p-4 border space-y-1 ${
            stats.medicalAlertCount > 0
              ? "border-rose-500/40 bg-rose-500/[0.04]"
              : "border-white/10"
          }`}
        >
          <span className="text-[10px] uppercase font-mono tracking-wider text-rose-400 font-bold block flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            MEDICAL & ALLERGY ALERTS
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif font-bold text-rose-300">
              {stats.medicalAlertCount}
            </span>
            <span className="text-xs text-slate-400">Children with alerts</span>
          </div>
        </Card>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* 2. ACTION BAR & CLASSROOM FILTER CONTROLLER                 */}
      {/* ----------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Classroom Switcher Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          {[
            { id: "ALL", label: "All Classrooms" },
            { id: "TODDLERS", label: "Toddlers (1 - 3)" },
            { id: "EXPLORERS", label: "Faith Explorers (4 - 7)" },
            { id: "DISCIPLES", label: "Junior Disciples (8 - 12)" },
          ].map((tab) => {
            const isActive = activeClassroom === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveClassroom(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-gold text-slate-950 border-gold font-bold shadow-gold-sm"
                    : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Primary Check-In CTA */}
        <Button
          onClick={() => {
            setIsCheckInModalOpen(true);
            setCheckInError(null);
          }}
          variant="gold"
          size="sm"
          className="gap-2 text-xs h-10 px-4 shrink-0 shadow-gold-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Check In Child & Generate PIN</span>
        </Button>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* 3. ROSTER GRID OF CHECKED-IN CHILDREN                       */}
      {/* ----------------------------------------------------------- */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-semibold text-white uppercase tracking-wider text-[11px] font-mono">
            Active Classroom Roster ({sessions.length})
          </span>
          <span>Click &quot;Verify Pickup&quot; to authorize child release</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sessions.map((sess) => {
            const isCheckedOut = sess.status === "CHECKED_OUT";
            const hasAllergy = Boolean(sess.allergies);

            return (
              <Card
                key={sess.id}
                variant={isCheckedOut ? "glass" : "glass"}
                className={`p-5 border transition-all space-y-4 ${
                  isCheckedOut
                    ? "opacity-60 border-white/5 bg-white/[0.01]"
                    : hasAllergy
                    ? "border-rose-500/40 bg-rose-500/[0.02]"
                    : "border-white/10 hover:border-gold/30"
                }`}
              >
                {/* Child Name & Classroom Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif text-lg font-bold text-white">
                        {sess.childName}
                      </h4>
                      <span className="text-xs text-slate-400">Age {sess.age}</span>
                    </div>
                    <Badge
                      variant="gold"
                      className="text-[9px] uppercase tracking-wider font-mono"
                    >
                      {sess.classroom}
                    </Badge>
                  </div>

                  {/* Security PIN Display */}
                  <div className="text-right p-2 rounded-xl bg-white/5 border border-white/10 font-mono">
                    <span className="text-[9px] uppercase text-slate-400 block font-bold">
                      PIN
                    </span>
                    <span className="text-base font-bold text-gold tracking-wider">
                      {sess.securityPin}
                    </span>
                  </div>
                </div>

                {/* Medical & Allergy Warning Banner */}
                {hasAllergy && (
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                    <span>
                      <strong>Allergy:</strong> {sess.allergies}
                    </span>
                  </div>
                )}

                {sess.specialMedicalNotes && !hasAllergy && (
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
                    <span>Note: {sess.specialMedicalNotes}</span>
                  </div>
                )}

                {/* Parent Information & Timestamps */}
                <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-gold" /> Parent: {sess.parentName}
                    </span>
                    <span className="font-mono text-slate-400">{sess.parentPhone}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      Checked in at {new Date(sess.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    {isCheckedOut && sess.checkedOutAt && (
                      <span className="text-slate-500">
                        Picked up {new Date(sess.checkedOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions Row */}
                <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/5">
                  <Button
                    onClick={() => setSelectedBadgeSession(sess)}
                    variant="outline"
                    size="sm"
                    className="text-xs h-8 px-3 gap-1.5 text-slate-300"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Reprint Badge</span>
                  </Button>

                  {isCheckedOut ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 text-slate-500" /> Released Safely
                      </span>
                      <button
                        onClick={() => handleUndoCheckOut(sess.id)}
                        className="text-[10px] text-slate-500 hover:text-gold flex items-center gap-1"
                        title="Undo checkout"
                      >
                        <RotateCcw className="h-3 w-3" /> Undo
                      </button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => {
                        setPickupSession(sess);
                        setPickupPinInput("");
                        setPickupVerificationResult(null);
                      }}
                      variant="gold"
                      size="sm"
                      className="text-xs h-8 px-4 gap-1.5 shadow-gold-sm"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Verify Pickup PIN</span>
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* 4. MODAL: CHECK IN CHILD                                    */}
      {/* ----------------------------------------------------------- */}
      {isCheckInModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <Card
            variant="glass"
            className="w-full max-w-lg p-6 sm:p-8 space-y-6 border-gold/30 bg-slate-950 text-white shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold block">
                  SUNDAY SCHOOL ADMISSION
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  Check In Child & Generate Security Badges
                </h3>
              </div>
              <button
                onClick={() => setIsCheckInModalOpen(false)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick 1-Click Select Known Child */}
            {registeredChildren.length > 0 && (
              <div className="space-y-2 p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block font-semibold">
                  1-Click Pre-Fill from Family Directory:
                </span>
                <div className="flex flex-wrap gap-2">
                  {registeredChildren.map((ch) => (
                    <button
                      type="button"
                      key={ch.id}
                      onClick={() => handleSelectKnownChild(ch)}
                      className="text-[11px] px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-gold/40 transition-colors"
                    >
                      {ch.firstName} ({ch.age} yrs)
                    </button>
                  ))}
                </div>
              </div>
            )}

            {checkInError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {checkInError}
              </div>
            )}

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs text-slate-300 font-medium">Child Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. David Doe"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">Age *</label>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    required
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">Classroom Department *</label>
                  <select
                    value={classroom}
                    onChange={(e) => setClassroom(e.target.value as ClassroomDepartment)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  >
                    <option value="TODDLERS">Toddlers Kingdom (1 - 3 Yrs)</option>
                    <option value="EXPLORERS">Faith Explorers (4 - 7 Yrs)</option>
                    <option value="DISCIPLES">Junior Disciples (8 - 12 Yrs)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">Parent Phone (Emergency) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+234 802 345 6789"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                    <span>Allergies (Displays in Bold Red on Wearable Badge)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Peanuts, Dairy, Egg allergy"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-rose-400"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs text-slate-300 font-medium">Special Medical / Care Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Inhaler in backpack, diaper bag in cubby"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setIsCheckInModalOpen(false)}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isSubmittingCheckIn}
                  className="text-xs gap-1.5"
                >
                  {isSubmittingCheckIn ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Generating Badges...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Check In & Generate PIN</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 5. MODAL: SECURE PICKUP PIN VERIFICATION                    */}
      {/* ----------------------------------------------------------- */}
      {pickupSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <Card
            variant="glass"
            className="w-full max-w-md p-6 sm:p-8 space-y-6 border-gold/40 bg-slate-950 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  CHILD RELEASE PROTOCOL
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  Verify Parent Claim PIN
                </h3>
              </div>
              <button
                onClick={() => setPickupSession(null)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Child Info Card */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Child:</span>
                <span className="font-serif font-bold text-white text-sm">
                  {pickupSession.childName} (Age {pickupSession.age})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Classroom:</span>
                <span className="font-medium text-slate-200">
                  {pickupSession.classroom}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Parent on Record:</span>
                <span className="font-medium text-slate-200">
                  {pickupSession.parentName} ({pickupSession.parentPhone})
                </span>
              </div>
            </div>

            {/* PIN Verification Form */}
            <form onSubmit={handleVerifyPickup} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 block">
                  Enter Parent Security PIN (e.g. SEC-XXXX or 4 digits) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter SEC-XXXX..."
                  value={pickupPinInput}
                  onChange={(e) => setPickupPinInput(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-center text-lg tracking-widest focus:outline-none focus:border-gold"
                  autoFocus
                />
              </div>

              {/* Verification Result Banner */}
              {pickupVerificationResult && (
                <div
                  className={`p-4 rounded-xl text-xs space-y-1 animate-in fade-in ${
                    pickupVerificationResult.success
                      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                      : "bg-rose-500/10 border border-rose-500/40 text-rose-300 animate-bounce"
                  }`}
                >
                  <p className="font-bold flex items-center gap-1.5">
                    {pickupVerificationResult.success ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-400" />
                    )}
                    <span>
                      {pickupVerificationResult.success
                        ? "AUTHORIZED PICKUP APPROVED"
                        : "SECURITY PIN MISMATCH"}
                    </span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    {pickupVerificationResult.success
                      ? pickupVerificationResult.message
                      : pickupVerificationResult.error}
                  </p>
                </div>
              )}

              {/* Demo Helper Buttons */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                <span className="text-[9px] uppercase font-mono tracking-wider text-gold font-bold block">
                  Practice PIN Simulation:
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPickupPinInput(pickupSession.securityPin)}
                    className="text-[10px] px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                  >
                    Use Valid PIN ({pickupSession.securityPin})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickupPinInput("SEC-9999")}
                    className="text-[10px] px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20"
                  >
                    Simulate Wrong PIN
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-white/10">
                <Button
                  type="button"
                  onClick={() => setPickupSession(null)}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                >
                  Close
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isVerifyingPickup || !pickupPinInput.trim()}
                  className="text-xs gap-1.5"
                >
                  {isVerifyingPickup ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Verify & Authorize Release</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* 6. MODAL: PRINTABLE SECURITY BADGE VIEWER                   */}
      {/* ----------------------------------------------------------- */}
      {selectedBadgeSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in overflow-y-auto">
          <Card
            variant="glass"
            className="w-full max-w-lg p-6 sm:p-8 space-y-6 border-gold/40 bg-slate-950 text-white shadow-2xl my-8"
          >
            <ChildSecurityBadge
              session={selectedBadgeSession}
              onClose={() => setSelectedBadgeSession(null)}
            />
          </Card>
        </div>
      )}
    </div>
  );
}
