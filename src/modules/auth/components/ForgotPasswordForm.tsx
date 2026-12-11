"use client";

import * as React from "react";
import Link from "next/link";
import { forgotPasswordAction } from "../actions/auth.actions";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import { Mail, KeyRound, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";

export function ForgotPasswordForm() {
  const [email, setEmail] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const res = await forgotPasswordAction({ email });
    setIsLoading(false);

    if (!res.success) {
      setError(res.message);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <Card variant="glass-gold" className="p-8 sm:p-12 border-gold/30 max-w-md mx-auto space-y-6 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-2">
        <Badge variant="gold" className="gap-1.5 text-xs">
          <KeyRound className="h-3 w-3 text-gold" /> Account Recovery
        </Badge>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Reset Your Password
        </h1>
        <p className="text-xs text-slate-300">
          Enter your registered email address to receive secure instructions to recover your sanctuary access.
        </p>
      </div>

      {submitted ? (
        <div className="p-6 rounded-2xl bg-black/40 border border-white/10 text-center space-y-4 animate-fade-in">
          <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-base font-bold text-white">Recovery Link Dispatched</h3>
            <p className="text-xs text-slate-300">
              We have dispatched a secure password reset link to <strong className="text-white">{email}</strong>. Please check your inbox and spam folders.
            </p>
          </div>
          <div className="pt-2">
            <Link href="/login">
              <Button variant="outline" size="sm" className="w-full text-xs">
                Return to Sign In
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
              Registered Email Address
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

          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={isLoading}
            isLoading={isLoading}
            className="w-full text-sm font-semibold pt-3 pb-3"
          >
            Send Password Reset Link
          </Button>

          <div className="pt-2 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}
    </Card>
  );
}
