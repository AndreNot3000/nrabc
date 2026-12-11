"use client";

import * as React from "react";
import { ServiceTimeItem } from "../validation/church-profile.schema";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { Clock, Play, ArrowRight, Radio } from "lucide-react";

interface ServiceCountdownProps {
  serviceTimes: ServiceTimeItem[];
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
  targetServiceTitle: string;
  targetServiceTime: string;
}

const DAY_MAP: Record<string, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

export function ServiceCountdown({ serviceTimes }: ServiceCountdownProps) {
  const [mounted, setMounted] = React.useState(false);
  const [timeRemaining, setTimeRemaining] = React.useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
    targetServiceTitle: serviceTimes[0]?.title || "Sunday Worship Service",
    targetServiceTime: serviceTimes[0]?.time || "9:00 AM",
  });

  React.useEffect(() => {
    setMounted(true);

    const calculateNextService = () => {
      if (!serviceTimes || serviceTimes.length === 0) return;

      const now = new Date();
      const currentDay = now.getDay();

      // Find candidate service datetimes for this week and next week
      const candidates: Array<{ date: Date; service: ServiceTimeItem }> = [];

      serviceTimes.forEach((st) => {
        const targetDayName = st.day.trim().toLowerCase();
        const targetDayNum = DAY_MAP[targetDayName] ?? 0;

        // Parse starting time (e.g., "9:00 AM")
        const timeMatch = st.time.match(/(\d+):?(\d*)\s*(AM|PM)?/i);
        let hours = 9;
        let minutes = 0;

        if (timeMatch) {
          hours = parseInt(timeMatch[1], 10);
          minutes = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
          const meridian = timeMatch[3]?.toUpperCase();
          if (meridian === "PM" && hours < 12) hours += 12;
          if (meridian === "AM" && hours === 12) hours = 0;
        }

        // Calculate offset to next target day
        let daysUntil = (targetDayNum - currentDay + 7) % 7;
        const candidateDate = new Date(now);
        candidateDate.setDate(now.getDate() + daysUntil);
        candidateDate.setHours(hours, minutes, 0, 0);

        // If today and time has passed by more than 2 hours, push to next week
        const diffMs = candidateDate.getTime() - now.getTime();
        const twoHoursMs = 2 * 60 * 60 * 1000;

        if (diffMs < -twoHoursMs) {
          candidateDate.setDate(candidateDate.getDate() + 7);
        }

        candidates.push({ date: candidateDate, service: st });
      });

      // Sort candidates to get the nearest upcoming or active service
      candidates.sort((a, b) => a.date.getTime() - b.date.getTime());
      const next = candidates[0];

      if (!next) return;

      const diffMs = next.date.getTime() - now.getTime();
      const isCurrentlyLive = diffMs <= 0 && diffMs > -(2 * 60 * 60 * 1000); // Live during the 2-hour window

      if (isCurrentlyLive) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isLive: true,
          targetServiceTitle: next.service.title,
          targetServiceTime: `${next.service.day} ${next.service.time}`,
        });
      } else {
        const positiveDiff = Math.max(0, diffMs);
        const days = Math.floor(positiveDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((positiveDiff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((positiveDiff / 1000 / 60) % 60);
        const seconds = Math.floor((positiveDiff / 1000) % 60);

        setTimeRemaining({
          days,
          hours,
          minutes,
          seconds,
          isLive: false,
          targetServiceTitle: next.service.title,
          targetServiceTime: `${next.service.day} ${next.service.time}`,
        });
      }
    };

    calculateNextService();
    const interval = setInterval(calculateNextService, 1000);
    return () => clearInterval(interval);
  }, [serviceTimes]);

  if (!mounted) {
    return (
      <div className="glass-card-gold rounded-2xl p-6 min-h-[120px] flex items-center justify-center">
        <span className="text-xs text-slate-400">Loading service countdown...</span>
      </div>
    );
  }

  return (
    <div className="glass-card-gold rounded-2xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300">
      {/* Decorative ambient background */}
      <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 bg-gold/10 rounded-full blur-2xl" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Service Identity */}
        <div className="space-y-1.5 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2">
            {timeRemaining.isLive ? (
              <Badge variant="live" className="text-[11px] gap-1.5">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                Service Live Now
              </Badge>
            ) : (
              <Badge variant="gold" className="text-[11px] gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Next Service Countdown
              </Badge>
            )}
            <span className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              {timeRemaining.targetServiceTime}
            </span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
            {timeRemaining.targetServiceTitle}
          </h3>
          <p className="text-xs text-slate-400 max-w-md">
            Join us in-person at our Main Sanctuary or connect with thousands online worldwide.
          </p>
        </div>

        {/* Live or Countdown Display */}
        {timeRemaining.isLive ? (
          <div className="flex items-center gap-4">
            <Link href="/live">
              <Button variant="gold" size="lg" className="gap-2 shadow-gold-md animate-pulse">
                <Play className="h-5 w-5 fill-black" />
                Join Sanctuary Stream
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Clock Digit Blocks */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
              <div className="flex flex-col items-center bg-black/50 border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 min-w-[55px] sm:min-w-[65px]">
                <span className="font-mono text-xl sm:text-2xl font-bold text-gold">
                  {String(timeRemaining.days).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">
                  Days
                </span>
              </div>

              <div className="flex flex-col items-center bg-black/50 border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 min-w-[55px] sm:min-w-[65px]">
                <span className="font-mono text-xl sm:text-2xl font-bold text-white">
                  {String(timeRemaining.hours).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">
                  Hours
                </span>
              </div>

              <div className="flex flex-col items-center bg-black/50 border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 min-w-[55px] sm:min-w-[65px]">
                <span className="font-mono text-xl sm:text-2xl font-bold text-white">
                  {String(timeRemaining.minutes).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">
                  Mins
                </span>
              </div>

              <div className="flex flex-col items-center bg-black/50 border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 min-w-[55px] sm:min-w-[65px]">
                <span className="font-mono text-xl sm:text-2xl font-bold text-gold">
                  {String(timeRemaining.seconds).padStart(2, "0")}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 mt-0.5">
                  Secs
                </span>
              </div>
            </div>

            {/* CTA */}
            <Link href="/visit">
              <Button variant="gold" size="default" className="gap-2 shrink-0">
                Plan Your Visit
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
