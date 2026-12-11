import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { PlanVisitForm } from "@/modules/core/components/PlanVisitForm";
import { VisitFaq } from "@/modules/core/components/VisitFaq";
import {
  Clock,
  MapPin,
  Sparkles,
  Smile,
  ShieldCheck,
  Coffee,
  Navigation,
  Compass,
  CheckCircle2,
  Calendar,
} from "lucide-react";

export const metadata = {
  title: "Plan Your Visit | What to Expect & Guest Pre-Registration",
  description:
    "Planning your first visit to New Revelation Assembly? Discover service times, kids church safety, parking directions, and pre-register for VIP guest parking.",
};

export default async function VisitPage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28 space-y-28">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO SECTION                                               */}
      {/* ------------------------------------------------------------- */}
      <Container className="space-y-8 text-center">
        <div className="space-y-4 max-w-3xl mx-auto">
          <Badge variant="gold" className="gap-2">
            <Compass className="h-3.5 w-3.5 text-gold" />
            First-Time Visitors
          </Badge>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
            We’ve Saved a Seat for You at <span className="text-gold-gradient">{churchConfig.name}</span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Visiting a new church should be inspiring, not overwhelming. Here is everything you need to know to make your first Sunday comfortable and uplifting.
          </p>
        </div>

        {/* 4 Pillars What to Expect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 text-left">
          <Card variant="glass" hoverEffect>
            <CardHeader className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center">
                <Smile className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Warm Greeting</CardTitle>
              <p className="text-xs text-slate-400 leading-relaxed">
                From the parking lot attendants to our front door ushers, you will be met with genuine smiles and clear guidance.
              </p>
            </CardHeader>
          </Card>

          <Card variant="glass" hoverEffect>
            <CardHeader className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Secure Kids Church</CardTitle>
              <p className="text-xs text-slate-400 leading-relaxed">
                Background-checked teachers and matched alphanumeric security tags guarantee your child's safety and joy.
              </p>
            </CardHeader>
          </Card>

          <Card variant="glass" hoverEffect>
            <CardHeader className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Come As You Are</CardTitle>
              <p className="text-xs text-slate-400 leading-relaxed">
                No awkward dress codes or performance expectations. Come dressed in whatever makes you feel dignified and comfortable.
              </p>
            </CardHeader>
          </Card>

          <Card variant="glass" hoverEffect>
            <CardHeader className="space-y-2">
              <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center">
                <Coffee className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">Visitor Lounge</CardTitle>
              <p className="text-xs text-slate-400 leading-relaxed">
                Enjoy complimentary pastries, fresh coffee, and meet our senior pastors in a relaxed environment immediately after service.
              </p>
            </CardHeader>
          </Card>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. PRE-REGISTRATION VIP FORM                                  */}
      {/* ------------------------------------------------------------- */}
      <Container className="max-w-4xl">
        <PlanVisitForm
          serviceTimes={churchConfig.serviceTimes}
          churchAddress={churchConfig.address}
        />
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 3. YOUR SUNDAY JOURNEY (STEP BY STEP)                         */}
      {/* ------------------------------------------------------------- */}
      <section className="border-y border-white/5 bg-[#07080C]/50 py-20">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="gold">Simple Walkthrough</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              What Happens When You Arrive
            </h2>
            <p className="text-slate-400 text-sm">
              From arrival to benediction, here is a breakdown of your morning with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3 text-left">
              <div className="font-mono text-xs text-gold font-bold">01 / ARRIVAL</div>
              <h3 className="font-serif text-lg font-bold text-white">VIP Reserved Parking</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Follow the signs for VIP Guest Parking. Our attendants will hold a spot for you near the main entrance.
              </p>
            </div>

            <div className="space-y-3 text-left">
              <div className="font-mono text-xs text-gold font-bold">02 / WELCOME</div>
              <h3 className="font-serif text-lg font-bold text-white">Guest Desk & Kids Check-in</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stop by the Welcome Desk to receive your guest pack and securely register your children for Sunday School.
              </p>
            </div>

            <div className="space-y-3 text-left">
              <div className="font-mono text-xs text-gold font-bold">03 / WORSHIP</div>
              <h3 className="font-serif text-lg font-bold text-white">Dynamic Sanctuary Service</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our ushers will guide you to comfortable seating. Experience uplifting praise, sincere prayer, and practical biblical preaching.
              </p>
            </div>

            <div className="space-y-3 text-left">
              <div className="font-mono text-xs text-gold font-bold">04 / FELLOWSHIP</div>
              <h3 className="font-serif text-lg font-bold text-white">Pastors Reception</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Spend 10 minutes in the hospitality lounge with light refreshments and receive a personal gift from our pastors.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. LOCATION & DIRECTIONS SECTION                              */}
      {/* ------------------------------------------------------------- */}
      <Container id="directions" className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold">Campus & Transit</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Find Our Sanctuary
          </h2>
          <p className="text-slate-400 text-sm">
            Conveniently situated with secure perimeter parking and accessible entry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Service Details (5 cols) */}
          <Card variant="glass-gold" className="lg:col-span-5 p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-gold font-bold">Worship Campus</span>
                <h3 className="font-serif text-2xl font-bold text-white">{churchConfig.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed flex items-start gap-2 pt-2">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <span>{churchConfig.address || `${churchConfig.city}, ${churchConfig.country}`}</span>
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block">
                  Service Schedules
                </span>
                {churchConfig.serviceTimes.map((st, i) => (
                  <div key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-white/5 last:border-0">
                    <span className="text-white font-medium">{st.day}</span>
                    <span className="text-gold font-mono">{st.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${churchConfig.name} ${churchConfig.address} ${churchConfig.city}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full"
              >
                <Button variant="gold" className="w-full gap-2">
                  <Navigation className="h-4 w-4 fill-black" />
                  Open in Google Maps / Apple Maps
                </Button>
              </a>
            </div>
          </Card>

          {/* Interactive Map Placeholder (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#12141D] min-h-[350px] relative overflow-hidden flex flex-col items-center justify-center p-8 text-center">
            {/* Visual Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
            <div className="absolute inset-0 bg-radial-gradient from-gold/10 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-4 max-w-md">
              <div className="h-16 w-16 rounded-full bg-gold/15 text-gold border border-gold/30 mx-auto flex items-center justify-center shadow-gold-sm">
                <MapPin className="h-8 w-8 text-gold animate-bounce" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-white">Main Worship Sanctuary</h4>
                <p className="text-xs text-slate-400">
                  {churchConfig.address || `${churchConfig.city}, ${churchConfig.country}`}
                </p>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Located near major transit corridors. Secured on-site parking is staffed by church marshals throughout service.
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 5. VISITOR FAQS ACCORDION                                     */}
      {/* ------------------------------------------------------------- */}
      <Container className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="gold">Got Questions?</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm">
            Everything you’ve ever wondered before visiting a new church.
          </p>
        </div>

        <VisitFaq />
      </Container>
    </div>
  );
}
