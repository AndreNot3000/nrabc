"use client";

import * as React from "react";
import {
  CareCaseItem,
  CareMinister,
  InteractionType,
  CareCaseStatus,
  CareUrgency,
  CARE_TYPES,
} from "../types/care.types";
import {
  assignMinisterAction,
  updateCareStatusAction,
  logCareInteractionAction,
} from "../actions/care.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  UserCheck,
  Plus,
  Send,
  Loader2,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Activity,
  HeartCrack,
  BookOpen,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

interface CareCaseDetailModalProps {
  careCase: CareCaseItem;
  ministers: CareMinister[];
  isOpen: boolean;
  onClose: () => void;
  onCaseUpdated: (updatedCase: CareCaseItem) => void;
}

export function CareCaseDetailModal({
  careCase,
  ministers,
  isOpen,
  onClose,
  onCaseUpdated,
}: CareCaseDetailModalProps) {
  const [currentCase, setCurrentCase] = React.useState<CareCaseItem>(careCase);

  // Assignment state
  const [selectedMinisterId, setSelectedMinisterId] = React.useState(
    careCase.assignedMinisterId || ""
  );
  const [isAssigning, setIsAssigning] = React.useState(false);

  // Status state
  const [status, setStatus] = React.useState<CareCaseStatus>(careCase.status);
  const [urgency, setUrgency] = React.useState<CareUrgency>(careCase.urgency);
  const [isUpdatingStatus, setIsUpdatingStatus] = React.useState(false);

  // Interaction log form state
  const [showLogForm, setShowLogForm] = React.useState(false);
  const [interactionType, setInteractionType] = React.useState<InteractionType>("PHONE_CALL");
  const [summary, setSummary] = React.useState("");
  const [scripture, setScripture] = React.useState("");
  const [followUpDate, setFollowUpDate] = React.useState("");
  const [isLogging, setIsLogging] = React.useState(false);

  const [notification, setNotification] = React.useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  React.useEffect(() => {
    setCurrentCase(careCase);
    setSelectedMinisterId(careCase.assignedMinisterId || "");
    setStatus(careCase.status);
    setUrgency(careCase.urgency);
  }, [careCase]);

  if (!isOpen) return null;

  const typeMeta = CARE_TYPES[currentCase.careType];

  const handleAssignMinister = async (ministerId: string) => {
    setSelectedMinisterId(ministerId);
    if (!ministerId) return;

    setIsAssigning(true);
    setNotification(null);

    const res = await assignMinisterAction({
      caseId: currentCase.id,
      ministerId,
    });

    setIsAssigning(false);

    if (res.success && res.data) {
      setCurrentCase(res.data);
      onCaseUpdated(res.data);
      setNotification({ type: "success", text: res.message });
      setTimeout(() => setNotification(null), 4000);
    } else {
      setNotification({ type: "error", text: res.message || "Failed to assign minister" });
    }
  };

  const handleStatusChange = async (newStatus: CareCaseStatus) => {
    setStatus(newStatus);
    setIsUpdatingStatus(true);
    setNotification(null);

    const res = await updateCareStatusAction({
      caseId: currentCase.id,
      status: newStatus,
      urgency,
    });

    setIsUpdatingStatus(false);

    if (res.success && res.data) {
      setCurrentCase(res.data);
      onCaseUpdated(res.data);
      setNotification({ type: "success", text: `Case status set to ${newStatus}` });
      setTimeout(() => setNotification(null), 4000);
    } else {
      setNotification({ type: "error", text: res.message || "Failed to update status" });
    }
  };

  const handleUrgencyChange = async (newUrgency: CareUrgency) => {
    setUrgency(newUrgency);
    setIsUpdatingStatus(true);
    setNotification(null);

    const res = await updateCareStatusAction({
      caseId: currentCase.id,
      status,
      urgency: newUrgency,
    });

    setIsUpdatingStatus(false);

    if (res.success && res.data) {
      setCurrentCase(res.data);
      onCaseUpdated(res.data);
      setNotification({ type: "success", text: `Urgency set to ${newUrgency}` });
      setTimeout(() => setNotification(null), 4000);
    } else {
      setNotification({ type: "error", text: res.message || "Failed to update urgency" });
    }
  };

  const handleLogInteractionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;

    setIsLogging(true);
    setNotification(null);

    const res = await logCareInteractionAction({
      caseId: currentCase.id,
      interactionType,
      summary: summary.trim(),
      scriptureReferenced: scripture.trim() || undefined,
      followUpDate: followUpDate || undefined,
    });

    setIsLogging(false);

    if (res.success && res.data) {
      setCurrentCase(res.data);
      onCaseUpdated(res.data);
      setSummary("");
      setScripture("");
      setFollowUpDate("");
      setShowLogForm(false);
      setNotification({ type: "success", text: "Pastoral interaction logged into case chronology." });
      setTimeout(() => setNotification(null), 4000);
    } else {
      setNotification({ type: "error", text: res.message || "Failed to record interaction" });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0C0E16] border border-white/10 shadow-2xl text-slate-100 p-6 sm:p-8 space-y-8 animate-in fade-in zoom-in-95 duration-200">
        {/* MODAL HEADER */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  typeMeta?.badgeColor || "border-white/10 text-slate-300"
                }`}
              >
                {typeMeta?.label}
              </span>
              <span className="text-xs font-mono text-gold">#{currentCase.id}</span>
              <span className="text-xs text-slate-500 font-mono">
                Initiated: {new Date(currentCase.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {currentCase.memberName}
            </h2>

            <p className="text-sm text-gold/90 font-medium">
              {currentCase.subject}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close Case File"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* NOTIFICATION ALERT */}
        {notification && (
          <div
            className={`p-4 rounded-xl border text-xs flex items-center gap-2.5 animate-in fade-in ${
              notification.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-rose-500/10 border-rose-500/30 text-rose-300"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{notification.text}</span>
          </div>
        )}

        {/* 2. CASE CONTROL STRIP (Minister Assignment & Status) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
          {/* Minister Allocation */}
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
              Assigned Minister
            </label>
            <div className="flex items-center gap-2">
              <select
                value={selectedMinisterId}
                onChange={(e) => handleAssignMinister(e.target.value)}
                disabled={isAssigning}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
              >
                <option value="" disabled className="bg-[#0C0E16] text-slate-400">
                  Select Minister in Charge...
                </option>
                {ministers.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#0C0E16] text-white">
                    {m.name} ({m.title})
                  </option>
                ))}
              </select>
              {isAssigning && <Loader2 className="h-4 w-4 animate-spin text-gold shrink-0" />}
            </div>
          </div>

          {/* Workflow Status */}
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
              Workflow Status
            </label>
            <div className="flex items-center gap-2">
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value as CareCaseStatus)}
                disabled={isUpdatingStatus}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
              >
                <option value="TRIAGE" className="bg-[#0C0E16]">TRIAGE (Intake Assessment)</option>
                <option value="ASSIGNED" className="bg-[#0C0E16]">ASSIGNED (Allocated)</option>
                <option value="IN_PROGRESS" className="bg-[#0C0E16]">IN_PROGRESS (Active Care)</option>
                <option value="FOLLOWED_UP" className="bg-[#0C0E16]">FOLLOWED_UP (Completed)</option>
                <option value="REFERRED" className="bg-[#0C0E16]">REFERRED (Specialized)</option>
                <option value="RESOLVED" className="bg-[#0C0E16]">RESOLVED (Closed with Praise)</option>
              </select>
              {isUpdatingStatus && <Loader2 className="h-4 w-4 animate-spin text-gold shrink-0" />}
            </div>
          </div>

          {/* Urgency Level */}
          <div className="space-y-1.5">
            <label className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
              Urgency Level
            </label>
            <select
              value={urgency}
              onChange={(e) => handleUrgencyChange(e.target.value as CareUrgency)}
              disabled={isUpdatingStatus}
              className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="CRITICAL" className="bg-[#0C0E16] text-rose-400">🚨 CRITICAL (Emergency / Hospital)</option>
              <option value="HIGH" className="bg-[#0C0E16] text-amber-400">⚠️ HIGH (Crisis Counseling)</option>
              <option value="MEDIUM" className="bg-[#0C0E16] text-blue-400">MEDIUM (Standard Care)</option>
              <option value="LOW" className="bg-[#0C0E16] text-emerald-400">ROUTINE (Home Visitation)</option>
            </select>
          </div>
        </div>

        {/* 3. CASE INTAKE DETAILS & CONTACT */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold" />
            Case Background & Intake Dossier
          </h3>

          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs border-b border-white/5 pb-4">
              <div>
                <span className="text-slate-500 uppercase tracking-wider font-semibold block">
                  Telephone Contact
                </span>
                {currentCase.phone ? (
                  <a
                    href={`tel:${currentCase.phone}`}
                    className="text-gold font-medium hover:underline inline-flex items-center gap-1 mt-0.5"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {currentCase.phone}
                  </a>
                ) : (
                  <span className="text-slate-400 italic">Not provided</span>
                )}
              </div>

              <div>
                <span className="text-slate-500 uppercase tracking-wider font-semibold block">
                  Email Address
                </span>
                {currentCase.email ? (
                  <a
                    href={`mailto:${currentCase.email}`}
                    className="text-gold font-medium hover:underline inline-flex items-center gap-1 mt-0.5"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {currentCase.email}
                  </a>
                ) : (
                  <span className="text-slate-400 italic">Not provided</span>
                )}
              </div>

              <div>
                <span className="text-slate-500 uppercase tracking-wider font-semibold block">
                  Hospital / Visitation Venue
                </span>
                <span className="text-white font-medium inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {currentCase.location || "Sanctuary / Home Residence"}
                </span>
              </div>
            </div>

            <div>
              <span className="text-slate-500 text-xs uppercase tracking-wider font-semibold block mb-1">
                Intake Narrative & Spiritual Burden:
              </span>
              <p className="text-sm text-slate-200 leading-relaxed font-light">
                {currentCase.details}
              </p>
            </div>
          </div>
        </div>

        {/* 4. CONFIDENTIAL INTERACTION CHRONOLOGY */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Clock className="h-5 w-5 text-gold" />
                Confidential Interaction Chronology ({currentCase.logs.length})
              </h3>
              <p className="text-xs text-slate-400">
                Tamper-evident logs of hospital bedside visits, phone consultations, and counsel sessions.
              </p>
            </div>

            <Button
              variant="gold"
              size="sm"
              onClick={() => setShowLogForm(!showLogForm)}
              className="text-xs gap-1.5 text-black font-semibold shadow-gold-sm shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              {showLogForm ? "Cancel Log" : "Log Pastoral Visit / Call"}
            </Button>
          </div>

          {/* Inline Log Form */}
          {showLogForm && (
            <form
              onSubmit={handleLogInteractionSubmit}
              className="p-5 rounded-2xl bg-[#161928] border border-gold/40 space-y-4 animate-in fade-in duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-white flex items-center gap-1.5">
                  <MessageSquare className="h-4 w-4 text-gold" />
                  Record New Pastoral Interaction
                </span>
                <button
                  type="button"
                  onClick={() => setShowLogForm(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Interaction Type
                  </label>
                  <select
                    value={interactionType}
                    onChange={(e) => setInteractionType(e.target.value as InteractionType)}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  >
                    <option value="HOSPITAL_VISIT" className="bg-[#161928]">Hospital Bedside Anointing & Visit</option>
                    <option value="PHONE_CALL" className="bg-[#161928]">Pastoral Telephone Consultation</option>
                    <option value="HOME_VISITATION" className="bg-[#161928]">Home Visitation / Holy Communion</option>
                    <option value="COUNSELING_SESSION" className="bg-[#161928]">In-Person Pastoral Counseling</option>
                    <option value="PRAYER_SESSION" className="bg-[#161928]">Targeted Intercessory Prayer Vigil</option>
                    <option value="BENEVOLENCE_DISPATCH" className="bg-[#161928]">Welfare & Relief Dispatch</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Next Follow-up Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  >
                  </input>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Scripture Referenced / Promised (Optional)
                </label>
                <input
                  type="text"
                  value={scripture}
                  onChange={(e) => setScripture(e.target.value)}
                  placeholder="e.g. Jeremiah 30:17 - 'For I will restore health unto thee'"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Interaction Summary & Spiritual Outcome
                </label>
                <textarea
                  required
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Summarize the pastoral consultation, patient state, agreement prayers, or counsel given..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowLogForm(false)}
                  className="text-xs"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isLogging || !summary.trim()}
                  className="text-xs text-black font-semibold gap-1.5 shadow-gold-sm"
                >
                  {isLogging ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Logging...
                    </>
                  ) : (
                    <>
                      <Send className="h-3 w-3" />
                      Save Interaction Log
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {/* Chronological List of Logs */}
          {currentCase.logs.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <Clock className="h-8 w-8 text-slate-500 mx-auto" />
              <p className="text-xs text-slate-400 font-light">
                No pastoral interactions logged yet. Click &ldquo;Log Pastoral Visit / Call&rdquo; to record your first touchpoint.
              </p>
            </div>
          ) : (
            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
              {currentCase.logs.map((log) => (
                <div key={log.id} className="relative space-y-2">
                  {/* Timeline dot */}
                  <div className="absolute -left-6 top-1.5 h-3 w-3 rounded-full bg-gold border-2 border-[#0C0E16]" />

                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-gold/30 text-gold text-[10px]">
                          {log.interactionType.replace(/_/g, " ")}
                        </Badge>
                        <span className="font-semibold text-white">
                          {log.ministerName}
                        </span>
                      </div>

                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(log.createdAt).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {log.summary}
                    </p>

                    {log.scriptureReferenced && (
                      <div className="flex items-center gap-1.5 text-xs text-gold/90 font-serif italic pt-1">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>Scripture: {log.scriptureReferenced}</span>
                      </div>
                    )}

                    {log.followUpDate && (
                      <div className="flex items-center gap-1.5 text-[11px] text-blue-400 font-mono pt-0.5">
                        <Calendar className="h-3 w-3" />
                        <span>Next Follow-up Target: {new Date(log.followUpDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
