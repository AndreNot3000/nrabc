import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { Quote, ArrowRight, Heart } from "lucide-react";

interface PastorWelcomeProps {
  churchName?: string;
}

export function PastorWelcome({ churchName = "New Revelation Assembly" }: PastorWelcomeProps) {
  return (
    <section className="py-24 border-b border-white/5 relative overflow-hidden bg-gradient-to-b from-[#090A0F] via-[#0E1017] to-[#090A0F]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Portrait & Decorative Framing (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative golden glowing ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-[#D4AF37]/40 via-transparent to-[#8C6D23]/30 blur-md opacity-75" />

              {/* Portrait Container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#12141D] aspect-[4/5] flex flex-col justify-end p-6">
                {/* Subtle artistic background aesthetic */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent" />

                {/* Simulated high-quality editorial silhouette / photo backdrop */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="h-48 w-48 rounded-full border border-gold/40 flex items-center justify-center">
                    <div className="h-32 w-32 rounded-full border border-gold/20" />
                  </div>
                </div>

                {/* Identity Tag at bottom of photo */}
                <div className="relative z-20 space-y-1">
                  <Badge variant="gold" className="text-[10px]">Senior Pastors</Badge>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                    Pastor & Mrs. David Emmanuel
                  </h4>
                  <p className="text-xs text-slate-300">
                    Lead Pastors &bull; {churchName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Message & Welcome Note (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <Badge variant="neutral" className="gap-2">
                <Heart className="h-3 w-3 text-gold fill-gold" />
                A Personal Welcome
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                "There is a Place for You at the Father’s Table."
              </h2>
            </div>

            <div className="relative pl-6 border-l-2 border-gold/40 space-y-4">
              <Quote className="h-8 w-8 text-gold/30 -translate-x-2 -translate-y-2 absolute -top-4 -left-4" />
              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
                Whether you walked in through our doors with a lifetime of faith or carrying questions, doubts, and burdens—you are warmly expected and welcomed here.
              </p>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                At {churchName}, our longing is simple: to make known the boundless grace of Jesus Christ, build a family where no one walks alone, and help you unlock the divine destiny God ordained for your life. We look forward to shaking your hand this Sunday!
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link href="/visit">
                <Button variant="gold" size="lg" className="gap-2">
                  Plan Your Visit This Sunday
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="secondary" size="lg">
                  Read Our Full Story & Beliefs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
