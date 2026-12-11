"use client";

import * as React from "react";
import { CareDashboardMetrics } from "../types/care.types";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  HeartHandshake,
  AlertTriangle,
  Clock,
  PhoneCall,
  CheckCircle2,
  Plus,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

interface CareDashboardHeaderProps {
  metrics: CareDashboardMetrics;
  onNewCaseClick: () => void;
}

export function CareDashboardHeader({
  metrics,
  onNewCaseClick,
}: CareDashboardHeaderProps) {
  return (
    <div className="space-y-6">
      {/* 1. WELCOME & ACTION BANNER */}
      <div className="rounded-3xl border border-gold/30 bg-gradient-to-r from-[#12141F] via-[#161928] to-[#0D0F17] p-6 sm:p-8 shadow-gold-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="gold">Ecclesiastical Command Center</Badge>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs gap-1">
              <ShieldCheck className="h-3 w-3" />
              Ministerial Privilege Active
            </Badge>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Pastoral Care & Visitation Workflow
          </h1>

          <p className="text-sm text-slate-300 max-w-2xl font-light leading-relaxed">
            Manage hospital bedside visits, bereavement grief support, marital counseling sessions, and urgent member care with confidential case chronologies.
          </p>
        </div>

        <Button
          variant="gold"
          size="lg"
          onClick={onNewCaseClick}
          className="text-black font-semibold gap-2 shadow-gold shrink-0"
        >
          <Plus className="h-4 w-4" />
          Initiate Care Case
        </Button>
      </div>

      {/* 2. OPERATIONAL METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Active Cases */}
        <div className="rounded-2xl p-4 bg-white/[0.02] border border-white/10 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
              Active Cases
            </span>
            <HeartHandshake className="h-4 w-4 text-gold" />
          </div>
          <div className="text-2xl font-serif font-bold text-white">
            {metrics.totalActiveCases}
          </div>
          <p className="text-[10px] text-slate-500">Under pastoral watch</p>
        </div>

        {/* Critical Cases */}
        <div className="rounded-2xl p-4 bg-rose-500/5 border border-rose-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-rose-400">
              Critical Urgency
            </span>
            <AlertTriangle className="h-4 w-4 text-rose-400 animate-pulse" />
          </div>
          <div className="text-2xl font-serif font-bold text-rose-400">
            {metrics.criticalCases}
          </div>
          <p className="text-[10px] text-rose-300/70">Hospital & Bereavement</p>
        </div>

        {/* Unassigned Triage */}
        <div className="rounded-2xl p-4 bg-amber-500/5 border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-amber-400">
              Intake Triage
            </span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <div className="text-2xl font-serif font-bold text-amber-400">
            {metrics.unassignedTriage}
          </div>
          <p className="text-[10px] text-amber-300/70">Awaiting minister assignment</p>
        </div>

        {/* Interactions This Week */}
        <div className="rounded-2xl p-4 bg-blue-500/5 border border-blue-500/30 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-blue-400">
              Visits / Calls
            </span>
            <PhoneCall className="h-4 w-4 text-blue-400" />
          </div>
          <div className="text-2xl font-serif font-bold text-blue-400">
            {metrics.interactionsThisWeek}
          </div>
          <p className="text-[10px] text-blue-300/70">Logged past 7 days</p>
        </div>

        {/* Resolved This Month */}
        <div className="rounded-2xl p-4 bg-emerald-500/5 border border-emerald-500/30 space-y-1 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-emerald-400">
              Resolved Cases
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-serif font-bold text-emerald-400">
            {metrics.resolvedThisMonth}
          </div>
          <p className="text-[10px] text-emerald-300/70">Settled with praise</p>
        </div>
      </div>
    </div>
  );
}
