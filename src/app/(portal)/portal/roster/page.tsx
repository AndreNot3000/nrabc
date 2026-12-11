import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { DepartmentRosterConsole } from "@/modules/ministries/components/DepartmentRosterConsole";
import {
  getVolunteerShiftAssignments,
  getSchedulingConflicts,
  getDepartments,
  getServiceSlots,
  getVolunteers,
} from "@/modules/ministries/services/ministry.service";
import { ArrowLeft, Users, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Department Duty Rosters & Volunteer Scheduling | Member Sanctuary",
  description:
    "Live department duty rosters, service shift coordination, and automated conflict detection for Ushers, Choir, Media, Greeters, Technical, and Sunday School at New Revelation Assembly.",
};

export const dynamic = "force-dynamic";

export default async function VolunteerRosterPage() {
  const [assignments, conflicts, departments, slots, volunteers] = await Promise.all([
    getVolunteerShiftAssignments(),
    getSchedulingConflicts(),
    getDepartments(),
    getServiceSlots(),
    getVolunteers(),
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

          <Badge variant="gold" className="text-[10px] tracking-widest uppercase gap-1.5">
            <Users className="h-3.5 w-3.5" />
            MINISTRY ROSTERS & SCHEDULING
          </Badge>
        </div>
      </Container>

      {/* Main Console View */}
      <Container size="wide">
        <DepartmentRosterConsole
          initialAssignments={assignments}
          initialConflicts={conflicts}
          departments={departments}
          slots={slots}
          volunteers={volunteers}
        />
      </Container>
    </div>
  );
}
