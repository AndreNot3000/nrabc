"use client";

import * as React from "react";
import { Users, AlertTriangle, Sparkles } from "lucide-react";

interface EventCapacityBarProps {
  capacity: number;
  registeredCount: number;
  seatsRemaining: number;
  percentFilled: number;
  compact?: boolean;
}

export function EventCapacityBar({
  capacity,
  registeredCount,
  seatsRemaining,
  percentFilled,
  compact = false,
}: EventCapacityBarProps) {
  const isUrgent = percentFilled >= 75;
  const isSoldOut = seatsRemaining <= 0;

  // Determine progress bar color gradient
  const barColor = isSoldOut
    ? "bg-rose-500"
    : isUrgent
    ? "bg-gradient-to-r from-amber-500 to-rose-500"
    : "bg-gradient-to-r from-emerald-500 to-gold";

  return (
    <div className="space-y-1.5 w-full">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-gold shrink-0" />
          <span className="text-slate-300 font-medium">
            {isSoldOut ? (
              <span className="text-rose-400 font-bold uppercase tracking-wider">
                Sold Out (Capacity Reached)
              </span>
            ) : (
              <>
                <span className="text-white font-mono font-bold">
                  {registeredCount.toLocaleString()}
                </span>
                <span className="text-slate-400"> / {capacity.toLocaleString()} Reserved</span>
              </>
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!isSoldOut && isUrgent && (
            <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 flex items-center gap-1 animate-pulse">
              <AlertTriangle className="h-2.5 w-2.5" />
              Only {seatsRemaining} Left!
            </span>
          )}

          <span className="text-xs font-mono font-bold text-gold">
            {percentFilled}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className={`w-full ${compact ? "h-1.5" : "h-2.5"} rounded-full bg-white/10 overflow-hidden`}>
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(0, percentFilled))}%` }}
        />
      </div>

      {!compact && !isSoldOut && (
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Venue Seating Capacity: {capacity.toLocaleString()}</span>
          <span>{seatsRemaining.toLocaleString()} seats available</span>
        </div>
      )}
    </div>
  );
}
