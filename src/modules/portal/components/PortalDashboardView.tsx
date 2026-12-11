"use client";

import * as React from "react";
import Link from "next/link";
import { MemberPortalDashboardData } from "../types/portal.types";
import { EventPassesSection } from "./EventPassesSection";
import { VolunteerRosterSection } from "./VolunteerRosterSection";
import { GivingLedgerSection } from "./GivingLedgerSection";
import { PrayerRequestsSection } from "./PrayerRequestsSection";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Heart,
  Calendar,
  Ticket,
  Users,
  MessageSquare,
  FileText,
  UserCheck,
  ShieldCheck,
  Layers,
  HeartHandshake,
} from "lucide-react";

interface PortalDashboardViewProps {
  data: MemberPortalDashboardData;
}

type TabType = "ALL" | "PASSES" | "VOLUNTEER" | "GIVING" | "PRAYER";

export function PortalDashboardView({ data }: PortalDashboardViewProps) {
  const [activeTab, setActiveTab] = React.useState<TabType>("ALL");

  const formattedTotal = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: data.givingSummary.currency,
  }).format(data.givingSummary.totalYTD);

  const displayName = `${data.user.firstName} ${data.user.lastName}`;

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* ------------------------------------------------------------- */}
      {/* 1. WELCOME BANNER                                             */}
      {/* ------------------------------------------------------------- */}
      <div className="rounded-3xl border border-gold/30 bg-gradient-to-r from-[#12141F] via-[#161928] to-[#0D0F17] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-gold-sm">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="gold">Role: {data.user.role}</Badge>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs">
              {data.user.membershipStatus}
            </Badge>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              ({data.user.email})
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Welcome, {displayName}
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-light">
            Your personal spiritual home and ecclesiastical dashboard. Track your registered conference passes, ministry service rosters, financial contributions, and pastoral intercession.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link href="/portal/profile">
            <Button variant="outline" size="sm" className="text-xs gap-1.5">
              <Users className="h-3.5 w-3.5 text-gold" />
              Manage Household
            </Button>
          </Link>
          <Link href="/portal/care">
            <Button variant="outline" size="sm" className="text-xs gap-1.5 border-rose-500/30 text-rose-300 hover:border-rose-400 hover:text-rose-200">
              <HeartHandshake className="h-3.5 w-3.5 text-rose-400" />
              Pastoral Care
            </Button>
          </Link>
          <Link href="/give">
            <Button variant="gold" size="sm" className="text-xs gap-1.5 text-black shadow-gold-sm">
              <Heart className="h-3.5 w-3.5 fill-black" />
              Quick Tithe
            </Button>
          </Link>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. STATS OVERVIEW CARDS (CLICKABLE FILTERS)                   */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Pass Stats */}
        <div
          onClick={() => setActiveTab("PASSES")}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            activeTab === "PASSES"
              ? "bg-gold/10 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/30 hover:bg-white/[0.04]"
          }`}
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Event Passes
            </span>
            <Ticket className="h-4 w-4 text-gold" />
          </div>
          <div className="text-2xl font-serif font-bold text-white">
            {data.eventPasses.length} Active
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            Digital QR verification ready
          </p>
        </div>

        {/* Volunteer Duty */}
        <div
          onClick={() => setActiveTab("VOLUNTEER")}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            activeTab === "VOLUNTEER"
              ? "bg-gold/10 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/30 hover:bg-white/[0.04]"
          }`}
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Ministry Service
            </span>
            <UserCheck className="h-4 w-4 text-gold" />
          </div>
          <div className="text-2xl font-serif font-bold text-white">
            {data.volunteerSchedules.length} Rostered
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            Ushers & Media broadcast
          </p>
        </div>

        {/* Giving Summary */}
        <div
          onClick={() => setActiveTab("GIVING")}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            activeTab === "GIVING"
              ? "bg-gold/10 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/30 hover:bg-white/[0.04]"
          }`}
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Reconciled Giving
            </span>
            <Heart className="h-4 w-4 text-gold" />
          </div>
          <div className="text-2xl font-serif font-bold text-white">
            {formattedTotal}
          </div>
          <p className="text-[11px] text-emerald-400 pt-1 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" /> Audit Verified
          </p>
        </div>

        {/* Prayer Requests */}
        <div
          onClick={() => setActiveTab("PRAYER")}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            activeTab === "PRAYER"
              ? "bg-gold/10 border-gold shadow-gold-sm"
              : "bg-white/[0.02] border-white/5 hover:border-gold/30 hover:bg-white/[0.04]"
          }`}
        >
          <div className="flex items-center justify-between pb-2">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Prayer Intercession
            </span>
            <MessageSquare className="h-4 w-4 text-gold" />
          </div>
          <div className="text-2xl font-serif font-bold text-white">
            {data.prayerRequests.length} Active
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            With pastoral care notes
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. FILTER TABS BAR                                            */}
      {/* ------------------------------------------------------------- */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-4 overflow-x-auto text-xs">
        <button
          onClick={() => setActiveTab("ALL")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === "ALL"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>All Sanctuary Modules</span>
        </button>

        <button
          onClick={() => setActiveTab("PASSES")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === "PASSES"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Ticket className="h-3.5 w-3.5" />
          <span>Event Passes ({data.eventPasses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("VOLUNTEER")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === "VOLUNTEER"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" />
          <span>Volunteer Roster ({data.volunteerSchedules.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("GIVING")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === "GIVING"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <Heart className="h-3.5 w-3.5" />
          <span>Giving Ledger ({data.givingSummary.transactions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("PRAYER")}
          className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1.5 shrink-0 ${
            activeTab === "PRAYER"
              ? "bg-gold text-black font-semibold shadow-gold-sm"
              : "text-slate-400 hover:text-white hover:bg-white/5"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Prayer & Praises ({data.prayerRequests.length})</span>
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. CONTENT SECTIONS                                           */}
      {/* ------------------------------------------------------------- */}
      <div className="space-y-12">
        {(activeTab === "ALL" || activeTab === "PASSES") && (
          <section id="passes" className="scroll-mt-24">
            <EventPassesSection eventPasses={data.eventPasses} />
          </section>
        )}

        {(activeTab === "ALL" || activeTab === "VOLUNTEER") && (
          <section id="volunteer" className="scroll-mt-24">
            <VolunteerRosterSection schedules={data.volunteerSchedules} />
          </section>
        )}

        {(activeTab === "ALL" || activeTab === "GIVING") && (
          <section id="giving" className="scroll-mt-24">
            <GivingLedgerSection givingSummary={data.givingSummary} />
          </section>
        )}

        {(activeTab === "ALL" || activeTab === "PRAYER") && (
          <section id="prayer" className="scroll-mt-24">
            <PrayerRequestsSection prayerRequests={data.prayerRequests} />
          </section>
        )}
      </div>
    </div>
  );
}
