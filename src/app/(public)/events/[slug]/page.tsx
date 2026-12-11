import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { getEventBySlug } from "@/modules/events/services/event.service";
import { EventCapacityBar } from "@/modules/events/components/EventCapacityBar";
import { EventScheduleTimeline } from "@/modules/events/components/EventScheduleTimeline";
import { EventSpeakerCard } from "@/modules/events/components/EventSpeakerCard";
import { EventTicketTiersSection } from "@/modules/events/components/EventTicketTiersSection";
import {
  Calendar,
  Clock,
  MapPin,
  Baby,
  ArrowLeft,
  Ticket,
  ShieldCheck,
  QrCode,
  Users,
  Compass,
  PhoneCall,
  Share2,
} from "lucide-react";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return { title: "Gathering Not Found | New Revelation Assembly" };
  }

  return {
    title: `${event.title} | New Revelation Assembly`,
    description:
      event.theme ||
      event.description ||
      `Join us for ${event.title} at New Revelation Assembly.`,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24 space-y-16">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP NAVIGATION / BREADCRUMB                                */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <div className="flex items-center justify-between">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Gatherings</span>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="gold" className="text-[10px] tracking-wider uppercase">
              {event.category.replace(/_/g, " ")}
            </Badge>
            {event.hasChildCare && (
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 text-[10px] gap-1">
                <Baby className="h-3 w-3" /> Child Care
              </Badge>
            )}
          </div>
        </div>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. HERO TITLE & THEME BANNER                                  */}
      {/* ------------------------------------------------------------- */}
      <section className="relative">
        <Container className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-gold/15 via-white/[0.03] to-transparent p-8 sm:p-12 space-y-6">
            {event.theme && (
              <div className="inline-block px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-semibold tracking-wide">
                Convention Theme: &ldquo;{event.theme}&rdquo;
              </div>
            )}

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.2]">
              {event.title}
            </h1>

            {/* Quick Meta Pills */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
                <Calendar className="h-4 w-4 text-gold shrink-0" />
                <span>{event.dateFormatted}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
                <Clock className="h-4 w-4 text-gold shrink-0" />
                <span>{event.timeString}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
                <MapPin className="h-4 w-4 text-gold shrink-0" />
                <span>{event.venue}</span>
              </div>
            </div>

            {/* Capacity Status Bar */}
            <div className="pt-4 max-w-xl">
              <EventCapacityBar
                capacity={event.capacity}
                registeredCount={event.registeredCount}
                seatsRemaining={event.seatsRemaining}
                percentFilled={event.percentFilled}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. MAIN CONTENT: DETAILS, SCHEDULE, SPEAKERS, TIERS           */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Column (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            {/* About the Gathering */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-white">
                About This Gathering
              </h2>
              <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line font-light">
                {event.description}
              </div>
            </div>

            {/* Event Schedule Timeline */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold text-white">
                  Program Itinerary & Sessions
                </h2>
                <p className="text-xs text-slate-400">
                  Select a day to view keynote messages, roundtables, and impartation services.
                </p>
              </div>
              <EventScheduleTimeline schedule={event.schedule} />
            </div>

            {/* Keynote & Guest Ministers */}
            {event.speakers && event.speakers.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-bold text-white">
                    Ministers & Keynote Speakers
                  </h2>
                  <p className="text-xs text-slate-400">
                    Servants of God carrying the apostolic mantle for this conference.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {event.speakers.map((spk, idx) => (
                    <EventSpeakerCard key={idx} speaker={spk} />
                  ))}
                </div>
              </div>
            )}

            {/* Delegate Tiers & Passes */}
            <div id="passes" className="pt-6 border-t border-white/5">
              <EventTicketTiersSection tiers={event.tiers} eventSlug={event.slug} />
            </div>
          </div>

          {/* Sidebar Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Quick Action Card */}
            <Card variant="glass-gold" className="p-6 border-gold/40 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold block">
                  FAST-TRACK ADMISSION
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  Reserve Your Seat
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Free and VIP passes include instant digital QR passes sent to your email.
                  Present at the Sanctuary entrance for seamless touchless scan.
                </p>
              </div>

              <a href="#passes" className="block">
                <Button variant="gold" size="default" className="w-full gap-2">
                  <Ticket className="h-4 w-4" />
                  <span>Choose Pass Tier</span>
                </Button>
              </a>

              <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <QrCode className="h-4 w-4 text-gold shrink-0" />
                  <span>Encrypted QR check-in code</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                  <span>Admittance guaranteed upon RSVP</span>
                </div>
                {event.hasChildCare && (
                  <div className="flex items-center gap-2">
                    <Baby className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Sunday School child care available</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Venue & Logistics */}
            <Card variant="glass" className="p-6 border-white/10 space-y-4">
              <h4 className="font-serif text-base font-bold text-white flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                <span>Venue & Access</span>
              </h4>

              <div className="space-y-2 text-xs text-slate-300">
                <p className="font-medium text-white">{event.venue}</p>
                {event.address && (
                  <p className="text-slate-400 leading-relaxed">{event.address}</p>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5 text-[11px] text-slate-400">
                <p>• Secured parking available within the campus gates</p>
                <p>• Wheelchair accessible sanctuary ramps and seating</p>
                <p>• Doors open 45 minutes prior to scheduled start time</p>
              </div>
            </Card>

            {/* Support / Inquiries */}
            <Card variant="glass" className="p-6 border-white/10 space-y-3">
              <h4 className="font-serif text-base font-bold text-white flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-gold" />
                <span>Delegate Assistance</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Need group registration for your fellowship, ministry delegations, or special accessibility support?
              </p>
              <div className="pt-2">
                <Link href="/contact">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Contact Protocol Team
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
