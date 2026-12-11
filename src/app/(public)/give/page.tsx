import * as React from "react";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { GivingFlow } from "@/modules/giving/components/GivingFlow";
import { Heart, Sparkles, ShieldCheck, FileText } from "lucide-react";

export const metadata = {
  title: "Online Giving & Kingdom Stewardship | Tithes & Offerings",
  description:
    "Partner with our mission through secure online giving. Give your tithe, general offering, building project seed, or missions support via Paystack or direct wire.",
};

export default async function GivePage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28 space-y-16">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO HEADER                                                */}
      {/* ------------------------------------------------------------- */}
      <Container className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="gold" className="gap-2">
          <Heart className="h-3.5 w-3.5 text-gold fill-gold/20" />
          Kingdom Generosity & Stewardship
        </Badge>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
          Worship God Through Giving
        </h1>
        <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed">
          "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
        </p>
        <p className="text-xs uppercase tracking-widest text-gold/80 font-mono">
          — 2 Corinthians 9:7
        </p>
        <div className="pt-2">
          <Link
            href="/give/statement"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 hover:text-gold hover:border-gold/30 transition-colors"
          >
            <FileText className="h-3.5 w-3.5 text-gold" />
            <span>Need your Annual Charitable Tax Statement? Click here</span>
          </Link>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. MAIN GIVING EXPERIENCE                                     */}
      {/* ------------------------------------------------------------- */}
      <Container size="wide">
        <GivingFlow churchName={churchConfig.name} />
      </Container>
    </div>
  );
}
