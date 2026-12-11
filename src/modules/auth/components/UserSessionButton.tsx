"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutUserAction } from "../actions/auth.actions";
import { AuthUser } from "../services/session.service";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import { LogOut, User as UserIcon, Shield, Sparkles } from "lucide-react";

interface UserSessionButtonProps {
  user: AuthUser | null;
}

export function UserSessionButton({ user }: UserSessionButtonProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logoutUserAction();
    router.push("/login");
    router.refresh();
  };

  if (!user) {
    return (
      <Link href="/login">
        <Button variant="secondary" size="sm" className="gap-2 text-xs">
          <UserIcon className="h-3.5 w-3.5 text-gold" />
          <span>Sign In</span>
        </Button>
      </Link>
    );
  }

  const roleLabels: Record<string, string> = {
    SUPER_ADMIN: "Overseer / Admin",
    PASTOR: "Pastor",
    FINANCE_OFFICER: "Finance Officer",
    MINISTRY_LEADER: "Ministry Leader",
    VOLUNTEER: "Volunteer",
    MEMBER: "Member",
    VISITOR: "Guest",
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2.5 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5">
        <div className="h-7 w-7 rounded-lg bg-gold/15 text-gold border border-gold/30 flex items-center justify-center font-bold text-xs uppercase">
          {user.firstName[0]}
          {user.lastName[0]}
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-xs font-semibold text-white leading-tight">
            {user.firstName} {user.lastName}
          </p>
          <span className="text-[10px] text-gold/80 uppercase font-mono block">
            {roleLabels[user.role] || user.role}
          </span>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isLoggingOut}
        onClick={handleLogout}
        className="gap-1.5 text-xs h-9 px-3 hover:border-red-500/40 hover:text-red-400"
      >
        <LogOut className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Sign Out</span>
      </Button>
    </div>
  );
}
