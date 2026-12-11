import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { getSermons } from "@/modules/sermons/services/sermon.service";
import { LiveStreamPlayer } from "@/modules/sermons/components/LiveStreamPlayer";
import { LiveSanctuarySidebar } from "@/modules/sermons/components/LiveSanctuarySidebar";
import { Compass, BookOpen, Clock, MapPin, Radio, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Church Online Sanctuary | Live Broadcast & Interactive Prayer",
  description:
    "Join the New Revelation Assembly live sanctuary broadcast. Worship together, request live prayer, follow along with digital sermon notes, and connect with believers worldwide.",
};

export default async function LivePage() {
  const [churchConfig, sermonResult] = await Promise.all([
    getChurchProfile(),
    getSermons({ limit: 1 }),
  ]);

  const latestSermon = sermonResult.sermons[0];

  return (
    <div className="py-10 md:py-16 space-y-12">
      <Container size="wide" className="space-y-6">
        {/* Top Header / Sanctuary Welcome */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="live">Church Online Experience</Badge>
              <span className="text-xs text-slate-400">
                Streaming from {churchConfig.name} Main Sanctuary
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Worship, Word & Encounter
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/visit">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                <Compass className="h-3.5 w-3.5" />
                Join Us In-Person Next Sunday
              </Button>
            </Link>
          </div>
        </div>

        {/* 2-Column Live Sanctuary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Broadcast Viewport (8 cols) */}
          <div className="lg:col-span-8">
            <LiveStreamPlayer
              streamUrl={churchConfig.heroVideoUrl}
              churchName={churchConfig.name}
              serviceTimes={churchConfig.serviceTimes}
              sermonTitle={latestSermon?.title || "Walking in Divine Dominion & Unfailing Covenant"}
              preacher={latestSermon?.preacher || "Senior Pastor David Emmanuel"}
            />
          </div>

          {/* Interactive Sanctuary Sidebar (4 cols) */}
          <div className="lg:col-span-4 h-full">
            <LiveSanctuarySidebar
              sermonTitle={latestSermon?.title}
              scripture={latestSermon?.scripture || "Romans 8:31-39"}
            />
          </div>
        </div>
      </Container>

      {/* Service Schedule Banner */}
      <Container size="wide">
        <div className="rounded-3xl border border-white/5 bg-[#0E1017] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-lg font-bold text-white">Weekly Broadcast Schedule</h3>
            <p className="text-xs text-slate-400">
              Set your alarm and connect with us weekly during these sacred worship hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            {churchConfig.serviceTimes.map((st, i) => (
              <div
                key={i}
                className="bg-black/50 border border-white/10 px-4 py-2.5 rounded-xl flex items-center gap-2"
              >
                <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
                <div>
                  <span className="font-semibold text-white block">{st.day}</span>
                  <span className="text-[11px] text-gold font-mono">{st.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
