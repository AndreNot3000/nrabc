import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import Link from "next/link";
import { getEvents } from "@/modules/events/services/event.service";
import { EventCard } from "@/modules/events/components/EventCard";
import { EventFilterBar } from "@/modules/events/components/EventFilterBar";
import {
  Calendar,
  Sparkles,
  QrCode,
  ShieldCheck,
  Baby,
  MapPin,
  Clock,
  ArrowRight,
  FilterX,
} from "lucide-react";

export const metadata = {
  title: "Upcoming Gatherings, Conferences & Vigils | New Revelation Assembly",
  description:
    "Discover upcoming faith conventions, couples retreats, prayer vigils, and seminars. Reserve your seats and obtain digital QR entrance passes.",
};

interface EventsPageProps {
  searchParams: Promise<{
    category?: string;
    query?: string;
    timeframe?: string;
  }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const resolvedParams = await searchParams;

  const { events, total, categories } = await getEvents({
    category: resolvedParams.category as any,
    query: resolvedParams.query,
    timeframe: resolvedParams.timeframe as any,
  });

  return (
    <div className="py-20 md:py-28 space-y-16">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO HEADER                                                */}
      {/* ------------------------------------------------------------- */}
      <section>
        <Container className="space-y-6 text-center max-w-4xl mx-auto">
          <Badge variant="gold" className="px-4 py-1.5 text-xs tracking-wider">
            GATHERINGS & CONVENTIONS
          </Badge>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15]">
            Spiritual Encounters, Divine Impartation & Fellowship
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-light">
            Mark your calendar and reserve your place. Experience transformative
            word conventions, midnight prayer vigils, and leadership seminars with
            tamper-evident digital QR admission.
          </p>

          {/* Value Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <QrCode className="h-4 w-4 text-gold" />
              <span>Instant QR Passes</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-2">
              <Baby className="h-4 w-4 text-emerald-400" />
              <span>Complimentary Sunday School</span>
            </div>
            <span className="text-white/20">•</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span>Capacity Guaranteed</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 2. FILTER & SEARCH BAR                                        */}
      {/* ------------------------------------------------------------- */}
      <section>
        <Container>
          <React.Suspense
            fallback={
              <div className="h-20 w-full animate-pulse bg-white/5 rounded-2xl border border-white/5" />
            }
          >
            <EventFilterBar categories={categories} totalResults={total} />
          </React.Suspense>
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 3. EVENTS GRID                                                */}
      {/* ------------------------------------------------------------- */}
      <section>
        <Container>
          {events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-12 sm:p-16 text-center space-y-4 max-w-lg mx-auto">
              <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
                <FilterX className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                No Gatherings Found
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We couldn&apos;t find any events matching your current filters or
                search term. Try selecting &quot;All Gatherings&quot; or clearing your
                search keywords.
              </p>
              <div className="pt-2">
                <Link href="/events">
                  <Button variant="outline" size="sm">
                    Reset All Filters
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* 4. CAMPUS & SANCTUARY LOCATION BANNER                         */}
      {/* ------------------------------------------------------------- */}
      <section>
        <Container>
          <div className="rounded-3xl border border-gold/30 bg-gradient-to-r from-gold/10 via-white/[0.02] to-transparent p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                <MapPin className="h-4 w-4" />
                <span>Sanctuary Dome Campus & Global Streaming</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Visiting Our Campus in Victoria Island, Lagos
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                All campus conferences provide on-site security, designated VIP
                parking, accessible ramps, and mother-and-infant quiet nursing rooms.
                Online live streaming is mirrored for attendees worldwide.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link href="/visit">
                <Button variant="gold" size="sm" className="gap-2">
                  <span>Plan In-Person Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/live">
                <Button variant="outline" size="sm" className="gap-2">
                  <span>Stream Online</span>
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
