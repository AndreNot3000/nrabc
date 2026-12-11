"use client";

import * as React from "react";
import { MemberEventPass } from "../types/portal.types";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { QrCodeRenderer } from "@/shared/components/QrCodeRenderer";
import {
  X,
  QrCode,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Printer,
  Copy,
  Check,
  User,
  Sparkles,
} from "lucide-react";

interface DigitalQrPassModalProps {
  pass: MemberEventPass;
  onClose: () => void;
}

export function DigitalQrPassModal({ pass, onClose }: DigitalQrPassModalProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyRef = () => {
    navigator.clipboard.writeText(pass.ticketRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold/40 bg-[#0C0E17] text-white shadow-gold-md animate-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Top Gold Foil Bar */}
        <div className="h-2 bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-1.5 pt-2">
            <span className="text-[11px] font-mono tracking-widest uppercase text-gold">
              NEW REVELATION ASSEMBLY
            </span>
            <h3 className="font-serif text-2xl font-bold text-white leading-snug">
              {pass.eventTitle}
            </h3>
            {pass.theme && (
              <p className="text-xs text-gold/90 italic">&ldquo;{pass.theme}&rdquo;</p>
            )}
            <div className="pt-2">
              <Badge variant="gold" className="text-xs">
                {pass.ticketTier.replace(/_/g, " ")}
              </Badge>
            </div>
          </div>

          {/* QR Code Graphic Box */}
          <div className="p-6 rounded-2xl bg-white flex flex-col items-center justify-center text-slate-900 shadow-inner">
            <QrCodeRenderer value={pass.ticketRef} size={190} showLogo={true} />

            <div className="text-center mt-3 space-y-0.5">
              <span className="font-mono text-xs font-bold tracking-widest text-slate-800">
                {pass.ticketRef}
              </span>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                Scan at Door for Admittance
              </p>
            </div>
          </div>

          {/* Event Metadata Breakdown */}
          <div className="space-y-2.5 text-xs bg-white/[0.03] border border-white/5 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-gold" /> Attendee
              </span>
              <span className="font-semibold text-white">{pass.attendeeName}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" /> Date
              </span>
              <span className="text-slate-200">{pass.eventDate}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" /> Time
              </span>
              <span className="text-slate-200">{pass.eventTime}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" /> Venue
              </span>
              <span className="text-slate-200 text-right truncate max-w-[200px]">
                {pass.venue}
              </span>
            </div>

            {pass.seatAssignment && (
              <div className="flex items-center justify-between pt-1 border-t border-white/5">
                <span className="text-gold font-medium">Seating</span>
                <span className="text-gold font-semibold">{pass.seatAssignment}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyRef}
              className="flex-1 text-xs gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied Ref
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-gold" />
                  Copy Reference
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="gold"
              size="sm"
              onClick={handlePrint}
              className="flex-1 text-xs gap-1.5 text-black"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Pass
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
