"use client";

import * as React from "react";
import { Rss, Headphones } from "lucide-react";
import { Button } from "@/shared/components/Button";
import { PodcastSubscribeModal } from "./PodcastSubscribeModal";

interface PodcastSubscribeButtonProps {
  churchName?: string;
  variant?: "gold" | "outline" | "secondary" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  showIcon?: boolean;
}

export function PodcastSubscribeButton({
  churchName = "New Revelation Assembly",
  variant = "outline",
  size = "default",
  className = "",
  showIcon = true,
}: PodcastSubscribeButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={() => setIsOpen(true)}
        className={`gap-2 ${className}`}
      >
        {showIcon && <Rss className="h-4 w-4 text-gold" />}
        <span>Subscribe to Podcast</span>
      </Button>

      <PodcastSubscribeModal
        churchName={churchName}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
