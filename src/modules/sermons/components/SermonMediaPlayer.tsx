"use client";

import * as React from "react";
import { SermonItem } from "../services/sermon.service";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Play,
  Pause,
  Video,
  Headphones,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Gauge,
  Sparkles,
} from "lucide-react";

interface SermonMediaPlayerProps {
  sermon: SermonItem;
}

export function SermonMediaPlayer({ sermon }: SermonMediaPlayerProps) {
  const [mediaMode, setMediaMode] = React.useState<"video" | "audio">("video");

  // Audio player state
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0); // 0 to 100
  const [playbackSpeed, setPlaybackSpeed] = React.useState<number>(1);
  const [isMuted, setIsMuted] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const totalDuration = sermon.durationSeconds || 3120; // 52 mins default

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration || totalDuration;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setProgress(val);
    if (audioRef.current) {
      const duration = audioRef.current.duration || totalDuration;
      audioRef.current.currentTime = (val / 100) * duration;
    }
  };

  const skipTime = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(
      0,
      Math.min(audioRef.current.duration || totalDuration, audioRef.current.currentTime + seconds)
    );
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const currentSeconds = Math.floor((progress / 100) * totalDuration);

  return (
    <div className="space-y-4">
      {/* Player Mode Switcher Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMediaMode("video")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
              mediaMode === "video"
                ? "bg-gold text-black border-gold shadow-gold-sm font-bold"
                : "bg-white/5 border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Video className="h-3.5 w-3.5" />
            <span>Video Broadcast</span>
          </button>

          <button
            type="button"
            onClick={() => setMediaMode("audio")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
              mediaMode === "audio"
                ? "bg-gold text-black border-gold shadow-gold-sm font-bold"
                : "bg-white/5 border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            <Headphones className="h-3.5 w-3.5" />
            <span>Audio Podcast Mode</span>
          </button>
        </div>

        <Badge variant="gold" className="text-[10px] hidden sm:inline-flex">
          High Definition &bull; Unabridged
        </Badge>
      </div>

      {/* Media Viewport */}
      {mediaMode === "video" ? (
        <div className="relative aspect-video w-full rounded-3xl bg-black border border-gold/30 overflow-hidden shadow-gold-sm">
          <iframe
            src={sermon.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ"}
            title={sermon.title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        /* Audio Podcast Player Card */
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-[#12141F] via-[#161928] to-[#0D0F17] p-8 sm:p-12 space-y-6 shadow-gold-sm">
          <audio
            ref={audioRef}
            src={sermon.audioUrl || "https://example.com/audio/message.mp3"}
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
          />

          {/* Audio Header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#7A5B18] p-[1px] shrink-0 shadow-gold-sm">
              <div className="h-full w-full rounded-[15px] bg-[#0A0C12] flex items-center justify-center text-gold">
                <Headphones className="h-10 w-10 animate-pulse" />
              </div>
            </div>

            <div className="space-y-1.5 flex-1">
              <Badge variant="gold" className="text-[10px]">
                {sermon.seriesName || "Sermon Audio"}
              </Badge>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                {sermon.title}
              </h3>
              <p className="text-xs text-slate-300">
                Preached by {sermon.preacher} &bull; Passage: {sermon.scripture || "N/A"}
              </p>
            </div>
          </div>

          {/* Progress Slider */}
          <div className="space-y-2">
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{formatSeconds(currentSeconds)}</span>
              <span>{formatSeconds(totalDuration)}</span>
            </div>
          </div>

          {/* Audio Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5">
            {/* Speed toggle */}
            <button
              type="button"
              onClick={cycleSpeed}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-gold border border-white/10 flex items-center gap-1.5 transition-colors"
              title="Change Playback Speed"
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>{playbackSpeed}x</span>
            </button>

            {/* Play / Skip / Pause Center Cluster */}
            <div className="flex items-center gap-3 mx-auto">
              <button
                type="button"
                onClick={() => skipTime(-15)}
                className="p-2 rounded-xl bg-white/5 hover:bg-gold/10 hover:text-gold text-slate-300 transition-colors"
                title="Rewind 15 seconds"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="h-12 w-12 rounded-full bg-gold text-black flex items-center justify-center font-bold shadow-gold-sm hover:scale-105 transition-transform"
                title={isPlaying ? "Pause Audio" : "Play Audio"}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-black" />
                ) : (
                  <Play className="h-5 w-5 fill-black translate-x-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => skipTime(15)}
                className="p-2 rounded-xl bg-white/5 hover:bg-gold/10 hover:text-gold text-slate-300 transition-colors"
                title="Fast forward 15 seconds"
              >
                <RotateCw className="h-4 w-4" />
              </button>
            </div>

            {/* Mute toggle */}
            <button
              type="button"
              onClick={toggleMute}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="h-4 w-4 text-red-400" /> : <Volume2 className="h-4 w-4 text-gold" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
