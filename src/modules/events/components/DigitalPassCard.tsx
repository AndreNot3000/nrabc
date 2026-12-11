"use client";

import * as React from "react";
import Link from "next/link";
import { EventRegistrationRecord } from "../types/event-registration.types";
import { QrCodeRenderer } from "@/shared/components/QrCodeRenderer";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Calendar,
  Clock,
  MapPin,
  Printer,
  Copy,
  Check,
  ShieldCheck,
  Baby,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Smartphone,
} from "lucide-react";

interface DigitalPassCardProps {
  pass: EventRegistrationRecord;
}

export function DigitalPassCard({ pass }: DigitalPassCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const isVIP = pass.ticketTier === "VIP_PARTNER";

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      {/* ----------------------------------------------------------- */}
      {/* 1. DIGITAL PASS TICKET CREDENTIAL                           */}
      {/* ----------------------------------------------------------- */}
      <div
        id="digital-pass-printable"
        className="rounded-3xl border border-gold/40 bg-gradient-to-b from-slate-900 via-slate-950 to-black p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden print:border-black print:text-black print:bg-white"
      >
        {/* Subtle Decorative Ecclesiastical Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none print:hidden" />

        {/* Pass Top Banner */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 print:border-slate-300">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono tracking-widest uppercase text-gold font-bold block">
              NEW REVELATION ASSEMBLY
            </span>
            <span className="text-xs text-slate-400 font-sans">
              Official Conference Credential
            </span>
          </div>
          <Badge
            variant={isVIP ? "gold" : "outline"}
            className="text-[10px] tracking-wider uppercase font-mono"
          >
            {pass.ticketTier.replace(/_/g, " ")}
          </Badge>
        </div>

        {/* Gathering Title */}
        <div className="space-y-1">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug print:text-black">
            {pass.eventTitle}
          </h1>
          <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
            <Calendar className="h-3.5 w-3.5 text-gold shrink-0" />
            <span>{pass.eventDateFormatted}</span>
            <span className="text-white/20">•</span>
            <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
            <span>{pass.eventTimeString}</span>
          </div>
        </div>

        {/* Scannable High-Contrast Pure-SVG QR Block */}
        <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-inner print:border print:border-slate-300">
          <QrCodeRenderer
            value={pass.passToken}
            size={190}
            showLogo={true}
          />
          <div className="space-y-0.5">
            <span className="font-mono text-sm font-bold tracking-widest text-slate-900 block">
              {pass.ticketReference}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
              Present for Rapid Door Scan
            </span>
          </div>
        </div>

        {/* Attendee Details & Gate Access Grid */}
        <div className="grid grid-cols-2 gap-4 text-xs bg-white/[0.03] border border-white/5 rounded-2xl p-4 print:bg-slate-50 print:border-slate-200">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              DELEGATE NAME
            </span>
            <span className="font-semibold text-white print:text-black text-sm">
              {pass.attendeeName}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              PASS STATUS
            </span>
            <span className="font-semibold text-emerald-400 print:text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              {pass.checkedIn ? "Checked In" : "Valid Admittance"}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              GATE ENTRANCE
            </span>
            <span className="font-medium text-slate-200 print:text-slate-800">
              {pass.gateAssignment}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              SEATING AREA
            </span>
            <span className="font-medium text-slate-200 print:text-slate-800">
              {pass.seatZone || "General Sanctuary Floor"}
            </span>
          </div>
        </div>

        {/* Child Care Badge (if enrolled) */}
        {pass.hasChildCare && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300">
            <div className="flex items-center gap-2">
              <Baby className="h-4 w-4 shrink-0" />
              <span>
                Sunday School Child Care: <strong>{pass.childCareCount} Child(ren)</strong>
              </span>
            </div>
            <span className="font-mono text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded">
              SEC-ACTIVE
            </span>
          </div>
        )}

        {/* Venue Location Chip */}
        <div className="flex items-start gap-2 text-[11px] text-slate-400 border-t border-white/5 pt-3">
          <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
          <div>
            <span className="font-medium text-slate-300">{pass.eventVenue}</span>
            {pass.eventAddress && <span className="block">{pass.eventAddress}</span>}
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------------- */}
      {/* 2. USER ACTION CONTROLS (HIDDEN IN PRINT)                   */}
      {/* ----------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row items-center gap-3 print:hidden">
        <Button
          onClick={handlePrint}
          variant="gold"
          size="default"
          className="w-full sm:w-auto flex-1 gap-2 text-xs"
        >
          <Printer className="h-4 w-4" />
          <span>Print Pass / Save PDF</span>
        </Button>

        <Button
          onClick={handleCopyLink}
          variant="outline"
          size="default"
          className="w-full sm:w-auto flex-1 gap-2 text-xs"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              <span className="text-emerald-400">Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy Digital Pass Link</span>
            </>
          )}
        </Button>
      </div>

      {/* Return Links & Portal Anchor */}
      <div className="flex items-center justify-between text-xs text-slate-400 print:hidden pt-2 border-t border-white/5">
        <Link
          href={`/events/${pass.eventSlug}`}
          className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Event Details</span>
        </Link>
        <Link
          href="/portal"
          className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
        >
          <span>View in Member Portal</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
