"use client";

import * as React from "react";
import { ServiceTimeItem } from "@/modules/core/validation/church-profile.schema";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Radio,
  Clock,
  Play,
  Users,
  Moon,
  Sun,
  Calendar,
  Volume2,
  Sparkles,
} from "lucide-react";

interface LiveStreamPlayerProps {
  streamUrl?: string | null;
  churchName?: string;
  serviceTimes: ServiceTimeItem[];
  fallbackVideoUrl?: string;
  sermonTitle?: string;
  preacher?: string;
}

export function LiveStreamPlayer({
  streamUrl,
  churchName = "New Revelation Assembly",
  serviceTimes,
  fallbackVideoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ",
  sermonTitle = "Walking in Divine Dominion & Unfailing Covenant",
  preacher = "Senior Pastor David Emmanuel",
}: LiveStreamPlayerProps) {
  const [mounted, setMounted] = React.useState(false);
  const [isLive, setIsLive] = React.useState(false);
  const [viewerCount, setViewerCount] = React.useState(842);
  const [cinemaMode, setCinemaMode] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    // Simulate real-time fluctuating viewer counter
    const interval = setInterval(() => {
      setViewerCount((prev) => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const videoSource = streamUrl || fallbackVideoUrl;

  return (
    <div className={`space-y-4 transition-all duration-500 ${cinemaMode ? "relative z-40" : ""}`}>
      {/* Top Stream Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#12141F] border border-white/10 rounded-2xl p-3 sm:px-5">
        <div className="flex items-center gap-3">
          <Badge variant="live" className="gap-1.5 text-xs font-semibold">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span>LIVE SANCTUARY BROADCAST</span>
          </Badge>

          <span className="hidden sm:inline text-xs text-slate-400 font-medium border-l border-white/10 pl-3">
            {churchName} Main Worship Auditorium
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Simulated Active Online Congregation */}
          <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono bg-black/50 px-2.5 py-1 rounded-lg border border-white/10">
            <Users className="h-3.5 w-3.5 text-gold" />
            <span>{viewerCount.toLocaleString()} worshiping now</span>
          </div>

          {/* Cinema Mode Switcher */}
          <button
            type="button"
            onClick={() => setCinemaMode(!cinemaMode)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            title={cinemaMode ? "Exit Cinema Mode" : "Cinema Mode (Dim Lights)"}
          >
            {cinemaMode ? <Sun className="h-4 w-4 text-gold" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Stream Viewport */}
      <div className="relative aspect-video w-full rounded-3xl bg-black border border-gold/30 overflow-hidden shadow-gold-md">
        <iframe
          src={videoSource}
          title="Church Online Live Stream"
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Stream Info Ribbon */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-white/5">
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
            Today's Proclamation
          </span>
          <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
            {sermonTitle}
          </h2>
          <p className="text-xs text-slate-400">
            Preacher: <strong className="text-white">{preacher}</strong> &bull; Streaming in HD worldwide
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="gold" className="text-[10px]">
            Audio &bull; Video &bull; Chat
          </Badge>
        </div>
      </div>

      {/* Cinema Backdrop Overlay when activated */}
      {cinemaMode && (
        <div
          onClick={() => setCinemaMode(false)}
          className="fixed inset-0 z-30 bg-black/90 backdrop-blur-md cursor-pointer transition-opacity animate-in fade-in duration-300"
          title="Click anywhere to exit cinema mode"
        />
      )}
    </div>
  );
}
