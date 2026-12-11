"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUserAction } from "../actions/auth.actions";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  UserPlus,
  Mail,
  Lock,
  Phone,
  User,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface RegisterFormProps {
  churchName?: string;
}

export function RegisterForm({ churchName = "New Revelation Assembly" }: RegisterFormProps) {
  const router = useRouter();

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [acceptTerms, setAcceptTerms] = React.useState(false);

  const [isLoading, setIsLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string[]>>({});
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const res = await registerUserAction({
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
      acceptTerms,
    });

    setIsLoading(false);

    if (!res.success) {
      if (res.errors) {
        setErrors(res.errors);
      } else {
        setErrors({ general: [res.message] });
      }
    } else {
      setSuccessMessage(res.message);
      setTimeout(() => {
        router.push(res.redirectTo || "/portal");
        router.refresh();
      }, 900);
    }
  };

  return (
    <Card variant="glass-gold" className="p-8 sm:p-12 border-gold/30 max-w-lg mx-auto space-y-8 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-2">
        <Badge variant="gold" className="gap-1.5 text-xs">
          <UserPlus className="h-3 w-3 text-gold" /> Member Community Registration
        </Badge>
        <h1 className="font-serif text-3xl font-bold text-white tracking-tight">
          Join the Church Family
        </h1>
        <p className="text-xs text-slate-300">
          Create your verified profile to connect with ministries, track tithes, and manage your spiritual household at {churchName}.
        </p>
      </div>

      {errors.general && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2.5 animate-fade-in">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errors.general[0]}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 flex items-start gap-2.5 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{successMessage} Establishing your portal...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              First Name *
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. David"
                className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
              />
            </div>
            {errors.firstName && (
              <p className="text-[11px] text-red-400">{errors.firstName[0]}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              Last Name *
            </label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="e.g. Adeleke"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
            {errors.lastName && (
              <p className="text-[11px] text-red-400">{errors.lastName[0]}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. blessings@example.com"
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>
          {errors.email && (
            <p className="text-[11px] text-red-400">{errors.email[0]}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
            Phone Number (For WhatsApp Announcements & Updates)
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 803 123 4567"
              className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              Password * (Min 8)
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none font-mono"
              />
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-400">{errors.password[0]}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              Confirm Password *
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none font-mono"
            />
            {errors.confirmPassword && (
              <p className="text-[11px] text-red-400">{errors.confirmPassword[0]}</p>
            )}
          </div>
        </div>

        {/* Covenant Agreement */}
        <div className="pt-2">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
            <input
              type="checkbox"
              required
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 rounded border-white/20 text-gold focus:ring-gold accent-[#D4AF37]"
            />
            <span className="leading-relaxed">
              I agree to the spiritual community covenant, pastoral confidentiality guidelines, and terms of membership at {churchName}.
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="text-[11px] text-red-400 mt-1">{errors.acceptTerms[0]}</p>
          )}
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
          <span>Complete Membership Registration</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {/* Footer */}
      <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
        <span>Already have an account? </span>
        <Link href="/login" className="text-gold font-semibold hover:underline">
          Sign In
        </Link>
      </div>
    </Card>
  );
}
