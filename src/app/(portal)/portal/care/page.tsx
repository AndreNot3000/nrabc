import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { CareConsoleView } from "@/modules/care/components/CareConsoleView";
import {
  getCareDashboardMetrics,
  getCareCases,
  getCareMinisters,
} from "@/modules/care/services/care.service";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { ArrowLeft, HeartHandshake, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Pastoral Care Team Console & Visitation Tracker | Member Sanctuary",
  description:
    "Confidential pastoral care command center: hospital bedside visits, bereavement grief support, marital counseling, and minister assignments at New Revelation Assembly.",
};

export const dynamic = "force-dynamic";

export default async function PastoralCarePage() {
  const sessionUser = await getSessionUser();
  const [metrics, cases, ministers] = await Promise.all([
    getCareDashboardMetrics(),
    getCareCases(),
    getCareMinisters(),
  ]);

  return (
    <div className="py-12 md:py-16 space-y-8">
      <Container size="wide">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between pb-6 border-b border-white/5">
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Member Sanctuary</span>
          </Link>

          <div className="flex items-center gap-2">
            {!sessionUser && (
              <Badge variant="outline" className="border-amber-500/30 text-amber-400 text-[10px]">
                Pastoral Preview Mode
              </Badge>
            )}
            <Badge variant="gold" className="text-[10px] tracking-widest uppercase gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5" />
              PASTORAL CARE WORKFLOW
            </Badge>
          </div>
        </div>
      </Container>

      {/* Main Console View */}
      <Container size="wide">
        <CareConsoleView
          initialCases={cases}
          initialMinisters={ministers}
          initialMetrics={metrics}
        />
      </Container>
    </div>
  );
}
