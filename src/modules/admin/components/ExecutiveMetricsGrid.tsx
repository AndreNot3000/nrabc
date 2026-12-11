"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/shared/components/Card";
import {
  Users,
  Heart,
  ShieldAlert,
  UserCheck,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from "lucide-react";
import { ExecutiveDashboardData } from "../types/admin.types";

interface ExecutiveMetricsGridProps {
  metrics: ExecutiveDashboardData["summaryMetrics"];
}

export function ExecutiveMetricsGrid({ metrics }: ExecutiveMetricsGridProps) {
  const { sundayAttendance, monthlyGiving, pastoralCare, volunteerReadiness } = metrics;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* 1. Sunday Attendance Tile */}
      <Card variant="glass" className="relative overflow-hidden group hover:border-gold/40 transition-all">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none group-hover:bg-gold/10 transition-all" />
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
              {sundayAttendance.title}
            </span>
            <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 pt-2">
            <span className="text-3xl font-serif font-bold text-white tracking-tight">
              {sundayAttendance.value}
            </span>
            <span className="text-xs text-slate-400 font-medium">worshippers</span>
          </div>
        </CardHeader>
        <CardContent className="pt-0 space-y-2">
          <div className="flex items-center gap-1.5 text-xs">
            {sundayAttendance.changePositive ? (
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            )}
            <span
              className={
                sundayAttendance.changePositive
                  ? "text-emerald-400 font-semibold"
                  : "text-rose-400 font-semibold"
              }
            >
              {sundayAttendance.changeLabel}
            </span>
          </div>
          <p className="text-[11px] text-slate-400/90 leading-tight border-t border-white/5 pt-2">
            {sundayAttendance.subtext}
          </p>
        </CardContent>
      </Card>

      {/* 2. Monthly Reconciled Giving Tile */}
      <Link href="/give/statement" className="block group">
        <Card variant="glass" className="relative overflow-hidden group-hover:border-amber-400/50 transition-all h-full">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-xl pointer-events-none group-hover:bg-amber-400/10 transition-all" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                {monthlyGiving.title}
              </span>
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Heart className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-3xl font-serif font-bold text-amber-300 tracking-tight">
                {monthlyGiving.value}
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center gap-1.5 text-xs">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-emerald-400 font-semibold">
                {monthlyGiving.changeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/5 pt-2">
              <p className="text-[11px] text-slate-400/90 leading-tight">
                {monthlyGiving.subtext}
              </p>
              <ArrowRight className="w-3 h-3 text-amber-400/70 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* 3. Pastoral Care Cases Tile */}
      <Link href="/portal/care" className="block group">
        <Card variant="glass" className="relative overflow-hidden group-hover:border-rose-400/50 transition-all h-full">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-rose-500/10 transition-all" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                {pastoralCare.title}
              </span>
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <ShieldAlert className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-3xl font-serif font-bold text-white tracking-tight">
                {pastoralCare.value}
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-rose-400 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />
                {pastoralCare.changeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/5 pt-2">
              <p className="text-[11px] text-amber-400/90 leading-tight">
                {pastoralCare.subtext}
              </p>
              <ArrowRight className="w-3 h-3 text-rose-400/70 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* 4. Volunteer Sunday Readiness Tile */}
      <Link href="/portal/roster" className="block group">
        <Card variant="glass" className="relative overflow-hidden group-hover:border-cyan-400/50 transition-all h-full">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-cyan-500/10 transition-all" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                {volunteerReadiness.title}
              </span>
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <UserCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-3xl font-serif font-bold text-white tracking-tight">
                {volunteerReadiness.value}
              </span>
              <span className="text-xs text-slate-400">readiness</span>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-cyan-400 font-semibold">
                {volunteerReadiness.changeLabel}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/5 pt-2">
              <p className="text-[11px] text-slate-400/90 leading-tight">
                {volunteerReadiness.subtext}
              </p>
              <ArrowRight className="w-3 h-3 text-cyan-400/70 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
