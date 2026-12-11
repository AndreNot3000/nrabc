"use client";

import * as React from "react";
import { submitPrayerAction } from "../actions/prayer.actions";
import {
  PrayerCategory,
  PrayerVisibility,
  PRAYER_CATEGORIES,
  PrayerRequestItem,
} from "../types/prayer.types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Lock,
  Shield,
  Globe,
  HeartHandshake,
  PhoneCall,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  Mail,
  Phone,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

interface PrayerSubmissionFormProps {
  initialUser?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  onSuccess?: (prayer: PrayerRequestItem) => void;
}

export function PrayerSubmissionForm({ initialUser, onSuccess }: PrayerSubmissionFormProps) {
  const [submitterName, setSubmitterName] = React.useState(initialUser?.name || "");
  const [isAnonymous, setIsAnonymous] = React.useState(false);
  const [email, setEmail] = React.useState(initialUser?.email || "");
  const [phone, setPhone] = React.useState(initialUser?.phone || "");
  const [category, setCategory] = React.useState<PrayerCategory>("HEALING");
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [visibility, setVisibility] = React.useState<PrayerVisibility>("PASTORAL_ONLY");
  const [urgentCallback, setUrgentCallback] = React.useState(false);

  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [submittedPrayer, setSubmittedPrayer] = React.useState<PrayerRequestItem | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const res = await submitPrayerAction({
      submitterName: isAnonymous ? (submitterName.trim() || "Anonymous Disciple") : submitterName.trim(),
      isAnonymous,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      category,
      title: title.trim() || undefined,
      content: content.trim(),
      visibility,
      urgentCallback,
    });

    setIsLoading(false);

    if (res.success && res.data) {
      setSubmittedPrayer(res.data);
      if (onSuccess) onSuccess(res.data);
    } else {
      setErrorMessage(res.message || "Failed to submit petition. Please verify your inputs.");
    }
  };

  const handleReset = () => {
    setSubmittedPrayer(null);
    setContent("");
    setTitle("");
    setUrgentCallback(false);
  };

  if (submittedPrayer) {
    return (
      <Card className="border-gold/40 bg-gradient-to-b from-[#12141F] to-[#0D0F17] shadow-gold-sm text-center p-8 sm:p-12">
        <div className="max-w-md mx-auto space-y-6">
          <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <Badge variant="gold">
              {submittedPrayer.visibility === "PASTORAL_ONLY"
                ? "Confidential Pastoral Petitions"
                : submittedPrayer.visibility === "CARE_INTERCESSORS"
                ? "Intercessory Altar"
                : "Public Praise Wall"}
            </Badge>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Your Petition is Lifted
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              We have received your prayer request and our pastoral team has entered into agreement with you.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-left space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-gold">Ref #{submittedPrayer.id}</span>
              <span>Category: {PRAYER_CATEGORIES[submittedPrayer.category]?.label}</span>
            </div>
            <p className="text-sm text-white italic line-clamp-3">
              &ldquo;{submittedPrayer.content}&rdquo;
            </p>
          </div>

          {submittedPrayer.urgentCallback && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs text-left flex items-start gap-2.5">
              <PhoneCall className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Urgent pastoral follow-up requested. A member of the pastoral care counseling team will contact you shortly.
              </span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="gold" size="sm" onClick={handleReset} className="text-black font-semibold">
              Submit Another Petition
            </Button>
            {submittedPrayer.visibility === "PUBLIC_WALL" && (
              <a href="#praise-wall-section">
                <Button variant="outline" size="sm" className="w-full text-white">
                  View on Praise Wall
                </Button>
              </a>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-white/10 bg-[#0E1017]/90 backdrop-blur-md shadow-2xl">
      <CardHeader className="border-b border-white/5 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="font-serif text-2xl text-white flex items-center gap-2">
              <HeartHandshake className="h-6 w-6 text-gold" />
              Submit Prayer Petition
            </CardTitle>
            <CardDescription className="text-slate-400 text-xs sm:text-sm mt-1">
              Select your required privacy level and share your prayer burden or thanksgiving.
            </CardDescription>
          </div>

          <Badge variant="outline" className="border-gold/30 text-gold text-xs w-fit">
            Pastoral Confidentiality Assured
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          {errorMessage && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 1. PRIVACY TIER SELECTOR */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center justify-between">
              <span>Step 1: Choose Confidentiality Level</span>
              <span className="text-[11px] font-normal text-gold">Strict access control</span>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Pastoral Only */}
              <div
                onClick={() => setVisibility("PASTORAL_ONLY")}
                className={`cursor-pointer rounded-2xl p-4 border transition-all flex flex-col justify-between ${
                  visibility === "PASTORAL_ONLY"
                    ? "bg-gold/10 border-gold shadow-gold-sm ring-1 ring-gold"
                    : "bg-white/[0.02] border-white/10 hover:border-gold/40 hover:bg-white/[0.04]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                      <Lock className="h-4 w-4" />
                    </div>
                    {visibility === "PASTORAL_ONLY" && (
                      <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
                    )}
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-white">
                    Pastoral Team Only
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Strictly confidential. Visible solely to the Senior Pastor and ordained pastoral executives.
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-gold font-mono">
                  <span>100% PRIVATE</span>
                </div>
              </div>

              {/* Care Intercessors */}
              <div
                onClick={() => setVisibility("CARE_INTERCESSORS")}
                className={`cursor-pointer rounded-2xl p-4 border transition-all flex flex-col justify-between ${
                  visibility === "CARE_INTERCESSORS"
                    ? "bg-rose-500/10 border-rose-500 shadow-sm ring-1 ring-rose-500"
                    : "bg-white/[0.02] border-white/10 hover:border-rose-400/40 hover:bg-white/[0.04]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
                      <Shield className="h-4 w-4" />
                    </div>
                    {visibility === "CARE_INTERCESSORS" && (
                      <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" />
                    )}
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-white">
                    Care Intercessors
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Shared exclusively with sworn, vetted prayer warriors for daily intercessory vigil agreements.
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-rose-400 font-mono">
                  <span>INTERCESSORY ALTAR</span>
                </div>
              </div>

              {/* Public Wall */}
              <div
                onClick={() => setVisibility("PUBLIC_WALL")}
                className={`cursor-pointer rounded-2xl p-4 border transition-all flex flex-col justify-between ${
                  visibility === "PUBLIC_WALL"
                    ? "bg-sky-500/10 border-sky-400 shadow-sm ring-1 ring-sky-400"
                    : "bg-white/[0.02] border-white/10 hover:border-sky-400/40 hover:bg-white/[0.04]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400">
                      <Globe className="h-4 w-4" />
                    </div>
                    {visibility === "PUBLIC_WALL" && (
                      <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
                    )}
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-white">
                    Public Praise Wall
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Shared on our church praise wall so believers worldwide can stand in faith and click &ldquo;I Prayed for This&rdquo;.
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-sky-400 font-mono">
                  <span>COMMUNITY PRAISE</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CATEGORY SELECTOR */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Step 2: Petition Category
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PRAYER_CATEGORIES) as PrayerCategory[]).map((catKey) => {
                const meta = PRAYER_CATEGORIES[catKey];
                const isSelected = category === catKey;
                return (
                  <button
                    key={catKey}
                    type="button"
                    onClick={() => setCategory(catKey)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                      isSelected
                        ? "bg-gold text-black font-semibold border-gold shadow-gold-sm scale-105"
                        : "bg-white/[0.02] border-white/10 text-slate-300 hover:border-white/30 hover:bg-white/5"
                    }`}
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-400">
              {PRAYER_CATEGORIES[category]?.description}
            </p>
          </div>

          {/* 3. CONTACT & ANONYMITY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                <span>Your Name</span>
                <span className="text-[10px] text-slate-500 font-normal">Or toggle anonymous</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required={!isAnonymous}
                  value={submitterName}
                  onChange={(e) => setSubmitterName(e.target.value)}
                  placeholder={isAnonymous ? "Anonymous Disciple" : "e.g. Sister Grace Okon"}
                  disabled={isAnonymous}
                  className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold disabled:opacity-50"
                />
                <User className="absolute right-3.5 top-3 h-4 w-4 text-slate-500 pointer-events-none" />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-white/5 text-gold focus:ring-gold"
                />
                <span className="text-xs text-slate-300">
                  Keep my name anonymous (Show as &ldquo;Anonymous Disciple&rdquo;)
                </span>
              </label>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Email Address (Optional)
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com (for pastoral follow-up)"
                  className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
                <Mail className="absolute right-3.5 top-3 h-4 w-4 text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
                <Phone className="absolute right-3.5 top-3 h-4 w-4 text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Petition Subject / Headline (Optional)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Breakthrough in medical diagnosis"
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
          </div>

          {/* 4. CONTENT TEXTAREA */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Step 3: Detail Your Petition or Thanksgiving
              </label>
              <span className="text-[11px] text-slate-500">
                {content.length}/3000 chars
              </span>
            </div>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Describe what you are believing God for, or testify of the miracle He has done. Please be as detailed or brief as you feel led..."
              className="w-full rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-y leading-relaxed"
            />
          </div>

          {/* 5. URGENT CALL BACK TOGGLE */}
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3">
            <input
              type="checkbox"
              id="urgentCallback"
              checked={urgentCallback}
              onChange={(e) => setUrgentCallback(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-amber-500/30 bg-amber-500/10 text-amber-500 focus:ring-amber-500"
            />
            <label htmlFor="urgentCallback" className="text-xs text-slate-300 cursor-pointer space-y-0.5">
              <span className="font-semibold text-amber-400 block flex items-center gap-1.5">
                <PhoneCall className="h-3.5 w-3.5" />
                Request Urgent Pastoral Care Telephone Call
              </span>
              <span className="text-slate-400 font-light block">
                Check this if you or a family member are hospitalized, in acute grief, or experiencing an urgent spiritual emergency.
              </span>
            </label>
          </div>

          {/* 6. SUBMIT BUTTON */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 flex items-center gap-1.5 font-light">
              <Shield className="h-3.5 w-3.5 text-gold" />
              <span>Guardrails active: All entries are strictly treated with pastoral sanctity.</span>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={isLoading || content.trim().length < 10}
              className="w-full sm:w-auto gap-2 text-black font-semibold shadow-gold"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Routing to Altar...
                </>
              ) : (
                <>
                  <HeartHandshake className="h-4 w-4" />
                  Send Petition to the Altar
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
