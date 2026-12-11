"use client";

import * as React from "react";
import { EventDailySchedule } from "../types/event.types";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Clock, User, MapPin, Calendar, Sparkles } from "lucide-react";

interface EventScheduleTimelineProps {
  schedule: EventDailySchedule[];
}

export function EventScheduleTimeline({ schedule }: EventScheduleTimelineProps) {
  const [activeDayIndex, setActiveDayIndex] = React.useState(0);

  if (!schedule || schedule.length === 0) {
    return (
      <Card variant="glass" className="p-8 text-center text-slate-400 text-xs">
        Detailed hourly session schedule will be released closer to the convention date.
      </Card>
    );
  }

  const currentDay = schedule[activeDayIndex] || schedule[0];

  return (
    <div className="space-y-6">
      {/* Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        {schedule.map((dayItem, index) => {
          const isActive = index === activeDayIndex;

          return (
            <button
              key={dayItem.day}
              onClick={() => setActiveDayIndex(index)}
              className={`px-5 py-3 rounded-2xl transition-all text-left shrink-0 border ${
                isActive
                  ? "bg-gold/15 border-gold shadow-gold-sm text-white"
                  : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider block text-gold">
                {dayItem.day}
              </span>
              <span className="font-serif font-bold text-sm block">
                {dayItem.date}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="space-y-0.5">
          <span className="text-xs font-mono text-gold font-semibold uppercase tracking-wider">
            {currentDay.day} Timeline
          </span>
          <h3 className="font-serif text-lg font-bold text-white">
            {currentDay.title}
          </h3>
        </div>
        <Badge variant="gold" className="text-xs font-mono">
          {currentDay.sessions.length} Sessions
        </Badge>
      </div>

      {/* Sessions Timeline */}
      <div className="space-y-4">
        {currentDay.sessions.map((session, sIdx) => (
          <div
            key={sIdx}
            className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-gold/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            {/* Time Badge */}
            <div className="flex items-center gap-2 text-gold font-mono text-xs shrink-0 md:w-56">
              <Clock className="h-4 w-4" />
              <span className="font-semibold">{session.time}</span>
            </div>

            {/* Session Info */}
            <div className="flex-1 space-y-1">
              <h4 className="font-serif text-base font-bold text-white">
                {session.title}
              </h4>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <User className="h-3 w-3 text-gold" />
                  {session.speaker}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="h-3 w-3 text-gold" />
                  {session.room}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
