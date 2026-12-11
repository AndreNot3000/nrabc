import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Button } from "@/shared/components/Button";
import { Card } from "@/shared/components/Card";
import { getRegistrationByPassToken } from "@/modules/events/services/event-registration.service";
import { DigitalPassCard } from "@/modules/events/components/DigitalPassCard";
import {
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Mail,
  ShieldCheck,
} from "lucide-react";

interface EventPassPageProps {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({
  params,
}: EventPassPageProps): Promise<Metadata> {
  const { token } = await params;
  const pass = await getRegistrationByPassToken(token);

  if (!pass) {
    return { title: "Digital Pass | New Revelation Assembly" };
  }

  return {
    title: `Digital Entrance Pass - ${pass.eventTitle} | ${pass.attendeeName}`,
    description: `Official digital conference credential for ${pass.attendeeName} (${pass.ticketReference}). Present at door for quick QR scan.`,
  };
}

export default async function EventPassPage({ params }: EventPassPageProps) {
  const { token } = await params;
  const pass = await getRegistrationByPassToken(token);

  if (!pass) {
    return (
      <div className="py-24">
        <Container className="max-w-md mx-auto text-center space-y-6">
          <div className="h-16 w-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
            <AlertTriangle className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-white">
              Pass Not Found or Tampered
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              We could not verify the cryptographic signature for this digital pass.
              The pass token may be corrupted, expired, or modified.
            </p>
          </div>

          <div className="pt-2">
            <Link href="/events">
              <Button variant="gold" size="sm" className="gap-2">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Gatherings</span>
              </Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24 space-y-8">
      {/* Success Notification Alert */}
      <Container className="max-w-xl mx-auto print:hidden">
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-xs text-emerald-300">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <div className="space-y-0.5">
            <p className="font-semibold text-white">
              Registration Confirmed! Your Pass is Ready.
            </p>
            <p className="text-[11px] text-emerald-300/90 font-light">
              We&apos;ve reserved your seat. Bookmark this page or screenshot this pass
              on your phone for swift door check-in.
            </p>
          </div>
        </div>
      </Container>

      {/* Main Digital Pass Card */}
      <Container>
        <DigitalPassCard pass={pass} />
      </Container>
    </div>
  );
}
