"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { loginUserAction } from "../actions/auth.actions";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  KeyRound,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface LoginFormProps {
  churchName?: string;
}

export function LoginForm({ churchName = "New Revelation Assembly" }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl");

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  // Quick 1-click demo account filler for easy testing
  const setDemoAccount = (demoEmail: string, roleName: string) => {
    setEmail(demoEmail);
    setPassword("Password123!");
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const res = await loginUserAction({
      email,
      password,
      rememberMe,
    });

    setIsLoading(false);

    if (!res.success) {
      setErrorMessage(res.message);
    } else {
      setSuccessMessage(res.message);
      const target = returnUrl || res.redirectTo || "/portal";
      setTimeout(() => {
        router.push(target);
        router.refresh();
      }, 700);
    }
  };

  return (
    <Card variant="glass-gold" className="p-8 sm:p-12 border-gold/30 max-w-md mx-auto space-y-8 relative overflow-hidden">
      {/* Background ambient gold sheen */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-2">
        <Badge variant="gold" className="gap-1.5 text-xs">
          <KeyRound className="h-3 w-3 text-gold" /> Member & Staff Gateway
        </Badge>
        <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
          Sign In to Your Sanctuary
        </h1>
        <p className="text-xs text-slate-300">
          Access your personal spiritual dashboard, event passes, giving history, and ministry roster at {churchName}.
        </p>
      </div>

      {/* Quick Testing Demo Accounts */}
      <div className="space-y-2 p-3.5 rounded-2xl bg-black/40 border border-white/5">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-semibold text-gold flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Quick Demo Accounts (1-Click Fill)
          </span>
          <span className="text-[10px] text-slate-500">Pass: Password123!</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setDemoAccount("admin@nrabc.org", "Super Admin")}
            className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 hover:text-gold border border-white/5 transition-all truncate text-slate-300"
          >
            🛡️ <strong>Admin</strong>
          </button>
          <button
            type="button"
            onClick={() => setDemoAccount("pastor@nrabc.org", "Pastor")}
            className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 hover:text-gold border border-white/5 transition-all truncate text-slate-300"
          >
            📖 <strong>Pastor</strong>
          </button>
          <button
            type="button"
            onClick={() => setDemoAccount("finance@nrabc.org", "Finance")}
            className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 hover:text-gold border border-white/5 transition-all truncate text-slate-300"
          >
            💳 <strong>Finance</strong>
          </button>
          <button
            type="button"
            onClick={() => setDemoAccount("member@nrabc.org", "Member")}
            className="text-[11px] text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-gold/15 hover:text-gold border border-white/5 transition-all truncate text-slate-300"
          >
            🕊️ <strong>Member</strong>
          </button>
        </div>
      </div>

      {/* Alerts */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2.5 animate-fade-in">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-start gap-2.5 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{successMessage} Loading your sanctuary...</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. member@nrabc.org"
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-[11px] text-gold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-mono"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-white/20 text-gold focus:ring-gold accent-[#D4AF37]"
            />
            <span>Keep me signed in for 14 days</span>
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isLoading}
          isLoading={isLoading}
          className="w-full gap-2 text-sm font-semibold pt-3 pb-3"
        >
          <span>Sign In</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {/* Footer Registration Link */}
      <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
        <span>Not registered yet? </span>
        <Link href="/register" className="text-gold font-semibold hover:underline">
          Create Member Profile
        </Link>
      </div>
    </Card>
  );
}
