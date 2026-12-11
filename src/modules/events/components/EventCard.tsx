"use client";

import * as React from "react";
import Link from "next/link";
import { EventItem, EventCategory } from "../types/event.types";
import { EventCapacityBar } from "./EventCapacityBar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Baby,
  Sparkles,
  Users,
} from "lucide-react";

interface EventCardProps {
  event: EventItem;
}

export function EventCard({ event }: EventCardProps) {
  const getCategoryBadge = (category: EventCategory) => {
    switch (category) {
      case "CONFERENCE":
        return <Badge variant="gold">CONFERENCE</Badge>;
      case "RETREAT":
        return <Badge variant="outline" className="border-rose-500/40 text-rose-300">RETREAT</Badge>;
      case "WORSHIP_NIGHT":
        return <Badge variant="outline" className="border-purple-500/40 text-purple-300">WORSHIP NIGHT</Badge>;
      case "YOUTH":
        return <Badge variant="outline" className="border-sky-500/40 text-sky-300">YOUTH & STUDENTS</Badge>;
      case "SEMINAR":
        return <Badge variant="outline" className="border-amber-500/40 text-amber-300">SEMINAR</Badge>;
      default:
        return <Badge variant="neutral">{category}</Badge>;
    }
  };

  return (
    <Card
      variant="glass"
      className="overflow-hidden border border-white/5 hover:border-gold/40 transition-all flex flex-col justify-between group"
    >
      <CardHeader className="space-y-3 pb-4">
        {/* Category & Status */}
        <div className="flex items-center justify-between gap-2">
          {getCategoryBadge(event.category)}
          {event.hasChildCare && (
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 flex items-center gap-1 font-mono">
              <Baby className="h-3 w-3" /> Child Care
            </span>
          )}
        </div>

        {/* Title & Theme */}
        <div className="space-y-1">
          <Link href={`/events/${event.slug}`}>
            <CardTitle className="text-xl font-serif text-white group-hover:text-gold transition-colors leading-tight">
              {event.title}
            </CardTitle>
          </Link>
          {event.theme && (
            <p className="text-xs text-gold/90 italic font-serif">
              &ldquo;{event.theme}&rdquo;
            </p>
          )}
        </div>

        {/* Schedule & Venue Meta */}
        <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="font-medium text-white">{event.dateFormatted}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
            <span>{event.timeString}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        {/* Description Snippet */}
        <CardDescription className="text-xs line-clamp-2 pt-1 text-slate-400">
          {event.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {/* Capacity Bar */}
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
          <EventCapacityBar
            capacity={event.capacity}
            registeredCount={event.registeredCount}
            seatsRemaining={event.seatsRemaining}
            percentFilled={event.percentFilled}
            compact
          />
        </div>

        {/* Action Button */}
        <Link href={`/events/${event.slug}`} className="block">
          <Button
            variant="gold"
            size="sm"
            className="w-full text-xs gap-1.5 text-black shadow-gold-sm"
          >
            <span>View Full Details & Schedule</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
