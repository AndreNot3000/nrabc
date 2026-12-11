"use client";

import * as React from "react";
import Link from "next/link";
import { MemberPrayerRequestItem } from "../types/portal.types";
import {
  submitMemberPrayerAction,
  sharePraiseReportAction,
} from "../actions/portal.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  HeartHandshake,
  Plus,
  Sparkles,
  Shield,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Lock,
  Globe,
  Users,
  Send,
  Loader2,
  X,
} from "lucide-react";

interface PrayerRequestsSectionProps {
  prayerRequests: MemberPrayerRequestItem[];
}

export function PrayerRequestsSection({ prayerRequests: initialPrayers }: PrayerRequestsSectionProps) {
  const [prayers, setPrayers] = React.useState<MemberPrayerRequestItem[]>(initialPrayers);

  // New Prayer Request Form State
  const [showNewForm, setShowNewForm] = React.useState(false);
  const [content, setContent] = React.useState("");
  const [category, setCategory] = React.useState("Spiritual Growth");
  const [visibility, setVisibility] = React.useState<"PASTORAL_ONLY" | "CARE_INTERCESSORS" | "PUBLIC_WALL">(
    "PASTORAL_ONLY"
  );

  // Praise Report Dialog State
  const [activePraisePrayerId, setActivePraisePrayerId] = React.useState<string | null>(null);
  const [praiseNotes, setPraiseNotes] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSubmitNewPrayer = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const res = await submitMemberPrayerAction({ content, category, visibility });
    setIsLoading(false);

    if (res.success && res.data) {
      setPrayers((prev) => [res.data as MemberPrayerRequestItem, ...prev]);
      setContent("");
      setShowNewForm(false);
      setSuccessMessage(res.message);
      setTimeout(() => setSuccessMessage(null), 5000);
    } else {
      setErrorMessage(res.message);
    }
  };

  const handlePraiseReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePraisePrayerId) return;

    setIsLoading(true);
    setErrorMessage(null);

    const res = await sharePraiseReportAction({
      prayerId: activePraisePrayerId,
      praiseReportNotes: praiseNotes,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      setPrayers((prev) =>
        prev.map((p) => (p.id === activePraisePrayerId ? (res.data as MemberPrayerRequestItem) : p))
      );
      setActivePraisePrayerId(null);
      setPraiseNotes("");
      setSuccessMessage("Praise the Lord! Your praise report has been celebrated.");
      setTimeout(() => setSuccessMessage(null), 5000);
    } else {
      setErrorMessage(res.message);
    }
  };

  const getStatusBadge = (status: MemberPrayerRequestItem["status"]) => {
    switch (status) {
      case "PRAISE_REPORT":
        return (
          <Badge variant="outline" className="text-amber-400 border-amber-500/40 gap-1 text-[11px]">
            <Sparkles className="h-3 w-3 text-gold" /> Praise Report / Answered
          </Badge>
        );
      case "IN_PRAYER":
        return (
          <Badge variant="outline" className="text-sky-400 border-sky-500/40 gap-1 text-[11px]">
            <Clock className="h-3 w-3" /> Pastors Interceding
          </Badge>
        );
      case "NEW":
        return (
          <Badge variant="outline" className="text-emerald-400 border-emerald-500/40 gap-1 text-[11px]">
            <CheckCircle2 className="h-3 w-3" /> Received
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-slate-400 border-white/10 text-[11px]">
            {status}
          </Badge>
        );
    }
  };

  const getVisibilityIcon = (visibility: MemberPrayerRequestItem["visibility"]) => {
    switch (visibility) {
      case "PASTORAL_ONLY":
        return (
          <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
            <Lock className="h-3 w-3 text-gold" /> Confidential (Pastoral Team Only)
          </span>
        );
      case "CARE_INTERCESSORS":
        return (
          <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
            <Users className="h-3 w-3 text-sky-400" /> Church Intercessory Team
          </span>
        );
      case "PUBLIC_WALL":
        return (
          <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
            <Globe className="h-3 w-3 text-emerald-400" /> Public Testimony Wall
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl font-bold text-white">
              Pastoral Prayer Requests & Praise Reports ({prayers.length})
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Confidential pastoral intercession. Share prayer burdens or testify of God&apos;s faithfulness.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/portal/prayer">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-xs gap-1.5 text-gold border-gold/30 hover:bg-gold/10"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Full Prayer Journal
            </Button>
          </Link>

          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={() => setShowNewForm(!showNewForm)}
            className="text-xs gap-1.5 text-black shadow-gold-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            {showNewForm ? "Cancel" : "New Prayer Request"}
          </Button>
        </div>
      </div>

      {/* Status Alerts */}
      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-400 text-xs animate-in fade-in">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* NEW PRAYER REQUEST DRAWER */}
      {showNewForm && (
        <form
          onSubmit={handleSubmitNewPrayer}
          className="p-6 rounded-2xl bg-gradient-to-b from-[#121524] to-[#0D0F17] border border-gold/40 space-y-4 animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-gold" />
              <h4 className="font-serif text-base font-bold text-white">
                Submit Confidential Prayer Request
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-slate-300">
            Our pastoral leadership and dedicated intercessors pray over every request submitted in accordance with James 5:16.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Prayer Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#12141F] border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
              >
                <option value="Spiritual Growth">Spiritual Growth & Guidance</option>
                <option value="Healing & Health">Healing, Health & Deliverance</option>
                <option value="Career & Business">Career, Business & Employment</option>
                <option value="Family & Marriage">Family, Marriage & Children</option>
                <option value="Fruit of the Womb">Fruit of the Womb & Safe Delivery</option>
                <option value="Academic & Exams">Academic Success & Breakthrough</option>
                <option value="Other">General Pastoral Intercession</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Privacy & Visibility *</label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#12141F] border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
              >
                <option value="PASTORAL_ONLY">Confidential (Pastoral Team Only)</option>
                <option value="CARE_INTERCESSORS">Church Intercessory Prayer Ministry</option>
                <option value="PUBLIC_WALL">Public Praise & Prayer Wall</option>
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                Prayer Petition / Heart Burden *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={4}
                placeholder="Share your prayer request here in detail..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50 resize-y"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowNewForm(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="gold"
              size="sm"
              disabled={isLoading}
              className="text-xs gap-1.5 text-black"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Submit to Pastoral Team
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* PRAISE REPORT MODAL */}
      {activePraisePrayerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl border border-gold/40 bg-[#0C0E17] text-white p-6 sm:p-8 space-y-4 shadow-gold-md animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold" />
                <h4 className="font-serif text-lg font-bold text-white">
                  Celebrate an Answered Prayer
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActivePraisePrayerId(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Testify of the goodness of God! Your praise report will be shared with the pastors to thank God for His faithfulness.
            </p>

            <form onSubmit={handlePraiseReportSubmit} className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  How Did God Answer? *
                </label>
                <textarea
                  value={praiseNotes}
                  onChange={(e) => setPraiseNotes(e.target.value)}
                  required
                  rows={4}
                  placeholder="Share the testimony of what the Lord has done..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setActivePraisePrayerId(null)}
                  className="text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isLoading}
                  className="text-xs gap-1.5 text-black"
                >
                  {isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      Record Praise Report
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRAYER CARDS LIST */}
      {prayers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {prayers.map((item) => (
            <Card
              key={item.id}
              variant="glass"
              className="p-6 border border-white/5 hover:border-gold/20 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge variant="gold" className="text-[10px] uppercase">
                    {item.category}
                  </Badge>
                  {getVisibilityIcon(item.visibility)}
                </div>

                <div className="flex items-center gap-3">
                  {getStatusBadge(item.status)}
                  {item.status !== "PRAISE_REPORT" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setActivePraisePrayerId(item.id);
                        setPraiseNotes("");
                      }}
                      className="text-[11px] gap-1 py-1 h-7 border-gold/40 text-gold hover:bg-gold/10"
                    >
                      <Sparkles className="h-3 w-3" />
                      Share Praise Report
                    </Button>
                  )}
                </div>
              </div>

              {/* Main Prayer Text */}
              <p className="text-sm text-slate-200 leading-relaxed font-light">
                &ldquo;{item.content}&rdquo;
              </p>

              {/* Praise Report Note If Answered */}
              {item.status === "PRAISE_REPORT" && item.praiseReportNotes && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span>Answered Testimony:</span>
                  </div>
                  <p className="text-xs text-slate-300 italic">
                    {item.praiseReportNotes}
                  </p>
                </div>
              )}

              {/* Pastoral Encouragement Note */}
              {item.pastorNotes && (
                <div className="p-3.5 rounded-xl bg-white/[0.02] border-l-2 border-gold space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-gold">
                      Pastoral Care ({item.pastorName || "Pastoral Office"})
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    {item.pastorNotes}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card variant="glass" className="p-10 text-center space-y-3">
          <HeartHandshake className="h-10 w-10 text-slate-600 mx-auto" />
          <h4 className="font-serif text-base text-white">No Prayer Requests Submitted</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You do not have any active prayer requests. Submit your petition to our pastoral intercessory team.
          </p>
          <Button
            variant="gold"
            size="sm"
            onClick={() => setShowNewForm(true)}
            className="text-xs text-black"
          >
            Submit Prayer Request
          </Button>
        </Card>
      )}
    </div>
  );
}
