"use client";

import * as React from "react";
import { EventRegistrationRecord } from "../../types/event-registration.types";
import {
  searchAttendeesAction,
  scanTicketAction,
  undoCheckInAction,
} from "../../actions/event-scanner.actions";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Search,
  User,
  Ticket,
  ShieldCheck,
  Check,
  RotateCcw,
  Baby,
  Clock,
  Loader2,
  Users,
} from "lucide-react";

interface ManualAttendeeLookupProps {
  eventSlug: string;
  onCheckInSuccess?: (reg: EventRegistrationRecord) => void;
}

export function ManualAttendeeLookup({
  eventSlug,
  onCheckInSuccess,
}: ManualAttendeeLookupProps) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<"ALL" | "CHECKED_IN" | "UNCHECKED">("ALL");
  const [attendees, setAttendees] = React.useState<EventRegistrationRecord[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [actionPendingId, setActionPendingId] = React.useState<string | null>(null);

  const performSearch = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await searchAttendeesAction(eventSlug, query, filter);
      if (res.success) {
        setAttendees(res.attendees);
      }
    } catch (err) {
    } finally {
      setLoading(false);
    }
  }, [eventSlug, query, filter]);

  React.useEffect(() => {
    performSearch();
  }, [performSearch]);

  const handleCheckIn = async (attendee: EventRegistrationRecord) => {
    setActionPendingId(attendee.id);
    try {
      const res = await scanTicketAction(attendee.ticketReference);
      if (res.success && res.registration) {
        setAttendees((prev) =>
          prev.map((a) => (a.id === attendee.id ? res.registration! : a))
        );
        onCheckInSuccess?.(res.registration);
      }
    } finally {
      setActionPendingId(null);
    }
  };

  const handleUndo = async (attendee: EventRegistrationRecord) => {
    setActionPendingId(attendee.id);
    try {
      const res = await undoCheckInAction(attendee.ticketReference);
      if (res.success && res.registration) {
        setAttendees((prev) =>
          prev.map((a) => (a.id === attendee.id ? res.registration! : a))
        );
      }
    } finally {
      setActionPendingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input Bar */}
      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Lookup by Attendee Name, Email, or REG-XXXX..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 text-xs">
        {(["ALL", "UNCHECKED", "CHECKED_IN"] as const).map((tab) => {
          const isActive = filter === tab;
          const labels = {
            ALL: "All Delegates",
            UNCHECKED: "Not Yet Admitted",
            CHECKED_IN: "Checked In",
          };

          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-medium transition-colors ${
                isActive
                  ? "bg-gold text-slate-950 border-gold font-bold"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {labels[tab]}
            </button>
          );
        })}
        <span className="ml-auto text-[11px] font-mono text-slate-400">
          {attendees.length} matching
        </span>
      </div>

      {/* Results List */}
      <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1 scrollbar-thin">
        {loading ? (
          <div className="py-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            <span>Searching delegate roster...</span>
          </div>
        ) : attendees.length > 0 ? (
          attendees.map((att) => {
            const isVIP = att.ticketTier === "VIP_PARTNER";
            const isMinister = att.ticketTier === "MINISTER_PASS";
            const isPending = actionPendingId === att.id;

            return (
              <Card
                key={att.id}
                variant={att.checkedIn ? "glass" : isVIP ? "glass-gold" : "glass"}
                className={`p-4 border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  att.checkedIn
                    ? "border-emerald-500/20 bg-emerald-500/[0.02]"
                    : isVIP
                    ? "border-gold/40"
                    : "border-white/10"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-sm font-bold text-white">
                      {att.attendeeName}
                    </h4>
                    <Badge
                      variant={isVIP ? "gold" : isMinister ? "outline" : "neutral"}
                      className="text-[9px] uppercase tracking-wider"
                    >
                      {att.ticketTier.replace(/_/g, " ")}
                    </Badge>
                    {att.hasChildCare && (
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1 font-mono">
                        <Baby className="h-3 w-3" /> {att.childCareCount} Kids
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                    <span className="font-mono text-gold font-medium">
                      {att.ticketReference}
                    </span>
                    <span>•</span>
                    <span>{att.attendeeEmail}</span>
                    <span>•</span>
                    <span className="text-slate-300">{att.gateAssignment}</span>
                  </div>

                  {att.checkedIn && att.checkedInAt && (
                    <div className="text-[10px] text-emerald-400 flex items-center gap-1 pt-0.5">
                      <Clock className="h-3 w-3" />
                      <span>
                        Admitted at {new Date(att.checkedInAt).toLocaleTimeString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="shrink-0">
                  {att.checkedIn ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5" /> Admitted
                      </span>
                      <Button
                        onClick={() => handleUndo(att)}
                        variant="outline"
                        size="sm"
                        disabled={isPending}
                        className="text-[10px] h-8 px-2.5 text-slate-400 hover:text-white"
                        title="Undo check-in"
                      >
                        {isPending ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <RotateCcw className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleCheckIn(att)}
                      variant={isVIP ? "gold" : "outline"}
                      size="sm"
                      disabled={isPending}
                      className="text-xs h-9 px-4 gap-1.5"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Admitting...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Admit Attendee</span>
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })
        ) : (
          <div className="py-10 text-center text-slate-400 text-xs rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
            <p className="font-semibold text-white">No attendees found</p>
            <p className="text-[11px] text-slate-500">
              Try adjusting your search query or switching filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
