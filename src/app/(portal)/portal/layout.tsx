import * as React from "react";
import Link from "next/link";
import { ArrowLeft, User, Heart, Calendar, Bookmark, Shield, Home, Users, FileText, BookOpen } from "lucide-react";
import { getSessionUser } from "@/modules/auth/services/session.service";
import { UserSessionButton } from "@/modules/auth/components/UserSessionButton";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  const initials = user
    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    : "JD";
  const displayName = user ? `${user.firstName} ${user.lastName}` : "John Doe";
  const userRole = user ? user.role : "MEMBER";

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col">
      {/* Portal Top Bar */}
      <header className="border-b border-white/5 bg-[#090A0F] sticky top-0 z-40 backdrop-blur-md">
        <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Church Website</span>
            </Link>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-2">
              <span className="font-serif text-sm font-semibold tracking-wider text-gold">
                MEMBER SANCTUARY
              </span>
            </div>
          </div>

          {/* Navigation Pill Links */}
          <nav className="flex items-center gap-1 text-xs">
            <Link
              href="/portal"
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5"
            >
              <Home className="h-3.5 w-3.5 text-gold" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/portal/profile"
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5"
            >
              <Users className="h-3.5 w-3.5 text-gold" />
              <span>Profile & Household</span>
            </Link>
            <Link
              href="/portal/notes"
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="h-3.5 w-3.5 text-gold" />
              <span>Spiritual Notes</span>
            </Link>
            <Link
              href="/give/statement"
              className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5 hidden md:flex"
            >
              <FileText className="h-3.5 w-3.5 text-gold" />
              <span>Giving Statement</span>
            </Link>
          </nav>

          {/* User Session */}
          <div className="flex items-center gap-3">
            <UserSessionButton user={user} />
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
