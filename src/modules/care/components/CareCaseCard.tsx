"use client";

import * as React from "react";
import {
  CareCaseItem,
  CareUrgency,
  CareCaseStatus,
  CARE_TYPES,
} from "../types/care.types";
import { Card, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  AlertTriangle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  UserCheck,
  Clock,
  CheckCircle2,
  Calendar,
  MessageSquare,
  FileText,
  Activity,
  HeartCrack,
  ChevronRight,
} from "lucide-react";

interface CareCaseCardProps {
  careCase: CareCaseItem;
  onOpenCase: (careCase: CareCaseItem) => void;
}

export function CareCaseCard({ careCase, onOpenCase }: CareCaseCardProps) {
  const typeMeta = CARE_TYPES[careCase.careType];
  const latestLog = careCase.logs[0];

  const getUrgencyBadge = (urgency: CareUrgency) => {
    switch (urgency) {
      case "CRITICAL":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse">
            <AlertTriangle className="h-3 w-3" />
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <AlertCircle className="h-3 w-3" />
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/40">
            MEDIUM
          </span>
        );
      case "LOW":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            ROUTINE
          </span>
        );
    }
  };

  const getStatusBadge = (status: CareCaseStatus) => {
    switch (status) {
      case "TRIAGE":
        return (
          <Badge variant="outline" className="text-[10px] border-amber-500/40 text-amber-400 gap-1">
            <Clock className="h-2.5 w-2.5" />
            Triage (Unassigned)
          </Badge>
        );
      case "ASSIGNED":
        return (
          <Badge variant="outline" className="text-[10px] border-blue-500/40 text-blue-400 gap-1">
            <UserCheck className="h-2.5 w-2.5" />
            Assigned
          </Badge>
        );
      case "IN_PROGRESS":
        return (
          <Badge variant="gold" className="text-[10px] gap-1 shadow-gold-sm">
            <Activity className="h-2.5 w-2.5" />
            Active Follow-Up
          </Badge>
        );
      case "FOLLOWED_UP":
        return (
          <Badge variant="outline" className="text-[10px] border-purple-500/40 text-purple-400 gap-1">
            <CheckCircle2 className="h-2.5 w-2.5" />
            Followed Up
          </Badge>
        );
      case "RESOLVED":
        return (
          <Badge variant="outline" className="text-[10px] border-emerald-500/40 text-emerald-400 gap-1">
            <CheckCircle2 className="h-2.5 w-2.5" />
            Resolved
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-[10px] border-slate-500/40 text-slate-400">
            {status}
          </Badge>
        );
    }
  };

  return (
    <Card className="border-white/10 bg-[#0E1017]/90 hover:border-gold/40 transition-all duration-300 flex flex-col justify-between group">
      <CardContent className="p-6 space-y-4">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {getUrgencyBadge(careCase.urgency)}
            <span
              className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                typeMeta?.badgeColor || "border-white/10 text-slate-300"
              }`}
            >
              {typeMeta?.label || careCase.careType}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {getStatusBadge(careCase.status)}
            <span className="text-[10px] text-slate-500 font-mono">
              #{careCase.id}
            </span>
          </div>
        </div>

        {/* Member Name & Contact Bar */}
        <div className="border-b border-white/5 pb-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold transition-colors">
              {careCase.memberName}
            </h3>

            <div className="flex items-center gap-2">
              {careCase.phone && (
                <a
                  href={`tel:${careCase.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  title={`Call ${careCase.phone}`}
                  className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-gold hover:bg-gold/10 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
              )}
              {careCase.email && (
                <a
                  href={`mailto:${careCase.email}`}
                  onClick={(e) => e.stopPropagation()}
                  title={`Email ${careCase.email}`}
                  className="p-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-gold hover:bg-gold/10 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {careCase.location && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 font-light">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="truncate">{careCase.location}</span>
            </div>
          )}
        </div>

        {/* Subject & Summary */}
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold text-white/95 leading-snug">
            {careCase.subject}
          </h4>
          <p className="text-xs text-slate-400 font-light line-clamp-2 leading-relaxed">
            {careCase.details}
          </p>
        </div>

        {/* Latest Interaction Excerpt */}
        {latestLog ? (
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 text-xs">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-medium text-gold flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                Latest: {latestLog.interactionType.replace(/_/g, " ")}
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                {new Date(latestLog.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-slate-300 italic line-clamp-1 font-light">
              &ldquo;{latestLog.summary}&rdquo;
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-300/80 flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>Intake pending initial contact or hospital dispatch.</span>
          </div>
        )}
      </CardContent>

      {/* Footer: Assigned Minister & Open Action */}
      <div className="p-6 pt-0 border-t border-white/5 mt-auto">
        <div className="flex items-center justify-between pt-4 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-7 w-7 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold text-xs font-bold shrink-0">
              {careCase.assignedMinisterName ? careCase.assignedMinisterName[0] : "?"}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-light leading-none">
                Minister in Charge
              </p>
              <p className="text-xs font-semibold text-white truncate mt-0.5">
                {careCase.assignedMinisterName || (
                  <span className="text-amber-400">Unassigned (Triage)</span>
                )}
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onOpenCase(careCase)}
            className="text-xs gap-1 hover:border-gold hover:text-gold shrink-0"
          >
            <span>Case File ({careCase.logs.length})</span>
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
