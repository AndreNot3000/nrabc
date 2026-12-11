"use client";

import * as React from "react";
import Link from "next/link";
import { MemberEventPass } from "../types/portal.types";
import { DigitalQrPassModal } from "./DigitalQrPassModal";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  QrCode,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface EventPassesSectionProps {
  eventPasses: MemberEventPass[];
}

export function EventPassesSection({ eventPasses }: EventPassesSectionProps) {
  const [selectedPass, setSelectedPass] = React.useState<MemberEventPass | null>(null);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl font-bold text-white">
              My Registered Event Passes ({eventPasses.length})
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Show your digital QR pass at the entrance on your phone or print ahead of time.
          </p>
        </div>

        <Link href="/events">
          <Button variant="outline" size="sm" className="text-xs gap-1.5">
            <span>Explore Upcoming Events</span>
            <ArrowRight className="h-3.5 w-3.5 text-gold" />
          </Button>
        </Link>
      </div>

      {/* Passes Grid */}
      {eventPasses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eventPasses.map((pass) => (
            <Card
              key={pass.id}
              variant="glass"
              className="overflow-hidden border border-gold/20 hover:border-gold/40 transition-all flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] tracking-wider text-gold uppercase block">
                      {pass.ticketRef}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-white leading-tight">
                      {pass.eventTitle}
                    </h4>
                  </div>
                  <Badge variant="gold" className="text-[10px] uppercase shrink-0">
                    {pass.ticketTier.replace(/_/g, " ")}
                  </Badge>
                </div>

                {pass.theme && (
                  <p className="text-xs text-slate-300 italic border-l-2 border-gold/40 pl-3">
                    &ldquo;{pass.theme}&rdquo;
                  </p>
                )}

                <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>{pass.eventDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-gold" />
                    <span>{pass.eventTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    <span className="truncate">{pass.venue}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Handoff */}
              <div className="px-6 py-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">
                  {pass.attendeeName}
                </span>

                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => setSelectedPass(pass)}
                  className="text-xs gap-1.5 text-black shadow-gold-sm"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  View Digital QR Pass
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card variant="glass" className="p-10 text-center space-y-3">
          <Ticket className="h-10 w-10 text-slate-600 mx-auto" />
          <h4 className="font-serif text-base text-white">No Active Event Passes</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You do not have any registered conference or retreat passes yet. Check our upcoming gatherings.
          </p>
          <Link href="/events">
            <Button variant="outline" size="sm" className="text-xs">
              View Church Calendar
            </Button>
          </Link>
        </Card>
      )}

      {/* Pass Modal */}
      {selectedPass && (
        <DigitalQrPassModal
          pass={selectedPass}
          onClose={() => setSelectedPass(null)}
        />
      )}
    </div>
  );
}
