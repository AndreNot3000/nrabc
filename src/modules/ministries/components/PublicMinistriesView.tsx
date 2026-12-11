"use client";

import * as React from "react";
import Link from "next/link";
import { DepartmentMeta } from "../types/ministry.types";
import { DepartmentDirectoryCard } from "./DepartmentDirectoryCard";
import { VolunteerJoinModal } from "./VolunteerJoinModal";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Users, Sparkles, HeartHandshake, ShieldCheck, ArrowRight } from "lucide-react";

interface PublicMinistriesViewProps {
  departments: DepartmentMeta[];
}

export function PublicMinistriesView({ departments }: PublicMinistriesViewProps) {
  const [selectedDept, setSelectedDept] = React.useState<DepartmentMeta | null>(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = React.useState(false);

  const handleOpenJoin = (dept?: DepartmentMeta) => {
    setSelectedDept(dept || null);
    setIsJoinModalOpen(true);
  };

  return (
    <div className="py-20 md:py-28 space-y-16">
      <Container className="space-y-12">
        {/* Hero Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gold" className="gap-1.5">
            <HeartHandshake className="h-3.5 w-3.5" />
            Kingdom Service & Community
          </Badge>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Ministries & Service Departments
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
            God has endowed every believer with distinctive grace and talents. Find your spiritual calling, build lifelong friendships, and serve God with excellence.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="gold"
              size="sm"
              onClick={() => handleOpenJoin()}
              className="text-black font-semibold gap-1.5 shadow-gold-sm"
            >
              <Sparkles className="h-4 w-4" />
              Volunteer to Serve
            </Button>

            <Link href="/portal/roster">
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 border-white/20 text-white hover:border-gold hover:text-gold"
              >
                <Users className="h-4 w-4 text-gold" />
                Active Volunteer Roster
              </Button>
            </Link>
          </div>
        </div>

        {/* 7 Department Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <DepartmentDirectoryCard
              key={dept.code}
              department={dept}
              onJoinClick={handleOpenJoin}
            />
          ))}
        </div>

        {/* Volunteer Commitment Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#12141F] via-[#161928] to-[#0D0F17] border border-gold/30 shadow-gold-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <Badge variant="outline" className="border-gold/30 text-gold text-xs">
              First Time Serving?
            </Badge>
            <h3 className="font-serif text-2xl font-bold text-white">
              No Previous Experience Required
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light max-w-xl">
              We provide free hands-on training, sound rigging apprenticeships, and spiritual mentorship for all new volunteers.
            </p>
          </div>

          <Button
            variant="gold"
            size="lg"
            onClick={() => handleOpenJoin()}
            className="text-black font-semibold shrink-0 gap-2 shadow-gold"
          >
            Join a Team Today
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>

      {/* Volunteer Application Modal */}
      <VolunteerJoinModal
        initialDepartment={selectedDept}
        departments={departments}
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}
