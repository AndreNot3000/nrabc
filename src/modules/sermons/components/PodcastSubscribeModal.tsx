"use client";

import * as React from "react";
import { Rss, Check, Copy, ExternalLink, Headphones, Sparkles, X, Radio } from "lucide-react";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";

interface PodcastSubscribeModalProps {
  churchName?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function PodcastSubscribeModal({
  churchName = "New Revelation Assembly",
  isOpen,
  onClose,
}: PodcastSubscribeModalProps) {
  const [copied, setCopied] = React.useState(false);
  const [rssUrl, setRssUrl] = React.useState("/api/podcast.xml");

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setRssUrl(`${window.location.origin}/api/podcast.xml`);
    }
  }, []);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(rssUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const platforms = [
    {
      name: "Apple Podcasts",
      description: "Subscribe on iPhone, iPad, Mac & Apple Watch",
      icon: "",
      url: `https://podcasts.apple.com`,
      badge: "iOS / Mac",
      color: "border-purple-500/30 hover:border-purple-400 bg-purple-950/20",
    },
    {
      name: "Spotify",
      description: "Stream sermons seamlessly on Spotify mobile and desktop",
      icon: "🟢",
      url: `https://open.spotify.com`,
      badge: "Universal",
      color: "border-emerald-500/30 hover:border-emerald-400 bg-emerald-950/20",
    },
    {
      name: "Pocket Casts / Overcast",
      description: "Paste our standard RSS feed into any dedicated podcast app",
      icon: "🎙️",
      url: rssUrl,
      badge: "RSS Reader",
      color: "border-amber-500/30 hover:border-amber-400 bg-amber-950/20",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-lg rounded-3xl border border-gold/30 bg-[#10121A] p-6 sm:p-8 shadow-2xl shadow-gold/10 space-y-6"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <Badge variant="gold" className="gap-1.5 text-xs">
            <Rss className="h-3 w-3 text-gold" />
            Audio Broadcast Syndication
          </Badge>
          <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
            Subscribe to the {churchName} Podcast
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Never miss a weekend sermon or Wednesday revelation. Subscribe on your favorite platform or add our direct RSS feed.
          </p>
        </div>

        {/* Direct RSS Feed Copy Box */}
        <div className="space-y-2 rounded-2xl bg-[#090A0F] border border-white/10 p-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300 flex items-center gap-1.5">
              <Rss className="h-3.5 w-3.5 text-gold" /> Direct RSS Feed URL
            </span>
            <span className="text-[11px] text-gold/80">Standards Compliant (Apple & Spotify)</span>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <input
              type="text"
              readOnly
              value={rssUrl}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 font-mono focus:outline-none select-all"
            />
            <Button
              type="button"
              variant={copied ? "gold" : "outline"}
              size="sm"
              onClick={handleCopy}
              className="shrink-0 gap-1.5 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Feed
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Platform Directory */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Popular Streaming Directories
          </p>

          <div className="grid grid-cols-1 gap-2.5">
            {platforms.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${p.color}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl">{p.icon}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{p.name}</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{p.description}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
          <span>Updated weekly on Sundays</span>
          <a
            href="/api/podcast.xml"
            target="_blank"
            className="text-gold hover:underline flex items-center gap-1 font-medium"
          >
            View Raw XML <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
