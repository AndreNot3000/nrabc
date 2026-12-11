"use client";

import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import {
  Play,
  Calendar,
  User,
  BookOpen,
  Share2,
  X,
  Volume2,
  Sparkles,
} from "lucide-react";

interface FeaturedSermonProps {
  title?: string;
  series?: string;
  preacher?: string;
  date?: string;
  scripture?: string;
  videoUrl?: string;
}

export function FeaturedSermon({
  title = "Walking in Divine Dominion & Unfailing Covenant",
  series = "Kingdom Principles Series",
  preacher = "Senior Pastor David Emmanuel",
  date = "October 18, 2026",
  scripture = "Romans 8:31-39",
  videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ", // Safe placeholder embed
}: FeaturedSermonProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <section className="py-24 border-b border-white/5 relative">
      <Container>
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <Badge variant="gold">Media & Word Encounter</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Featured Message of the Week
            </h2>
          </div>
          <Link href="/sermons">
            <Button variant="outline" size="sm">
              Explore All Sermons
            </Button>
          </Link>
        </div>

        {/* Featured Sermon Wide Hero Card */}
        <div className="relative rounded-3xl overflow-hidden border border-gold/25 bg-gradient-to-br from-[#12141F] via-[#161928] to-[#0D0F17] shadow-gold-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left: Thumbnail & Play Trigger (7 cols) */}
            <div className="lg:col-span-7 relative aspect-video w-full bg-black/60 flex items-center justify-center group overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
              {/* Cinematic Backdrop Image / Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent" />

              {/* Play Button Trigger */}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="relative z-20 flex flex-col items-center gap-3 transition-transform duration-300 group-hover:scale-105"
                aria-label="Play Featured Sermon"
              >
                <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#F3ECD7] p-[2px] shadow-gold-md">
                  <div className="h-full w-full rounded-full bg-[#090A0F]/90 flex items-center justify-center">
                    <Play className="h-8 w-8 text-gold fill-gold translate-x-0.5" />
                  </div>
                </div>
                <span className="text-xs uppercase tracking-widest font-semibold text-white/90 bg-black/60 px-3 py-1 rounded-full border border-white/10">
                  Click to Watch Message
                </span>
              </button>

              {/* Floating Meta Badges */}
              <div className="absolute top-4 left-4 z-20">
                <Badge variant="gold" className="text-[11px] bg-black/80 backdrop-blur-md">
                  {series}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 text-xs text-slate-300 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg">
                <Calendar className="h-3.5 w-3.5 text-gold" />
                <span>{date}</span>
              </div>
            </div>

            {/* Right: Message Details & Actions (5 cols) */}
            <div className="lg:col-span-5 p-8 sm:p-10 space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-wider text-gold font-semibold flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  {preacher}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Discover how to navigate life's storms with unshakable authority, anchoring your faith in God's eternal covenant promises.
                </p>
              </div>

              {/* Scripture Highlight Pill */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <BookOpen className="h-4 w-4 text-gold" />
                  <span>Scripture Anchor:</span>
                  <strong className="text-white">{scripture}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  variant="gold"
                  size="default"
                  onClick={() => setIsModalOpen(true)}
                  className="gap-2 flex-1 justify-center"
                >
                  <Play className="h-4 w-4 fill-black" />
                  Watch Message
                </Button>
                <Link href="/live" className="flex-1">
                  <Button variant="secondary" size="default" className="w-full justify-center">
                    Sunday Live
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Interactive Video Playback Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-all">
          <div className="relative w-full max-w-4xl rounded-2xl bg-[#090A0F] border border-gold/40 shadow-gold-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#12141D]">
              <div className="space-y-0.5">
                <p className="text-xs uppercase tracking-wider text-gold font-semibold">{series}</p>
                <h4 className="font-serif text-base font-bold text-white line-clamp-1">{title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close video player"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Viewport */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={videoUrl}
                title={title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#0E1017] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <p>Speaker: {preacher} &bull; Passage: {scripture}</p>
              <div className="flex gap-2">
                <Link href="/sermons">
                  <Button variant="secondary" size="sm">
                    View Sermon Notes
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
