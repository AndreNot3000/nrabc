import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Settings2 } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col">
      {/* Admin Top Navigation */}
      <header className="border-b border-white/5 bg-[#090A0F] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Site</span>
          </Link>
          <span className="text-white/20">|</span>
          <Link
            href="/admin"
            className="font-serif text-sm font-semibold tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
          >
            CHURCH STAFF BACKOFFICE
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/admin/settings"
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-gold transition-colors p-2 rounded-lg bg-white/5 border border-white/10"
          >
            <Settings2 className="h-4 w-4 text-gold" />
            <span>Church Settings</span>
          </Link>
          <span className="text-xs text-amber-300/80 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full hidden sm:inline">
            Role: Super Administrator
          </span>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
