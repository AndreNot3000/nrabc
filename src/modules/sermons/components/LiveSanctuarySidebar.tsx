"use client";

import * as React from "react";
import {
  submitLivePrayerAction,
  submitSpiritualDecisionAction,
} from "../actions/live-interactions.actions";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import Link from "next/link";
import {
  MessageSquare,
  Sparkles,
  Heart,
  BookOpen,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";

interface LiveSanctuarySidebarProps {
  sermonTitle?: string;
  scripture?: string;
}

export function LiveSanctuarySidebar({
  sermonTitle = "Walking in Divine Dominion & Unfailing Covenant",
  scripture = "Romans 8:31-39",
}: LiveSanctuarySidebarProps) {
  const [activeTab, setActiveTab] = React.useState<"prayer" | "decision" | "bulletin" | "giving">("prayer");

  // Prayer Form State
  const [prayerName, setPrayerName] = React.useState("");
  const [prayerContact, setPrayerContact] = React.useState("");
  const [prayerRequest, setPrayerRequest] = React.useState("");
  const [wantsPrivateCall, setWantsPrivateCall] = React.useState(false);
  const [isPrayerSubmitting, setIsPrayerSubmitting] = React.useState(false);
  const [prayerFeedback, setPrayerFeedback] = React.useState<string | null>(null);

  // Decision Form State
  const [decisionName, setDecisionName] = React.useState("");
  const [decisionEmail, setDecisionEmail] = React.useState("");
  const [decisionPhone, setDecisionPhone] = React.useState("");
  const [decisionType, setDecisionType] = React.useState<any>("FIRST_TIME_SALVATION");
  const [decisionNotes, setDecisionNotes] = React.useState("");
  const [isDecisionSubmitting, setIsDecisionSubmitting] = React.useState(false);
  const [decisionFeedback, setDecisionFeedback] = React.useState<string | null>(null);

  // Notes state
  const [myNotes, setMyNotes] = React.useState("");
  const [copiedNotes, setCopiedNotes] = React.useState(false);

  // Prayer Submit Handler
  const handlePrayerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPrayerSubmitting(true);
    setPrayerFeedback(null);

    const res = await submitLivePrayerAction({
      name: prayerName,
      email: prayerContact.includes("@") ? prayerContact : "",
      phone: !prayerContact.includes("@") ? prayerContact : null,
      request: prayerRequest,
      wantsPrivateCall,
    });

    setIsPrayerSubmitting(false);

    if (res.success) {
      setPrayerFeedback(res.message);
      setPrayerRequest("");
    }
  };

  // Decision Submit Handler
  const handleDecisionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsDecisionSubmitting(true);
    setDecisionFeedback(null);

    const res = await submitSpiritualDecisionAction({
      name: decisionName,
      email: decisionEmail,
      phone: decisionPhone || null,
      decisionType,
      notes: decisionNotes,
    });

    setIsDecisionSubmitting(false);

    if (res.success) {
      setDecisionFeedback(res.message);
      setDecisionNotes("");
    }
  };

  const handleCopyNotes = () => {
    if (!myNotes) return;
    navigator.clipboard.writeText(`SERMON NOTES: ${sermonTitle}\n\n${myNotes}`);
    setCopiedNotes(true);
    setTimeout(() => setCopiedNotes(false), 3000);
  };

  return (
    <Card variant="glass-gold" className="p-0 overflow-hidden border border-gold/30 shadow-gold-sm flex flex-col h-full min-h-[520px]">
      {/* Sidebar Navigation Tabs */}
      <div className="grid grid-cols-4 border-b border-white/10 bg-[#0E1017] text-[11px] font-semibold text-center">
        <button
          type="button"
          onClick={() => setActiveTab("prayer")}
          className={`py-3 px-1 transition-colors flex flex-col items-center gap-1 border-b-2 ${
            activeTab === "prayer"
              ? "border-gold text-gold bg-gold/10"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Need Prayer</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("decision")}
          className={`py-3 px-1 transition-colors flex flex-col items-center gap-1 border-b-2 ${
            activeTab === "decision"
              ? "border-gold text-gold bg-gold/10"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>I Decided</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("bulletin")}
          className={`py-3 px-1 transition-colors flex flex-col items-center gap-1 border-b-2 ${
            activeTab === "bulletin"
              ? "border-gold text-gold bg-gold/10"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Notes</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("giving")}
          className={`py-3 px-1 transition-colors flex flex-col items-center gap-1 border-b-2 ${
            activeTab === "giving"
              ? "border-gold text-gold bg-gold/10"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Heart className="h-3.5 w-3.5" />
          <span>Give Tithe</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-5 flex-1 overflow-y-auto">
        {/* ------------------------------------------------------------- */}
        {/* TAB 1: LIVE URGENT PRAYER                                     */}
        {/* ------------------------------------------------------------- */}
        {activeTab === "prayer" && (
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
                Live Intercessory Watch
              </span>
              <h4 className="font-serif text-base font-bold text-white">
                Request Urgent Prayer Right Now
              </h4>
              <p className="text-xs text-slate-400">
                Our pastors and intercessory prayer ministers are standing by in real time during this broadcast.
              </p>
            </div>

            {prayerFeedback ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 space-y-2 animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Prayer Request Received</span>
                </div>
                <p className="leading-relaxed">{prayerFeedback}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPrayerFeedback(null)}
                  className="mt-2 text-xs"
                >
                  Submit Another Need
                </Button>
              </div>
            ) : (
              <form onSubmit={handlePrayerSubmit} className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={prayerName}
                    onChange={(e) => setPrayerName(e.target.value)}
                    placeholder="e.g. Sister Deborah"
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Phone / Email (For pastoral follow-up)
                  </label>
                  <input
                    type="text"
                    value={prayerContact}
                    onChange={(e) => setPrayerContact(e.target.value)}
                    placeholder="deborah@example.com or +234..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Your Prayer Need *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={prayerRequest}
                    onChange={(e) => setPrayerRequest(e.target.value)}
                    placeholder="Share what you are believing God for during this service..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="privateCall"
                    checked={wantsPrivateCall}
                    onChange={(e) => setWantsPrivateCall(e.target.checked)}
                    className="rounded border-white/20 bg-black/60 text-gold focus:ring-gold"
                  />
                  <label htmlFor="privateCall" className="text-[11px] text-slate-300 cursor-pointer">
                    I would appreciate a confidential pastoral call this week
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  isLoading={isPrayerSubmitting}
                  className="w-full gap-2 mt-2"
                >
                  <Send className="h-3.5 w-3.5 fill-black" />
                  Send to Prayer Team Right Now
                </Button>
              </form>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 2: SPIRITUAL SALVATION / DECISION CARD                   */}
        {/* ------------------------------------------------------------- */}
        {activeTab === "decision" && (
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
                New Beginnings in Christ
              </span>
              <h4 className="font-serif text-base font-bold text-white">
                "I Made a Decision for Jesus Today"
              </h4>
              <p className="text-xs text-slate-400">
                If the Holy Spirit is touching your heart during this service, take this courageous step.
              </p>
            </div>

            {decisionFeedback ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 space-y-2 animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-white">
                  <Sparkles className="h-4 w-4 text-gold" />
                  <span>Congratulations on Your Decision!</span>
                </div>
                <p className="leading-relaxed">{decisionFeedback}</p>
                <p className="text-[11px] text-slate-400">
                  Welcome to the family of God! You are a new creation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDecisionSubmit} className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    What decision are you making today? *
                  </label>
                  <select
                    value={decisionType}
                    onChange={(e) => setDecisionType(e.target.value as any)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                  >
                    <option value="FIRST_TIME_SALVATION">
                      I am giving my life to Christ for the first time
                    </option>
                    <option value="REDEDICATION">
                      I am rededicating my walk with Christ today
                    </option>
                    <option value="WATER_BAPTISM">
                      I want to be baptized in water
                    </option>
                    <option value="HOLY_SPIRIT_BAPTISM">
                      I am believing God for the baptism of the Holy Spirit
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={decisionName}
                    onChange={(e) => setDecisionName(e.target.value)}
                    placeholder="e.g. Victor Okafor"
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Email (To send your New Believer Guide) *
                  </label>
                  <input
                    type="email"
                    required
                    value={decisionEmail}
                    onChange={(e) => setDecisionEmail(e.target.value)}
                    placeholder="victor@example.com"
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-300 block mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={decisionPhone}
                    onChange={(e) => setDecisionPhone(e.target.value)}
                    placeholder="+234 (0) 800 000 0000"
                    className="w-full rounded-xl bg-black/60 border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="sm"
                  isLoading={isDecisionSubmitting}
                  className="w-full gap-2 mt-2"
                >
                  <Sparkles className="h-3.5 w-3.5 fill-black" />
                  Confirm My Decision for Christ
                </Button>
              </form>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 3: DIGITAL BULLETIN & SERVICE NOTES                       */}
        {/* ------------------------------------------------------------- */}
        {activeTab === "bulletin" && (
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
                Order of Worship
              </span>
              <h4 className="font-serif text-base font-bold text-white">
                Sunday Sanctuary Bulletin
              </h4>
              <p className="text-xs text-slate-400">
                Primary Scripture: <strong className="text-gold font-mono">{scripture}</strong>
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-300 border-t border-white/5 pt-2">
              <div className="flex items-center justify-between py-1 border-b border-white/5">
                <span className="text-gold font-mono font-bold">01</span>
                <span>Opening Prayer & Thanksgiving</span>
                <span className="text-slate-400">9:00 AM</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-white/5">
                <span className="text-gold font-mono font-bold">02</span>
                <span>Anointed Praise & Worship</span>
                <span className="text-slate-400">9:15 AM</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-white/5">
                <span className="text-gold font-mono font-bold">03</span>
                <span>Scripture Reading ({scripture})</span>
                <span className="text-slate-400">9:45 AM</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-white/5">
                <span className="text-gold font-mono font-bold">04</span>
                <span className="text-white font-semibold">The Word of God & Ministry</span>
                <span className="text-slate-400">10:00 AM</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gold font-mono font-bold">05</span>
                <span>Tithe, Offering & Benediction</span>
                <span className="text-slate-400">10:35 AM</span>
              </div>
            </div>

            {/* Interactive Personal Notes Box */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  My Live Sermon Notes
                </span>
                <button
                  type="button"
                  onClick={handleCopyNotes}
                  className="text-[10px] text-gold hover:underline flex items-center gap-1"
                >
                  {copiedNotes ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Notes</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={4}
                value={myNotes}
                onChange={(e) => setMyNotes(e.target.value)}
                placeholder="Type your personal insights, scriptures, and holy thoughts here..."
                className="w-full rounded-xl bg-black/60 border border-white/10 p-3 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* TAB 4: QUICK GIVING IN STREAM                                 */}
        {/* ------------------------------------------------------------- */}
        {activeTab === "giving" && (
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
                Worship with your Tithe
              </span>
              <h4 className="font-serif text-base font-bold text-white">
                Giving During Live Service
              </h4>
              <p className="text-xs text-slate-400">
                Honor God with your firstfruits and offerings without leaving the presence of God.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {[2000, 5000, 10000, 25000].map((amt) => (
                <Link
                  key={amt}
                  href={`/give?amount=${amt}`}
                  className="p-3 rounded-xl bg-black/60 border border-white/10 hover:border-gold hover:bg-gold/10 text-center transition-all group"
                >
                  <span className="text-[10px] uppercase text-slate-400 block">Give</span>
                  <span className="text-sm font-bold text-white group-hover:text-gold font-mono">
                    ₦{amt.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>

            <Link href="/give" className="block pt-2">
              <Button variant="gold" size="sm" className="w-full gap-2">
                <Heart className="h-4 w-4 fill-black" />
                Custom Amount or Foreign Currency (Paystack)
              </Button>
            </Link>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-2">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>256-bit encrypted card & bank transfer processed by Paystack</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
