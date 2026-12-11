"use client";

import * as React from "react";
import {
  CareCaseItem,
  CareMinister,
  CareDashboardMetrics,
  CareType,
  CareUrgency,
  CARE_TYPES,
} from "../types/care.types";
import { createCareCaseAction } from "../actions/care.actions";
import { CareDashboardHeader } from "./CareDashboardHeader";
import { CareCaseCard } from "./CareCaseCard";
import { CareCaseDetailModal } from "./CareCaseDetailModal";
import { Button } from "@/shared/components/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import {
  Search,
  Filter,
  Plus,
  HeartHandshake,
  Loader2,
  X,
  AlertTriangle,
  User,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

interface CareConsoleViewProps {
  initialCases: CareCaseItem[];
  initialMinisters: CareMinister[];
  initialMetrics: CareDashboardMetrics;
}

type TabFilter = "ALL" | "CRITICAL" | "TRIAGE" | "IN_PROGRESS" | "RESOLVED";

export function CareConsoleView({
  initialCases,
  initialMinisters,
  initialMetrics,
}: CareConsoleViewProps) {
  const [cases, setCases] = React.useState<CareCaseItem[]>(initialCases);
  const [ministers] = React.useState<CareMinister[]>(initialMinisters);
  const [metrics, setMetrics] = React.useState<CareDashboardMetrics>(initialMetrics);

  // Active filters
  const [activeTab, setActiveTab] = React.useState<TabFilter>("ALL");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedMinister, setSelectedMinister] = React.useState("ALL");
  const [selectedCareType, setSelectedCareType] = React.useState<string>("ALL");

  // Modals state
  const [selectedCaseForModal, setSelectedCaseForModal] = React.useState<CareCaseItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = React.useState(false);
  const [isNewCaseModalOpen, setIsNewCaseModalOpen] = React.useState(false);

  // New Case Form State
  const [memberName, setMemberName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [careType, setCareType] = React.useState<CareType>("HOSPITAL_VISIT");
  const [urgency, setUrgency] = React.useState<CareUrgency>("HIGH");
  const [subject, setSubject] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [assignedMinisterId, setAssignedMinisterId] = React.useState("");
  const [isCreatingCase, setIsCreatingCase] = React.useState(false);
  const [createError, setCreateError] = React.useState<string | null>(null);

  // Filtered cases calculation
  const filteredCases = React.useMemo(() => {
    return cases.filter((item) => {
      // Tab filter
      if (activeTab === "CRITICAL" && item.urgency !== "CRITICAL") return false;
      if (activeTab === "TRIAGE" && item.status !== "TRIAGE" && !!item.assignedMinisterId) return false;
      if (activeTab === "IN_PROGRESS" && item.status !== "IN_PROGRESS" && item.status !== "ASSIGNED") return false;
      if (activeTab === "RESOLVED" && item.status !== "RESOLVED") return false;

      // Minister filter
      if (selectedMinister !== "ALL") {
        if (selectedMinister === "UNASSIGNED" && !!item.assignedMinisterId) return false;
        if (selectedMinister !== "UNASSIGNED" && item.assignedMinisterId !== selectedMinister) return false;
      }

      // Care type filter
      if (selectedCareType !== "ALL" && item.careType !== selectedCareType) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          item.memberName.toLowerCase().includes(q) ||
          item.subject.toLowerCase().includes(q) ||
          item.details.toLowerCase().includes(q) ||
          (item.location && item.location.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    });
  }, [cases, activeTab, selectedMinister, selectedCareType, searchQuery]);

  const handleOpenCase = (c: CareCaseItem) => {
    setSelectedCaseForModal(c);
    setIsDetailModalOpen(true);
  };

  const handleCaseUpdated = (updated: CareCaseItem) => {
    setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setSelectedCaseForModal(updated);
    // Recalculate local quick metrics
    const totalActive = cases.filter((c) => c.status !== "RESOLVED" && c.status !== "FOLLOWED_UP").length;
    const critical = cases.filter((c) => c.urgency === "CRITICAL" && c.status !== "RESOLVED").length;
    const triage = cases.filter((c) => c.status === "TRIAGE" || !c.assignedMinisterId).length;
    setMetrics((prev) => ({
      ...prev,
      totalActiveCases: totalActive,
      criticalCases: critical,
      unassignedTriage: triage,
    }));
  };

  const handleCreateCaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim() || !subject.trim() || !details.trim()) return;

    setIsCreatingCase(true);
    setCreateError(null);

    const res = await createCareCaseAction({
      memberName: memberName.trim(),
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      careType,
      urgency,
      subject: subject.trim(),
      details: details.trim(),
      location: location.trim() || undefined,
      assignedMinisterId: assignedMinisterId || undefined,
    });

    setIsCreatingCase(false);

    if (res.success && res.data) {
      setCases((prev) => [res.data as CareCaseItem, ...prev]);
      setIsNewCaseModalOpen(false);
      // Reset form
      setMemberName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setDetails("");
      setLocation("");
      setAssignedMinisterId("");
      // Open new case file directly
      handleOpenCase(res.data as CareCaseItem);
    } else {
      setCreateError(res.message || "Failed to create care case.");
    }
  };

  return (
    <div className="space-y-10">
      {/* 1. TOP METRICS & TITLE */}
      <CareDashboardHeader
        metrics={metrics}
        onNewCaseClick={() => setIsNewCaseModalOpen(true)}
      />

      {/* 2. FILTER & SEARCH CONTROL BAR */}
      <div className="space-y-4">
        {/* Search & Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by congregant name, subject, or hospital location..."
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500 pointer-events-none" />
          </div>

          {/* Minister Filter */}
          <div>
            <select
              value={selectedMinister}
              onChange={(e) => setSelectedMinister(e.target.value)}
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="ALL" className="bg-[#0C0E16]">All Ministers ({ministers.length})</option>
              <option value="UNASSIGNED" className="bg-[#0C0E16]">⚠️ Unassigned (Triage)</option>
              {ministers.map((m) => (
                <option key={m.id} value={m.id} className="bg-[#0C0E16]">
                  {m.name} ({m.activeCaseCount} active)
                </option>
              ))}
            </select>
          </div>

          {/* Care Type Filter */}
          <div>
            <select
              value={selectedCareType}
              onChange={(e) => setSelectedCareType(e.target.value)}
              className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2.5 text-xs text-white focus:border-gold focus:outline-none"
            >
              <option value="ALL" className="bg-[#0C0E16]">All Care Types</option>
              {(Object.keys(CARE_TYPES) as CareType[]).map((key) => (
                <option key={key} value={key} className="bg-[#0C0E16]">
                  {CARE_TYPES[key].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab Filter Pills */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-xs overflow-x-auto">
          <button
            onClick={() => setActiveTab("ALL")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
              activeTab === "ALL"
                ? "bg-gold text-black font-semibold shadow-gold-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All Cases ({cases.length})
          </button>

          <button
            onClick={() => setActiveTab("CRITICAL")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 flex items-center gap-1.5 ${
              activeTab === "CRITICAL"
                ? "bg-rose-500 text-white font-semibold shadow-sm"
                : "text-rose-400 hover:bg-rose-500/10"
            }`}
          >
            <AlertTriangle className="h-3 w-3" />
            Critical & Emergency ({cases.filter((c) => c.urgency === "CRITICAL").length})
          </button>

          <button
            onClick={() => setActiveTab("TRIAGE")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
              activeTab === "TRIAGE"
                ? "bg-amber-500 text-black font-semibold shadow-sm"
                : "text-amber-400 hover:bg-amber-500/10"
            }`}
          >
            Intake Triage ({cases.filter((c) => c.status === "TRIAGE" || !c.assignedMinisterId).length})
          </button>

          <button
            onClick={() => setActiveTab("IN_PROGRESS")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
              activeTab === "IN_PROGRESS"
                ? "bg-gold text-black font-semibold shadow-gold-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            In Progress / Active ({cases.filter((c) => c.status === "IN_PROGRESS" || c.status === "ASSIGNED").length})
          </button>

          <button
            onClick={() => setActiveTab("RESOLVED")}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
              activeTab === "RESOLVED"
                ? "bg-emerald-500 text-white font-semibold shadow-sm"
                : "text-emerald-400 hover:bg-emerald-500/10"
            }`}
          >
            Resolved ({cases.filter((c) => c.status === "RESOLVED").length})
          </button>
        </div>
      </div>

      {/* 3. CASE CARDS GRID */}
      {filteredCases.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
          <HeartHandshake className="h-10 w-10 text-gold/40 mx-auto" />
          <p className="text-sm text-slate-400 font-light">
            No pastoral cases match your current filter settings.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setActiveTab("ALL");
              setSelectedMinister("ALL");
              setSelectedCareType("ALL");
              setSearchQuery("");
            }}
            className="text-xs text-gold border-gold/30"
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((careCase) => (
            <CareCaseCard
              key={careCase.id}
              careCase={careCase}
              onOpenCase={handleOpenCase}
            />
          ))}
        </div>
      )}

      {/* 4. DETAIL MODAL */}
      {selectedCaseForModal && (
        <CareCaseDetailModal
          careCase={selectedCaseForModal}
          ministers={ministers}
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          onCaseUpdated={handleCaseUpdated}
        />
      )}

      {/* 5. NEW CARE CASE MODAL */}
      {isNewCaseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#0C0E16] border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-xl font-bold text-white">
                  Initiate Pastoral Care Case
                </h3>
              </div>
              <button
                onClick={() => setIsNewCaseModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {createError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {createError}
              </div>
            )}

            <form onSubmit={handleCreateCaseSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Congregant Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="e.g. Sister Grace Okon"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Telephone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Care Category *
                  </label>
                  <select
                    value={careType}
                    onChange={(e) => setCareType(e.target.value as CareType)}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  >
                    {(Object.keys(CARE_TYPES) as CareType[]).map((key) => (
                      <option key={key} value={key} className="bg-[#0C0E16]">
                        {CARE_TYPES[key].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Urgency Assessment *
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as CareUrgency)}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  >
                    <option value="CRITICAL" className="bg-[#0C0E16] text-rose-400">🚨 CRITICAL (Hospital / Bereavement)</option>
                    <option value="HIGH" className="bg-[#0C0E16] text-amber-400">⚠️ HIGH (Urgent Counseling)</option>
                    <option value="MEDIUM" className="bg-[#0C0E16] text-blue-400">MEDIUM (Standard Care)</option>
                    <option value="LOW" className="bg-[#0C0E16] text-emerald-400">ROUTINE (Home Visit)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Subject / Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Hospitalized for emergency orthopedic care"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                    Location / Venue (Optional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. LUTH Ward 2, or Home Address"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Initial Minister Assignment (Optional)
                </label>
                <select
                  value={assignedMinisterId}
                  onChange={(e) => setAssignedMinisterId(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                >
                  <option value="" className="bg-[#0C0E16]">
                    Leave in Triage Queue (Assign later)
                  </option>
                  {ministers.map((m) => (
                    <option key={m.id} value={m.id} className="bg-[#0C0E16]">
                      {m.name} ({m.title})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Case Details & Background Narrative *
                </label>
                <textarea
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Detail the spiritual, emotional, or physical situation requiring care..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3 text-xs text-white focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsNewCaseModalOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isCreatingCase || !memberName.trim() || !subject.trim()}
                  className="text-black font-semibold shadow-gold-sm"
                >
                  {isCreatingCase ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Initiating Case...
                    </>
                  ) : (
                    "Open Pastoral Case"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
