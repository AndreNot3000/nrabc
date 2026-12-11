"use client";

import * as React from "react";
import Link from "next/link";
import { EventTicketTier } from "../types/event.types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Check, Ticket, Sparkles, ArrowRight } from "lucide-react";

interface EventTicketTiersSectionProps {
  tiers: EventTicketTier[];
  eventSlug: string;
}

export function EventTicketTiersSection({
  tiers,
  eventSlug,
}: EventTicketTiersSectionProps) {
  if (!tiers || tiers.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Ticket className="h-5 w-5 text-gold" />
          <h3 className="font-serif text-2xl font-bold text-white">
            Registration & Delegate Passes
          </h3>
        </div>
        <p className="text-xs text-slate-300">
          Select your pass tier to reserve your seat. All tiers include digital QR entry passes sent to your email.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const isFree = tier.price === 0;
          const isVIP = tier.tier === "VIP_PARTNER";

          const formattedPrice = isFree
            ? "Free"
            : new Intl.NumberFormat("en-NG", {
                style: "currency",
                currency: tier.currency,
                maximumFractionDigits: 0,
              }).format(tier.price);

          return (
            <Card
              key={tier.tier}
              variant={isVIP ? "glass-gold" : "glass"}
              className={`p-6 sm:p-8 flex flex-col justify-between border space-y-6 ${
                isVIP ? "border-gold shadow-gold-sm" : "border-white/10"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant={isVIP ? "gold" : "neutral"} className="text-[10px] uppercase">
                    {tier.tier.replace(/_/g, " ")}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-400">
                    {tier.availableSeats} seats left
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-xl font-bold text-white">
                    {tier.name}
                  </h4>
                  <div className="pt-2">
                    <span className="text-3xl font-serif font-bold text-white">
                      {formattedPrice}
                    </span>
                    {!isFree && (
                      <span className="text-xs text-slate-400 block pt-0.5">
                        One-time delegate registration
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {tier.description}
                </p>

                {/* Perks Checklist */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-gold block">
                    What&apos;s Included:
                  </span>
                  {tier.perks.map((perk, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Link href={`/events/${eventSlug}/register?tier=${tier.tier}`}>
                  <Button
                    variant={isVIP ? "gold" : "outline"}
                    size="sm"
                    className="w-full text-xs gap-1.5"
                  >
                    <span>Reserve {tier.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
