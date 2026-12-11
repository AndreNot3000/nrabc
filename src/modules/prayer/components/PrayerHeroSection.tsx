"use client";

import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import { ShieldCheck, HeartHandshake, Sparkles, Lock, ArrowDown } from "lucide-react";

export function PrayerHeroSection() {
  const scrollToForm = () => {
    const el = document.getElementById("prayer-form-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPraiseWall = () => {
    const el = document.getElementById("praise-wall-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#090A0F] via-[#12141F] to-[#090A0F] py-20 lg:py-28 border-b border-white/5">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -top-10 right-10 w-80 h-80 bg-rose-500/5 blur-[90px] rounded-full pointer-events-none" />

      <Container size="wide" className="relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-medium tracking-wide">
            <HeartHandshake className="h-4 w-4" />
            <span>Pastoral Care & Continuous Intercessory Altar</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15]">
            We Stand in Faith <br />
            <span className="text-gold italic">With You in Prayer</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            No burden is too heavy to bring before the throne of grace. Whether you need confidential pastoral counsel, dedicated intercession, or want to celebrate an answered breakthrough, our pastoral team is here for you.
          </p>

          {/* Scripture Accent Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-gold/20 max-w-2xl mx-auto text-left shadow-gold-sm">
            <p className="text-sm font-serif italic text-gold/90 leading-relaxed">
              &ldquo;Again I say unto you, that if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven.&rdquo;
            </p>
            <span className="block mt-2 text-xs font-mono uppercase tracking-widest text-slate-400">
              — Matthew 18:19 (KJV)
            </span>
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              variant="gold"
              size="lg"
              onClick={scrollToForm}
              className="gap-2 shadow-gold text-black font-semibold"
            >
              <HeartHandshake className="h-5 w-5" />
              Submit Prayer Request
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={scrollToPraiseWall}
              className="gap-2 border-white/20 text-white hover:border-gold hover:text-gold"
            >
              <Sparkles className="h-5 w-5 text-gold" />
              Explore Praise Wall
            </Button>
          </div>

          {/* Pillars of Prayer Care */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-left">
            <div className="p-5 rounded-2xl bg-[#12141F]/60 border border-white/5 space-y-2">
              <div className="h-10 w-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-white">
                100% Confidential
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Choose Pastoral Team Only to ensure your petitions are strictly guarded between you and ordained pastoral leadership.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12141F]/60 border border-white/5 space-y-2">
              <div className="h-10 w-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-white">
                Intercessory Altar
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Vetted, consecrated prayer ministers lift petitions daily in morning devotions and midnight intercession vigils.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12141F]/60 border border-white/5 space-y-2">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-white">
                Answered Testimonies
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Celebrate breakthroughs, miraculous healings, and restored families on the church-wide public praise wall.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
