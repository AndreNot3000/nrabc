import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { MobileQrScannerView } from "@/modules/events/components/scanner/MobileQrScannerView";
import { ArrowLeft, ShieldCheck, QrCode } from "lucide-react";

export const metadata: Metadata = {
  title: "Door Greeter & Usher QR Scanner | Member Sanctuary",
  description:
    "Mobile QR pass scanner terminal for door greeters, protocol teams, and ushers. Rapid digital admission, duplicate scan protection, and live attendance metrics.",
};

export default function PortalScannerPage() {
  return (
    <div className="py-12 md:py-20 space-y-10">
      <Container>
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between pb-6 border-b border-white/5">
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Member Sanctuary</span>
          </Link>

          <Badge variant="gold" className="text-[10px] tracking-widest uppercase">
            USHERING & PROTOCOL
          </Badge>
        </div>
      </Container>

      {/* Main Scanner Section */}
      <Container>
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Entrance Pass Scanner
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Scan delegate digital QR passes or lookup attendee credentials by name
              or ticket reference.
            </p>
          </div>

          <MobileQrScannerView />
        </div>
      </Container>
    </div>
  );
}
