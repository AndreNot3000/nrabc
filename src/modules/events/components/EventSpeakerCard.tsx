"use client";

import * as React from "react";
import { EventSpeaker } from "../types/event.types";
import { Card } from "@/shared/components/Card";
import { User, Sparkles } from "lucide-react";

interface EventSpeakerCardProps {
  speaker: EventSpeaker;
}

export function EventSpeakerCard({ speaker }: EventSpeakerCardProps) {
  const initials = speaker.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <Card
      variant="glass"
      className="p-6 border border-white/5 hover:border-gold/30 transition-all space-y-4"
    >
      <div className="flex items-center gap-4">
        {/* Avatar Ring */}
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold/20 via-gold/10 to-transparent border border-gold/40 flex items-center justify-center text-base font-bold text-gold shrink-0 shadow-gold-sm">
          {initials}
        </div>

        <div className="space-y-0.5">
          <h4 className="font-serif text-base font-bold text-white leading-tight">
            {speaker.name}
          </h4>
          <p className="text-xs text-gold font-medium">{speaker.title}</p>
          <p className="text-[11px] text-slate-400">{speaker.ministry}</p>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed font-light font-sans">
        {speaker.bio}
      </p>
    </Card>
  );
}
