import * as React from "react";
import { cn } from "@/shared/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "live" | "neutral" | "outline" | "danger";
}

export function Badge({
  className,
  variant = "neutral",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wider uppercase",
        variant === "gold" &&
          "bg-gold/10 text-gold border border-gold/25",
        variant === "live" &&
          "bg-red-500/10 text-red-400 border border-red-500/30",
        variant === "danger" &&
          "bg-red-500/10 text-red-400 border border-red-500/30",
        variant === "neutral" &&
          "bg-white/5 text-slate-300 border border-white/10",
        variant === "outline" &&
          "border border-white/20 text-slate-300",
        className
      )}
      {...props}
    >
      {variant === "live" && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
      )}
      {children}
    </span>
  );
}
