import * as React from "react";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { ChurchProfileForm } from "@/modules/core/components/ChurchProfileForm";
import { Badge } from "@/shared/components/Badge";
import Link from "next/link";
import { ArrowLeft, Settings2 } from "lucide-react";

export const metadata = {
  title: "Church Settings & Profile | Staff Administration",
};

export default async function AdminSettingsPage() {
  const config = await getChurchProfile();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Admin Overview</span>
            </Link>
            <span className="text-white/20">|</span>
            <Badge variant="gold" className="text-[10px]">Central Configuration</Badge>
          </div>
          <h1 className="font-serif text-3xl font-bold text-white flex items-center gap-3">
            <Settings2 className="h-7 w-7 text-gold" />
            Church Profile & Schedule Settings
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure your official church branding, weekly service times, contact channels, and live broadcast links.
          </p>
        </div>
      </div>

      {/* The Interactive Settings Editor */}
      <ChurchProfileForm initialConfig={config} />
    </div>
  );
}
