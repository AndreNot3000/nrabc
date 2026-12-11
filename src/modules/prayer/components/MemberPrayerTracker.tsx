"use client";

import * as React from "react";
import {
  PrayerRequestItem,
  PrayerCategory,
  PRAYER_CATEGORIES,
} from "../types/prayer.types";
import { sharePraiseReportAction } from "../actions/prayer.actions";
import { PrayerSubmissionForm } from "./PrayerSubmissionForm";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  HeartHandshake,
  Plus,
  Sparkles,
  Lock,
  Shield,
  Globe,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  UserCheck,
  Send,
  Loader2,
  X,
  Calendar,
} from "lucide-react";

interface MemberPrayerTrackerProps {
  initialPrayers: PrayerRequestItem[];
  currentUser?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}

type TabFilter = "ALL" | "IN_PRAYER" | "PRAISE_REPORT" | "PASTORAL_ONLY";

export function MemberPrayerTracker({ initialPrayers, currentUser }: MemberPrayerTrackerProps) {
  const [prayers, setPrayers] = React.useState<PrayerRequestItem[]>(initialPrayers);
  const [activeTab, setActiveTab] = React.useState<TabFilter>("ALL");
  const [showSubmitModal, setShowSubmitModal] = React.useState(false);

  // Praise Report Dialog State
  const [activePraiseId, setActivePraiseId] = React.useState<string | null>(null);
  const [praiseText, setPraiseText] = React.useState("");
  const [sharePublicly, setSharePublicly] = React.useState(true);
  const [isSubmittingPraise, setIsSubmittingPraise] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  // Spiritual Metrics
  const stats = React.useMemo(() => {
    const total = prayers.length;
    const inPrayer = prayers.filter((p) => p.status === "IN_PRAYER" || p.status === "NEW").length;
    const praises = prayers.filter((p) => p.status === "PRAISE_REPORT").length;
    const pastoralNotesCount = prayers.filter((p) => !!p.pastorNotes).length;
    return { total, inPrayer, praises, pastoralNotesCount };
  }, [prayers]);

  // Tab Filtering
  const filteredPrayers = React.useMemo(() => {
    switch (activeTab) {
      case "IN_PRAYER":
        return prayers.filter((p) => p.status === "IN_PRAYER" || p.status === "NEW");
      case "PRAISE_REPORT":
        return prayers.filter((p) => p.status === "PRAISE_REPORT");
      case "PASTORAL_ONLY":
        return prayers.filter((p) => p.visibility === "PASTORAL_ONLY");
      default:
        return prayers;
    }
  }, [prayers, activeTab]);

  const handlePraiseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePraiseId || !praiseText.trim()) return;

    setIsSubmittingPraise(true);
    setStatusMessage(null);

    const res = await sharePraiseReportAction({
      prayerId: activePraiseId,
      praiseReportText: praiseText.trim(),
      sharePublicly,
    });

    setIsSubmittingPraise(false);

    if (res.success && res.data) {
      setPrayers((prev) =>
        prev.map((p) => (p.id === activePraiseId ? (res.data as PrayerRequestItem) : p))
      );
      setActivePraiseId(null);
      setPraiseText("");
      setStatusMessage("Praise the Lord! Your praise testimony has been celebrated.");
      setTimeout(() => setStatusMessage(null), 5000);
    } else {
      setStatusMessage(res.message || "Failed to share testimony.");
    }
  };

  const handlePrayerCreated = (newPrayer: PrayerRequestItem) => {
    setPrayers((prev) => [newPrayer, ...prev]);
    setShowSubmitModal(false);
    setStatusMessage("Your prayer petition has been received at the altar.");
    setTimeout(() => setStatusMessage(null), 5000);
  };

  const getVisibilityBadge = (visibility: PrayerRequestItem["visibility"]) => {
    switch (visibility) {
      case "PASTORAL_ONLY":
        return (
          <Badge variant="outline" className="text-[10px] border-gold/40 text-gold gap-1">
            <Lock className="h-3 w-3" />
            Pastoral Only
          </Badge>
        );
      case "CARE_INTERCESSORS":
        return (
          <Badge variant="outline" className="text-[10px] border-rose-500/40 text-rose-400 gap-1">
            <Shield className="h-3 w-3" />
            Care Intercessors
          </Badge>
        );
      case "PUBLIC_WALL":
        return (
          <Badge variant="outline" className="text-[10px] border-sky-400/40 text-sky-400 gap-1">
            <Globe className="h-3 w-3" />
            Public Wall
          </Badge>
        );
    }
  };

  const getStatusBadge = (status: PrayerRequestItem["status"]) => {
    switch (status) {
      case "PRAISE_REPORT":
        return (
          <Badge variant="gold" className="text-[10px] gap-1 shadow-gold-sm">
            <Sparkles className="h-3 w-3" />
            Answered / Praise Report
          </Badge>
        );
      case "FOLLOWED_UP":
        return (
          <Badge variant="outline" className="text-[10px] border-purple-500/40 text-purple-400 gap-1">
            <UserCheck className="h-3 w-3" />
            Pastoral Counsel Logged
          </Badge>
        );
      case "IN_PRAYER":
        return (
          <Badge variant="outline" className="text-[10px] border-blue-500/40 text-blue-400 gap-1">
            <Clock className="h-3 w-3" />
            At Intercessory Altar
          </Badge>
        );
      case "NEW":
        return (
          <Badge variant="outline" className="text-[10px] border-emerald-500/40 text-emerald-400 gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Received by Pastors
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-[10px] border-slate-500/40 text-slate-400">
            {status}
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. TOP HEADER & SUMMARY METRICS */}
      <div className="rounded-3xl border border-gold/30 bg-gradient-to-r from-[#12141F] via-[#161928] to-[#0D0F17] p-6 sm:p-8 shadow-gold-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="gold">Member Spiritual Ledger</Badge>
            <span className="text-xs text-slate-400 font-mono">Confidential Care Engine</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
            My Prayer Petitions & Praises
          </h1>
          <p className="text-sm text-slate-300 max-w-xl font-light">
            Track your petitions before the throne of grace, receive biblical counsel from pastors, and testify to the glory of God.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          onClick={() => setShowSubmitModal(!showSubmitModal)}
          className="text-black font-semibold gap-1.5 shadow-gold shrink-0"
        >
          {showSubmitModal ? (
            <>
              <X className="h-4 w-4" />
              Close Form
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              New Petition
            </>
          )}
        </Button>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-gold/10 border border-gold/30 text-gold text-xs flex items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* 2. SUBMIT NEW PETITION COLLAPSIBLE FORM */}
      {showSubmitModal && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
          <PrayerSubmissionForm
            initialUser={currentUser}
            onSuccess={handlePrayerCreated}
          />
        </div>
      )}

      {/* 3. METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setActiveTab("ALL")}
          className={`cursor-pointer rounded-2xl p-4 border transition-all ${
            activeTab === "ALL"
              ? "bg-gold/10 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/30"
          }`}
        >
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            Total Petitions
          </span>
          <div className="text-2xl font-serif font-bold text-white mt-1">
            {stats.total}
          </div>
        </div>

        <div
          onClick={() => setActiveTab("IN_PRAYER")}
          className={`cursor-pointer rounded-2xl p-4 border transition-all ${
            activeTab === "IN_PRAYER"
              ? "bg-blue-500/10 border-blue-400 shadow-sm"
              : "bg-white/[0.02] border-white/5 hover:border-blue-400/30"
          }`}
        >
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            At Altar (Active)
          </span>
          <div className="text-2xl font-serif font-bold text-blue-400 mt-1">
            {stats.inPrayer}
          </div>
        </div>

        <div
          onClick={() => setActiveTab("PRAISE_REPORT")}
          className={`cursor-pointer rounded-2xl p-4 border transition-all ${
            activeTab === "PRAISE_REPORT"
              ? "bg-gold/15 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/40"
          }`}
        >
          <span className="text-[10px] uppercase tracking-wider text-gold font-semibold block flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Answered Praises
          </span>
          <div className="text-2xl font-serif font-bold text-gold mt-1">
            {stats.praises}
          </div>
        </div>

        <div
          onClick={() => setActiveTab("PASTORAL_ONLY")}
          className={`cursor-pointer rounded-2xl p-4 border transition-all ${
            activeTab === "PASTORAL_ONLY"
              ? "bg-purple-500/10 border-purple-400 shadow-sm"
              : "bg-white/[0.02] border-white/5 hover:border-purple-400/30"
          }`}
        >
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block flex items-center gap-1">
            <Lock className="h-3 w-3" /> Pastoral Only
          </span>
          <div className="text-2xl font-serif font-bold text-white mt-1">
            {prayers.filter((p) => p.visibility === "PASTORAL_ONLY").length}
          </div>
        </div>
      </div>

      {/* 4. TABS BAR */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab("ALL")}
          className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === "ALL"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          All Petitions ({prayers.length})
        </button>
        <button
          onClick={() => setActiveTab("IN_PRAYER")}
          className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === "IN_PRAYER"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          At Altar ({stats.inPrayer})
        </button>
        <button
          onClick={() => setActiveTab("PRAISE_REPORT")}
          className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === "PRAISE_REPORT"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Praise Reports ({stats.praises})
        </button>
        <button
          onClick={() => setActiveTab("PASTORAL_ONLY")}
          className={`px-3.5 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
            activeTab === "PASTORAL_ONLY"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Confidential Pastoral
        </button>
      </div>

      {/* 5. PRAYER PETITIONS LIST */}
      {filteredPrayers.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
          <HeartHandshake className="h-10 w-10 text-gold/40 mx-auto" />
          <p className="text-sm text-slate-400 font-light">
            No petitions found in this filter category.
          </p>
          <Button
            variant="gold"
            size="sm"
            onClick={() => setShowSubmitModal(true)}
            className="text-black font-semibold gap-1.5 text-xs shadow-gold-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            Submit Your First Petition
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPrayers.map((prayer) => {
            const catMeta = PRAYER_CATEGORIES[prayer.category];
            const isPraise = prayer.status === "PRAISE_REPORT";
            const isEditingPraise = activePraiseId === prayer.id;

            return (
              <Card
                key={prayer.id}
                className={`border transition-all ${
                  isPraise
                    ? "border-gold/30 bg-gradient-to-r from-[#121524] to-[#0D0F18]"
                    : "border-white/10 bg-[#0E1017]/90"
                }`}
              >
                <CardContent className="p-6 space-y-5">
                  {/* Item Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          catMeta?.badgeColor || "border-white/10 text-slate-300"
                        }`}
                      >
                        {catMeta?.label || prayer.category}
                      </span>
                      {getVisibilityBadge(prayer.visibility)}
                      {getStatusBadge(prayer.status)}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                      <span>Ref #{prayer.id}</span>
                      <span>•</span>
                      <span>{new Date(prayer.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Title & Body */}
                  <div className="space-y-1.5">
                    {prayer.title && (
                      <h3 className="font-serif text-lg font-semibold text-white">
                        {prayer.title}
                      </h3>
                    )}
                    <p className="text-sm text-slate-300 leading-relaxed font-light">
                      {prayer.content}
                    </p>
                  </div>

                  {/* Pastoral Counsel Callout */}
                  {prayer.pastorNotes && (
                    <div className="p-4 rounded-2xl bg-gold/5 border border-gold/25 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-gold flex items-center gap-1.5">
                          <UserCheck className="h-4 w-4" />
                          {prayer.assignedPastorName || "Pastoral Care Minister"}
                        </span>
                        {prayer.pastorFollowedUpAt && (
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(prayer.pastorFollowedUpAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-200 italic leading-relaxed">
                        &ldquo;{prayer.pastorNotes}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Praise Report / Answered Testimony Box */}
                  {isPraise && prayer.praiseReportText && (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <Sparkles className="h-4 w-4" />
                        <span>Answered Testimony:</span>
                      </div>
                      <p className="text-xs text-white leading-relaxed">
                        {prayer.praiseReportText}
                      </p>
                    </div>
                  )}

                  {/* Actions Bar */}
                  <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-400 flex items-center gap-1.5">
                      <HeartHandshake className="h-3.5 w-3.5 text-rose-400" />
                      <span>{prayer.prayCount} believers agreed in prayer</span>
                    </div>

                    {!isPraise && !isEditingPraise && (
                      <Button
                        variant="gold"
                        size="sm"
                        onClick={() => {
                          setActivePraiseId(prayer.id);
                          setPraiseText("");
                        }}
                        className="text-xs gap-1.5 text-black font-semibold shadow-gold-sm"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        God Has Answered! Share Praise Report
                      </Button>
                    )}
                  </div>

                  {/* Inline Praise Report Submission Dialog */}
                  {isEditingPraise && (
                    <form
                      onSubmit={handlePraiseSubmit}
                      className="p-5 rounded-2xl bg-[#161928] border border-gold/40 space-y-4 animate-in fade-in duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gold">
                          <Sparkles className="h-4 w-4" />
                          <h4 className="font-serif text-sm font-semibold text-white">
                            Share How God Answered This Prayer
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActivePraiseId(null)}
                          className="text-slate-400 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <textarea
                        required
                        rows={3}
                        value={praiseText}
                        onChange={(e) => setPraiseText(e.target.value)}
                        placeholder="Testify of what God did! (e.g., Doctors gave a clean bill of health, job appointment received, restored peace in the home...)"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                          <input
                            type="checkbox"
                            checked={sharePublicly}
                            onChange={(e) => setSharePublicly(e.target.checked)}
                            className="h-4 w-4 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                          />
                          <span>Publish on Church Public Praise Wall for all to celebrate</span>
                        </label>

                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => setActivePraiseId(null)}
                            className="text-xs"
                          >
                            Cancel
                          </Button>

                          <Button
                            type="submit"
                            variant="gold"
                            size="sm"
                            disabled={isSubmittingPraise || praiseText.trim().length < 10}
                            className="text-xs text-black font-semibold gap-1.5 shadow-gold-sm"
                          >
                            {isSubmittingPraise ? (
                              <>
                                <Loader2 className="h-3 w-3 animate-spin" />
                                Celebrating...
                              </>
                            ) : (
                              <>
                                <Send className="h-3 w-3" />
                                Publish Testimony
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
