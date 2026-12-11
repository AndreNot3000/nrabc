"use client";

import * as React from "react";
import { VolunteerScheduleItem } from "../types/portal.types";
import { respondToVolunteerRosterAction } from "../actions/portal.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import {
  Users,
  Calendar,
  Clock,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Shield,
  Loader2,
  QrCode,
} from "lucide-react";

interface VolunteerRosterSectionProps {
  schedules: VolunteerScheduleItem[];
}

export function VolunteerRosterSection({ schedules: initialSchedules }: VolunteerRosterSectionProps) {
  const [schedules, setSchedules] = React.useState<VolunteerScheduleItem[]>(initialSchedules);
  const [loadingId, setLoadingId] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState<string | null>(null);

  const handleStatusChange = async (
    scheduleId: string,
    status: "CONFIRMED" | "SUBSTITUTE_REQUESTED"
  ) => {
    setLoadingId(scheduleId);
    setMessage(null);

    const res = await respondToVolunteerRosterAction({ scheduleId, status });
    setLoadingId(null);

    if (res.success && res.data) {
      setSchedules((prev) =>
        prev.map((s) => (s.id === scheduleId ? (res.data as VolunteerScheduleItem) : s))
      );
      setMessage(res.message);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const getStatusBadge = (status: VolunteerScheduleItem["status"]) => {
    switch (status) {
      case "CONFIRMED":
        return (
          <Badge variant="outline" className="text-emerald-400 border-emerald-500/30 gap-1 text-[11px]">
            <CheckCircle2 className="h-3 w-3" /> Confirmed
          </Badge>
        );
      case "PENDING_CONFIRMATION":
        return (
          <Badge variant="outline" className="text-amber-400 border-amber-500/30 gap-1 text-[11px]">
            <Clock className="h-3 w-3" /> Awaiting Confirmation
          </Badge>
        );
      case "SUBSTITUTE_REQUESTED":
        return (
          <Badge variant="outline" className="text-rose-400 border-rose-500/30 gap-1 text-[11px]">
            <AlertCircle className="h-3 w-3" /> Substitute Requested
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl font-bold text-white">
              Volunteer Ministry Schedule ({schedules.length})
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Serving faithfully in the house of God. Confirm your upcoming service roster assignments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/portal/roster">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs border-gold/30 text-gold hover:bg-gold/10">
              <Calendar className="h-3.5 w-3.5" />
              <span>Full Department Rosters</span>
            </Button>
          </Link>
          <Link href="/portal/scanner">
            <Button variant="gold" size="sm" className="gap-1.5 text-xs text-black">
              <QrCode className="h-3.5 w-3.5" />
              <span>Launch Door Scanner</span>
            </Button>
          </Link>
          <LinkButton href="/ministries" />
        </div>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Roster Items */}
      {schedules.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schedules.map((item) => {
            const isLoading = loadingId === item.id;

            return (
              <Card
                key={item.id}
                variant="glass"
                className="overflow-hidden border border-white/5 hover:border-gold/20 transition-all flex flex-col justify-between"
              >
                <CardHeader className="border-b border-white/5 pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <Badge variant="gold" className="text-[10px] uppercase">
                        {item.ministryName}
                      </Badge>
                      <CardTitle className="text-base text-white font-serif">
                        {item.serviceTitle}
                      </CardTitle>
                    </div>
                    {getStatusBadge(item.status)}
                  </div>
                </CardHeader>

                <CardContent className="pt-4 space-y-3 text-xs text-slate-300">
                  <div className="grid grid-cols-2 gap-2 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                        Assigned Role
                      </span>
                      <span className="font-semibold text-white truncate block">
                        {item.role}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                        Team Lead
                      </span>
                      <span className="font-semibold text-gold truncate block">
                        {item.teamLeader}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-gold" /> Service Date
                      </span>
                      <span className="text-white font-medium">{item.date}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-gold" /> Call Time
                      </span>
                      <span className="text-amber-400 font-mono font-semibold">
                        {item.callTime} (Prompt)
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Duration</span>
                      <span className="text-slate-300">{item.serviceDuration}</span>
                    </div>
                  </div>
                </CardContent>

                {/* Footer Action Buttons */}
                <div className="p-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-end gap-2">
                  {item.status !== "CONFIRMED" && (
                    <Button
                      type="button"
                      variant="gold"
                      size="sm"
                      disabled={isLoading}
                      onClick={() => handleStatusChange(item.id, "CONFIRMED")}
                      className="text-xs text-black"
                    >
                      {isLoading ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        "Confirm Duty"
                      )}
                    </Button>
                  )}

                  {item.status !== "SUBSTITUTE_REQUESTED" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isLoading}
                      onClick={() => handleStatusChange(item.id, "SUBSTITUTE_REQUESTED")}
                      className="text-xs text-slate-400 hover:text-rose-400 hover:border-rose-500/40"
                    >
                      Need Substitute
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card variant="glass" className="p-10 text-center space-y-3">
          <Users className="h-10 w-10 text-slate-600 mx-auto" />
          <h4 className="font-serif text-base text-white">No Ministry Rosters Assigned</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You are not currently rostered for an upcoming ministry duty. If you serve in a ministry, contact your department head.
          </p>
        </Card>
      )}
    </div>
  );
}

function LinkButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors"
    >
      <HelpCircle className="h-3.5 w-3.5" />
      <span>Join a Ministry Team</span>
    </a>
  );
}
