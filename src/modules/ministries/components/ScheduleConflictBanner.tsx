"use client";

import * as React from "react";
import { SchedulingConflict } from "../types/ministry.types";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  AlertTriangle,
  Clock,
  CheckCircle2,
  Users,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";

interface ScheduleConflictBannerProps {
  conflicts: SchedulingConflict[];
  onSelectConflict?: (conflict: SchedulingConflict) => void;
}

export function ScheduleConflictBanner({
  conflicts,
  onSelectConflict,
}: ScheduleConflictBannerProps) {
  if (conflicts.length === 0) {
    return (
      <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="font-medium">
            Active Roster Integrity: Zero double-booking clashes or fatigue warnings detected.
          </span>
        </div>
        <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-[10px]">
          100% Conflict Free
        </Badge>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
          <ShieldAlert className="h-4 w-4" />
          Automated Conflict Detection Engine ({conflicts.length} Alerts)
        </span>
        <span className="text-slate-400 text-[11px]">
          Review clashes and reallocate shifts below
        </span>
      </div>

      <div className="space-y-2">
        {conflicts.map((conflict) => {
          const isCritical = conflict.severity === "CRITICAL_OVERLAP";
          const isFatigue = conflict.severity === "FATIGUE_WARNING";

          return (
            <div
              key={conflict.id}
              className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs transition-all ${
                isCritical
                  ? "bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-sm"
                  : isFatigue
                  ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                  : "bg-blue-500/10 border-blue-500/40 text-blue-300"
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                {isCritical ? (
                  <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
                ) : (
                  <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-semibold text-white">
                    {conflict.title}
                  </h4>
                  <p className="text-[11px] text-slate-300/90 leading-relaxed font-light mt-0.5">
                    {conflict.description}
                  </p>
                </div>
              </div>

              {onSelectConflict && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectConflict(conflict)}
                  className={`text-[11px] shrink-0 gap-1 ${
                    isCritical
                      ? "border-rose-500/40 text-rose-300 hover:bg-rose-500/20"
                      : "border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
                  }`}
                >
                  <span>Resolve</span>
                  <ChevronRight className="h-3 w-3" />
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
