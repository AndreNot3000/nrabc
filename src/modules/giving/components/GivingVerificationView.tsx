"use client";

import * as React from "react";
import Link from "next/link";
import { verifyGivingPaymentAction, VerificationActionResult } from "../actions/giving.actions";
import { SUPPORTED_CURRENCIES } from "../constants/giving.constants";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  Printer,
  ArrowRight,
  ShieldCheck,
  Heart,
  Sparkles,
  ExternalLink,
  RotateCcw,
} from "lucide-react";

interface GivingVerificationViewProps {
  reference?: string;
  simulation?: boolean;
}

export function GivingVerificationView({
  reference,
  simulation,
}: GivingVerificationViewProps) {
  const [loading, setLoading] = React.useState(true);
  const [result, setResult] = React.useState<VerificationActionResult | null>(null);

  React.useEffect(() => {
    let isMounted = true;

    async function verify() {
      if (!reference) {
        setResult({
          success: false,
          message: "No transaction reference provided in URL query.",
          status: "FAILED",
          reference: "",
          amount: 0,
          currency: "NGN",
        });
        setLoading(false);
        return;
      }

      try {
        const res = await verifyGivingPaymentAction(reference);
        if (isMounted) {
          setResult(res);
          setLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          setResult({
            success: false,
            message: err?.message || "Verification request failed unexpectedly.",
            status: "FAILED",
            reference: reference || "",
            amount: 0,
            currency: "NGN",
          });
          setLoading(false);
        }
      }
    }

    verify();

    return () => {
      isMounted = false;
    };
  }, [reference]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const currencySymbol =
    result && result.currency && SUPPORTED_CURRENCIES[result.currency]
      ? SUPPORTED_CURRENCIES[result.currency].symbol
      : "₦";

  // 1. Loading State
  if (loading) {
    return (
      <Card variant="glass-gold" className="p-12 text-center max-w-lg mx-auto space-y-6">
        <div className="h-16 w-16 rounded-full bg-gold/15 text-gold border border-gold/30 mx-auto flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gold" />
        </div>
        <div className="space-y-2">
          <Badge variant="gold">Paystack Verification</Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Verifying Transaction...
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Confirming your payment authorization with the secure gateway. Please do not close this window.
          </p>
        </div>
        {reference && (
          <p className="text-[11px] font-mono text-slate-400 bg-black/40 p-2 rounded-lg">
            Ref: {reference}
          </p>
        )}
      </Card>
    );
  }

  // 2. Successful Payment State
  if (result?.success && result.status === "SUCCESSFUL") {
    return (
      <div className="max-w-xl mx-auto space-y-6">
        {result.isSimulation && (
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="h-4 w-4" /> Sandbox Simulation Mode Active
            </span>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500/20">
              Dev Mode
            </span>
          </div>
        )}

        <Card variant="glass-gold" className="p-6 sm:p-10 border-gold/30 relative overflow-hidden space-y-8">
          <div className="text-center space-y-3">
            <div className="h-16 w-16 rounded-full bg-gold/20 text-gold border border-gold/40 mx-auto flex items-center justify-center shadow-gold-sm">
              <CheckCircle2 className="h-10 w-10 text-gold" />
            </div>
            <Badge variant="gold">Official Digital Receipt</Badge>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Thank You for Giving!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Your covenant offering has been securely processed and recorded into the church treasury audit log.
            </p>
          </div>

          {/* Receipt Breakdown Card */}
          <div className="rounded-2xl bg-[#090A0F] border border-white/10 p-5 sm:p-6 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-slate-400 font-sans uppercase text-[10px] tracking-wider">
                Receipt Number
              </span>
              <span className="text-gold font-bold text-sm tracking-wider">
                {result.receiptNumber}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-slate-400 font-sans">Amount Given</span>
              <span className="text-emerald-400 font-bold text-base">
                {currencySymbol}{Number(result.amount).toLocaleString()} {result.currency}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-slate-400 font-sans">Purpose / Category</span>
              <span className="text-white capitalize">
                {result.category ? result.category.toLowerCase().replace("_", " ") : "Tithe"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-slate-400 font-sans">Donor</span>
              <span className="text-white">
                {result.donorName || "Anonymous Giver"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-slate-400 font-sans">Email Confirmation</span>
              <span className="text-slate-300">
                {result.donorEmail || "Sent to donor"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-slate-400 font-sans">Transaction Reference</span>
              <span className="text-slate-400 text-[11px] select-all">
                {result.reference}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-sans">Date & Time</span>
              <span className="text-slate-300">
                {result.paidAt ? new Date(result.paidAt).toLocaleString() : new Date().toLocaleString()}
              </span>
            </div>
          </div>

          {/* Pastoral Scripture Blessing */}
          <div className="p-4 rounded-xl bg-gold/5 border border-gold/15 text-center space-y-1">
            <p className="font-serif italic text-xs text-gold/90">
              "And God is able to bless you abundantly, so that in all things at all times, having all that you need, you will abound in every good work."
            </p>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">
              — 2 Corinthians 9:8
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handlePrint}
              className="w-full gap-2 text-xs"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF Receipt
            </Button>

            <Link href="/give" className="w-full">
              <Button variant="gold" size="lg" className="w-full gap-2 text-xs">
                <span>Give Again</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  // 3. Failed or Cancelled State
  return (
    <Card variant="glass-gold" className="p-8 sm:p-12 text-center max-w-lg mx-auto space-y-6">
      <div className="h-16 w-16 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 mx-auto flex items-center justify-center">
        <XCircle className="h-10 w-10 text-red-400" />
      </div>

      <div className="space-y-2">
        <Badge variant="danger">Payment Verification Incomplete</Badge>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
          Payment Was Not Completed
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">
          {result?.message || "We could not verify a successful charge for this transaction."}
        </p>
      </div>

      {reference && (
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-[11px] text-slate-400">
          Reference: {reference}
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Link href="/give" className="w-full">
          <Button variant="gold" size="lg" className="w-full gap-2 text-xs">
            <RotateCcw className="h-4 w-4" /> Return to Giving
          </Button>
        </Link>
        <Link href="/contact" className="w-full">
          <Button variant="outline" size="lg" className="w-full text-xs">
            Contact Support
          </Button>
        </Link>
      </div>
    </Card>
  );
}
