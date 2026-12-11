"use client";

import * as React from "react";
import Link from "next/link";
import { SermonItem } from "../services/sermon.service";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Play, Calendar, User, BookOpen, Headphones, X } from "lucide-react";

interface SermonCardProps {
  sermon: SermonItem;
}

export function SermonCard({ sermon }: SermonCardProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(sermon.publishedAt));

  const minutes = sermon.durationSeconds ? Math.floor(sermon.durationSeconds / 60) : 45;

  return (
    <>
      <Card variant="glass" hoverEffect className="flex flex-col justify-between overflow-hidden group">
        {/* Thumbnail Viewport */}
        <div
          onClick={() => setIsPlaying(true)}
          className="relative aspect-video w-full bg-gradient-to-br from-[#1A1D2B] via-[#12141F] to-[#0A0C13] flex items-center justify-center cursor-pointer border-b border-white/5 overflow-hidden"
        >
          {/* Subtle Glow & Play Circle */}
          <div className="absolute inset-0 bg-radial-gradient from-gold/10 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10 h-14 w-14 rounded-full bg-black/60 border border-gold/30 text-gold flex items-center justify-center transition-transform group-hover:scale-110 shadow-gold-sm">
            <Play className="h-6 w-6 fill-gold/20 text-gold translate-x-0.5" />
          </div>

          {/* Series Badge */}
          {sermon.seriesName && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant="gold" className="text-[10px] bg-black/70 backdrop-blur-md">
                {sermon.seriesName}
              </Badge>
            </div>
          )}

          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 z-10">
            <span className="text-[10px] font-mono bg-black/80 px-2 py-0.5 rounded text-slate-300 border border-white/10">
              {minutes} mins
            </span>
          </div>
        </div>

        {/* Content Details */}
        <CardHeader className="space-y-2 p-5">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-gold" />
              {formattedDate}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1 line-clamp-1">
              <User className="h-3 w-3 text-gold" />
              {sermon.preacher}
            </span>
          </div>

          <CardTitle
            onClick={() => setIsPlaying(true)}
            className="text-base sm:text-lg hover:text-gold transition-colors cursor-pointer line-clamp-2 leading-snug"
          >
            {sermon.title}
          </CardTitle>

          {sermon.scripture && (
            <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
              <BookOpen className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="line-clamp-1">{sermon.scripture}</span>
            </div>
          )}

          <CardDescription className="text-xs text-slate-400 line-clamp-2 pt-1 leading-relaxed">
            {sermon.description}
          </CardDescription>
        </CardHeader>

        {/* Card Footer Actions */}
        <CardContent className="p-5 pt-0 border-t border-white/5 mt-3 pt-3 flex items-center gap-2">
          <Button
            variant="gold"
            size="sm"
            onClick={() => setIsPlaying(true)}
            className="w-full text-xs gap-1.5"
          >
            <Play className="h-3.5 w-3.5 fill-black" />
            Watch Message
          </Button>

          <Link href={`/sermons/${sermon.slug}`} className="shrink-0">
            <Button variant="secondary" size="sm" className="px-3" title="Message notes & study guide">
              <BookOpen className="h-3.5 w-3.5 text-gold" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Video Player Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-all">
          <div className="relative w-full max-w-4xl rounded-2xl bg-[#090A0F] border border-gold/40 shadow-gold-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#12141D]">
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase tracking-wider text-gold font-bold">
                  {sermon.seriesName || "Sermon Broadcast"}
                </p>
                <h4 className="font-serif text-base font-bold text-white line-clamp-1">
                  {sermon.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close sermon video"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Viewport */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={sermon.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
                title={sermon.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Bottom Metadata */}
            <div className="p-4 bg-[#0E1017] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <p>
                Preacher: <strong className="text-white">{sermon.preacher}</strong> &bull; Scripture:{" "}
                <strong className="text-white">{sermon.scripture || "N/A"}</strong>
              </p>
              <Link href={`/sermons/${sermon.slug}`}>
                <Button variant="secondary" size="sm">
                  View Full Sermon Page & Notes
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
