"use client";

import * as React from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { Button } from "@/shared/components/Button";

interface SermonShareBarProps {
  title: string;
  preacher: string;
}

export function SermonShareBar({ title, preacher }: SermonShareBarProps) {
  const [copied, setCopied] = React.useState(false);
  const [url, setUrl] = React.useState("");

  React.useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const handleCopy = () => {
    if (!url) return;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const shareText = encodeURIComponent(`Listen to this powerful sermon: "${title}" by ${preacher}`);
  const encodedUrl = encodeURIComponent(url);

  const whatsappUrl = `https://api.whatsapp.com/send?text=${shareText}%20${encodedUrl}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${shareText}&url=${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
      <div className="flex items-center gap-2 text-slate-300">
        <Share2 className="h-4 w-4 text-gold" />
        <span className="font-semibold text-white">Share this Message:</span>
      </div>

      <div className="flex items-center gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30 border border-emerald-600/30 font-medium transition-colors"
        >
          WhatsApp
        </a>

        <a
          href={twitterUrl}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 font-medium transition-colors"
        >
          X (Twitter)
        </a>

        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 border border-blue-600/30 font-medium transition-colors"
        >
          Facebook
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="px-3 py-1.5 rounded-lg bg-gold/15 text-gold hover:bg-gold/25 border border-gold/30 font-medium transition-colors flex items-center gap-1.5"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
