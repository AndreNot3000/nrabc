"use client";

import * as React from "react";
import { Bookmark, Check, Loader2 } from "lucide-react";
import { toggleSermonBookmarkAction } from "../actions/sermon-notes.actions";
import { Button } from "@/shared/components/Button";

interface SermonBookmarkButtonProps {
  sermonSlug: string;
  initialBookmarked?: boolean;
  variant?: "gold" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export function SermonBookmarkButton({
  sermonSlug,
  initialBookmarked = false,
  variant = "outline",
  size = "sm",
  className = "",
}: SermonBookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = React.useState(initialBookmarked);
  const [isLoading, setIsLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);
    setFeedback(null);

    const res = await toggleSermonBookmarkAction(sermonSlug);
    setIsLoading(false);

    if (res.success && res.data) {
      setIsBookmarked(res.data.bookmarked);
      setFeedback(res.data.bookmarked ? "Bookmarked" : "Removed");
      setTimeout(() => setFeedback(null), 2500);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleToggle}
      disabled={isLoading}
      className={`gap-1.5 transition-all text-xs ${
        isBookmarked
          ? "border-gold text-gold bg-gold/10 hover:bg-gold/20"
          : "text-slate-300 hover:text-white"
      } ${className}`}
      title={isBookmarked ? "Remove from bookmarked sermons" : "Bookmark this sermon"}
    >
      {isLoading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : isBookmarked ? (
        <Bookmark className="h-3.5 w-3.5 fill-gold text-gold" />
      ) : (
        <Bookmark className="h-3.5 w-3.5" />
      )}
      <span>
        {feedback
          ? feedback
          : isBookmarked
          ? "Saved"
          : "Bookmark"}
      </span>
    </Button>
  );
}
