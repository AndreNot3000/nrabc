"use client";

import * as React from "react";
import {
  VolunteerShiftAssignment,
  ShiftStatus,
  DepartmentMeta,
} from "../types/ministry.types";
import { DEPARTMENTS_CATALOG } from "../services/ministry.service";
import { respondShiftAction } from "../actions/ministry.actions";
import { Card, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  HelpCircle,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";

interface VolunteerShiftCardProps {
  assignment: VolunteerShiftAssignment;
  onUpdated?: (updated: VolunteerShiftAssignment) => void;
  hasClash?: boolean;
}

export function VolunteerShiftCard({
  assignment,
  onUpdated,
  hasClash = false,
}: VolunteerShiftCardProps) {
  const deptMeta = DEPARTMENTS_CATALOG[assignment.departmentCode];
  const [currentShift, setCurrentShift] = React.useState<VolunteerShiftAssignment>(assignment);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showSubModal, setShowSubModal] = React.useState(false);
  const [subReason, setSubReason] = React.useState("");

  React.useEffect(() => {
    setCurrentShift(assignment);
  }, [assignment]);

  const handleStatusUpdate = async (status: ShiftStatus, reason?: string) => {
    setIsLoading(true);
    const res = await respondShiftAction({
      assignmentId: currentShift.id,
      status,
      substituteReason: reason,
    });
    setIsLoading(false);

    if (res.success && res.data) {
      setCurrentShift(res.data);
      if (onUpdated) onUpdated(res.data);
      setShowSubModal(false);
    }
  };

  const getStatusBadge = (status: ShiftStatus) => {
    switch (status) {
      case "CONFIRMED":
        return (
          <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 gap-1 text-[10px]">
            <CheckCircle2 className="h-3 w-3" />
            Confirmed
          </Badge>
        );
      case "PENDING_CONFIRMATION":
        return (
          <Badge variant="outline" className="border-blue-500/40 text-blue-400 gap-1 text-[10px]">
            <Clock className="h-3 w-3" />
            Pending Response
          </Badge>
        );
      case "SUBSTITUTE_REQUESTED":
        return (
          <Badge variant="outline" className="border-rose-500/40 text-rose-400 gap-1 text-[10px] animate-pulse">
            <AlertTriangle className="h-3 w-3" />
            Substitute Requested
          </Badge>
        );
      case "DECLINED":
        return (
          <Badge variant="outline" className="border-slate-500/40 text-slate-400 text-[10px]">
            Declined
          </Badge>
        );
    }
  };

  return (
    <Card
      className={`border transition-all duration-200 flex flex-col justify-between ${
        hasClash
          ? "border-rose-500/40 bg-rose-500/[0.03]"
          : currentShift.status === "SUBSTITUTE_REQUESTED"
          ? "border-amber-500/40 bg-amber-500/[0.03]"
          : "border-white/10 bg-[#0E1017]/90 hover:border-gold/30"
      }`}
    >
      <CardContent className="p-5 space-y-4">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              deptMeta?.badgeColor || "border-white/10 text-slate-300"
            }`}
          >
            {deptMeta?.name || currentShift.departmentCode}
          </span>

          <div className="flex items-center gap-2">
            {getStatusBadge(currentShift.status)}
          </div>
        </div>

        {/* Role & Time */}
        <div className="space-y-1">
          <h4 className="font-serif text-base font-bold text-white">
            {currentShift.roleName}
          </h4>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span className="text-gold font-semibold">Call Time: {currentShift.callTime}</span>
            <span>•</span>
            <span>{currentShift.serviceDuration}</span>
          </div>
        </div>

        {/* Volunteer Info */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="h-6 w-6 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold text-[10px] font-bold shrink-0">
                {currentShift.volunteerName[0]}
              </div>
              <span className="font-medium text-white truncate">
                {currentShift.volunteerName}
              </span>
            </div>

            {currentShift.volunteerPhone && (
              <a
                href={`tel:${currentShift.volunteerPhone}`}
                className="text-slate-400 hover:text-gold transition-colors p-1"
                title={`Call ${currentShift.volunteerPhone}`}
              >
                <Phone className="h-3 w-3" />
              </a>
            )}
          </div>

          {currentShift.status === "SUBSTITUTE_REQUESTED" && currentShift.substituteReason && (
            <p className="text-[11px] text-amber-300 italic pt-1 border-t border-white/5 font-light">
              &ldquo;{currentShift.substituteReason}&rdquo;
            </p>
          )}
        </div>
      </CardContent>

      {/* Footer Actions */}
      <div className="p-5 pt-0 border-t border-white/5 mt-auto">
        <div className="flex items-center justify-between pt-3 gap-2">
          {currentShift.status === "CONFIRMED" ? (
            <button
              onClick={() => setShowSubModal(true)}
              className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Need Substitute?</span>
            </button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              disabled={isLoading}
              onClick={() => handleStatusUpdate("CONFIRMED")}
              className="text-xs text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/10 gap-1"
            >
              <CheckCircle2 className="h-3 w-3" />
              Confirm Duty
            </Button>
          )}

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowSubModal(true)}
            className="text-xs text-slate-300 hover:text-white"
          >
            Reassign
          </Button>
        </div>

        {/* Substitute Dialog Popover */}
        {showSubModal && (
          <div className="mt-3 p-3.5 rounded-xl bg-[#161928] border border-gold/30 space-y-2.5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between text-xs font-semibold text-white">
              <span>Request Shift Substitute</span>
              <button
                onClick={() => setShowSubModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <textarea
              rows={2}
              value={subReason}
              onChange={(e) => setSubReason(e.target.value)}
              placeholder="State reason for substitute request (e.g. travel, illness)..."
              className="w-full rounded-lg bg-white/[0.04] border border-white/10 p-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />

            <div className="flex justify-end gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowSubModal(false)}
                className="text-[10px] h-7 px-2"
              >
                Cancel
              </Button>
              <Button
                variant="gold"
                size="sm"
                disabled={isLoading}
                onClick={() => handleStatusUpdate("SUBSTITUTE_REQUESTED", subReason)}
                className="text-[10px] h-7 px-2 text-black font-semibold"
              >
                {isLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : "Post Vacancy"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
