import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { ChildCheckInConsole } from "@/modules/children/components/ChildCheckInConsole";
import { ArrowLeft, ShieldCheck, Baby } from "lucide-react";

export const metadata: Metadata = {
  title: "Sunday School Child Check-In & Safety Terminal | Member Sanctuary",
  description:
    "Sunday School children's church check-in terminal. Dual-tag wearable security badges, parent claim tickets, allergy alerts, and authorized PIN pickup verification.",
};

export default function SundaySchoolChildrenPage() {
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

          <Badge variant="gold" className="text-[10px] tracking-widest uppercase gap-1.5">
            <Baby className="h-3.5 w-3.5" />
            CHILDREN&apos;S CHURCH
          </Badge>
        </div>
      </Container>

      {/* Main Console Section */}
      <Container>
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Sunday School Safety Terminal
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Dual-tag wearable security badges, allergy tracking, and matching
              parent pickup PIN verification.
            </p>
          </div>

          <ChildCheckInConsole />
        </div>
      </Container>
    </div>
  );
}
