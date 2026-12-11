import * as React from "react";
import type { Metadata } from "next";
import { PublicMinistriesView } from "@/modules/ministries/components/PublicMinistriesView";
import { getDepartments } from "@/modules/ministries/services/ministry.service";

export const metadata: Metadata = {
  title: "Ministries & Volunteer Departments | New Revelation Assembly",
  description:
    "Explore service departments at NRABC: Ushers, Choir, Media & Broadcast, Greeters, Technical, Children's Sunday School, and Intercessory Prayer. Discover your calling and apply to serve.",
};

export const dynamic = "force-dynamic";

export default async function MinistriesPage() {
  const departments = await getDepartments();

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 selection:bg-gold/30 selection:text-white">
      <PublicMinistriesView departments={departments} />
    </div>
  );
}
