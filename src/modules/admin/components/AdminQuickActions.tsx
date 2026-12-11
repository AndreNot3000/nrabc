"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/shared/components/Button";
import {
  PlusCircle,
  HeartHandshake,
  CalendarCheck,
  FileSpreadsheet,
  Settings,
  Sparkles,
} from "lucide-react";

export function AdminQuickActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#12141C]/80 border border-white/5 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-gold animate-pulse" />
        <span className="text-xs uppercase tracking-wider font-semibold text-slate-300">
          Executive Quick Actions
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link href="/portal/care">
          <Button
            variant="outline"
            size="sm"
            className="text-xs gap-1.5 border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
            <span>Triage Pastoral Care</span>
          </Button>
        </Link>

        <Link href="/portal/roster">
          <Button
            variant="outline"
            size="sm"
            className="text-xs gap-1.5 border-amber-500/30 text-amber-300 hover:bg-amber-500/10"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Duty Rosters</span>
          </Button>
        </Link>

        <Link href="/give/statement">
          <Button
            variant="outline"
            size="sm"
            className="text-xs gap-1.5 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Giving Audit</span>
          </Button>
        </Link>

        <Link href="/admin/settings">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs gap-1.5 text-slate-400 hover:text-white"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Settings</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
