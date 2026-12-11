import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { getEventBySlug } from "@/modules/events/services/event.service";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { EventRegistrationForm } from "@/modules/events/components/EventRegistrationForm";
import { RegistrationTier } from "@/modules/events/types/event-registration.types";
import { ArrowLeft, Calendar, Clock, MapPin, ShieldCheck } from "lucide-react";

interface EventRegisterPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}

export async function generateMetadata({
  params,
}: EventRegisterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return { title: "Register for Gathering | New Revelation Assembly" };
  }

  return {
    title: `Register for ${event.title} | Pass Reservation`,
    description: `Reserve your conference or delegate pass for ${event.title}. Fast guest registration and 1-click member check-in.`,
  };
}

export default async function EventRegisterPage({
  params,
  searchParams,
}: EventRegisterPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const [event, sessionUser] = await Promise.all([
    getEventBySlug(slug),
    getSessionUser(),
  ]);

  if (!event) {
    notFound();
  }

  const requestedTier = resolvedSearchParams.tier as RegistrationTier | undefined;

  return (
    <div className="py-16 md:py-24 space-y-12">
      {/* Top Breadcrumb */}
      <Container>
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-gold transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Gathering Details</span>
        </Link>
      </Container>

      {/* Mini Event Header Banner */}
      <Container>
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="gold" className="text-[10px] uppercase">
              {event.category.replace(/_/g, " ")}
            </Badge>
            <span className="text-xs text-slate-400 font-mono">
              {event.seatsRemaining} seats remaining
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
            {event.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>{event.dateFormatted}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>{event.timeString}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>{event.venue}</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Main Registration Form */}
      <Container>
        <div className="max-w-3xl mx-auto">
          <EventRegistrationForm
            event={event}
            initialTier={requestedTier}
            currentUser={
              sessionUser
                ? {
                    name: `${sessionUser.firstName} ${sessionUser.lastName}`.trim(),
                    email: sessionUser.email,
                  }
                : null
            }
          />
        </div>
      </Container>
    </div>
  );
}
