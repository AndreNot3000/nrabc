import * as React from "react";
import Link from "next/link";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { getMemberProfile } from "@/modules/member/services/member-profile.service";
import { ProfileEditForm } from "@/modules/member/components/ProfileEditForm";
import { FamilyManagementCard } from "@/modules/member/components/FamilyManagementCard";
import { ArrowLeft, User, Users, ShieldCheck, Heart } from "lucide-react";
import { Badge } from "@/shared/components/Badge";

export const metadata = {
  title: "My Profile & Household | Member Sanctuary",
  description: "Manage your personal information, spiritual milestones, and linked family household.",
};

export default async function MemberProfilePage() {
  const sessionUser = await getSessionUser();
  const userId = sessionUser ? sessionUser.id : "usr-member-01";
  const profile = await getMemberProfile(userId);

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center text-slate-400">
        Profile could not be loaded. Please sign in again.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Top Breadcrumb & Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portal Sanctuary</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
              My Profile & Household
            </h1>
            <Badge variant="gold" className="text-xs">
              Verified Member
            </Badge>
          </div>
          <p className="text-sm text-slate-300">
            Keep your family details, contact info, and Sunday School child check-in anchors up to date.
          </p>
        </div>

        {/* Member Identity Card Pill */}
        <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 px-4 py-3 rounded-2xl shrink-0">
          <div className="h-10 w-10 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center font-bold text-gold">
            {profile.firstName[0]}
            {profile.lastName[0]}
          </div>
          <div className="text-xs">
            <span className="font-semibold text-white block">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="text-slate-400 font-mono text-[11px]">{profile.email}</span>
          </div>
        </div>
      </div>

      {/* 1. HOUSEHOLD & FAMILY UNIT SECTION */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gold" />
          <h2 className="font-serif text-lg font-bold text-white">
            1. Household & Family Unit
          </h2>
        </div>
        <FamilyManagementCard
          initialFamily={profile.family || null}
          defaultLastName={profile.lastName}
        />
      </section>

      {/* 2. PERSONAL CONTACT & SPIRITUAL MILESTONES SECTION */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-gold" />
          <h2 className="font-serif text-lg font-bold text-white">
            2. Personal Details & Spiritual Milestones
          </h2>
        </div>
        <ProfileEditForm initialProfile={profile} />
      </section>
    </div>
  );
}
