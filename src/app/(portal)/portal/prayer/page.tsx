import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { MemberPrayerTracker } from "@/modules/prayer/components/MemberPrayerTracker";
import { getMemberPrayerRequests } from "@/modules/prayer/services/prayer.service";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { ArrowLeft, HeartHandshake, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "My Prayer Journal & Intercessory Ledger | Member Sanctuary",
  description:
    "Confidential member prayer ledger, intercessory tracking, pastoral follow-up notes, and praise testimonies at New Revelation Assembly.",
};

export const dynamic = "force-dynamic";

export default async function PortalPrayerPage() {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";
  const userRole = sessionUser ? sessionUser.role : "MEMBER";

  const memberPrayers = await getMemberPrayerRequests(userId, userRole);

  const currentUser = sessionUser
    ? {
        name: `${sessionUser.firstName} ${sessionUser.lastName}`,
        email: sessionUser.email,
      }
    : {
        name: "Brother Adewale Adeleke",
        email: "adewale@nrabc.org",
        phone: "+234 802 345 6789",
      };

  return (
    <div className="py-12 md:py-16 space-y-8">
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
            <HeartHandshake className="h-3.5 w-3.5" />
            PASTORAL INTERCESSION
          </Badge>
        </div>
      </Container>

      {/* Main Prayer Journal Section */}
      <Container>
        <MemberPrayerTracker
          initialPrayers={memberPrayers}
          currentUser={currentUser}
        />
      </Container>
    </div>
  );
}
