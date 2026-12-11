"use client";

import * as React from "react";
import Link from "next/link";
import { MemberGivingSummary } from "../types/portal.types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Heart,
  FileText,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Download,
} from "lucide-react";

interface GivingLedgerSectionProps {
  givingSummary: MemberGivingSummary;
}

export function GivingLedgerSection({ givingSummary }: GivingLedgerSectionProps) {
  const formattedTotal = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: givingSummary.currency,
  }).format(givingSummary.totalYTD);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl font-bold text-white">
              Giving Ledger & Tax Receipts ({givingSummary.year})
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Transparent biblical stewardship record. Download individual verified receipts or annual tax statements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/give">
            <Button variant="gold" size="sm" className="text-xs gap-1.5 text-black shadow-gold-sm">
              <Heart className="h-3.5 w-3.5 fill-black" />
              Give Tithe / Offering
            </Button>
          </Link>
          <Link href="/give/statement">
            <Button variant="outline" size="sm" className="text-xs gap-1.5">
              <FileText className="h-3.5 w-3.5 text-gold" />
              Annual Statement (PDF)
            </Button>
          </Link>
        </div>
      </div>

      {/* YTD Giving Banner Card */}
      <div className="rounded-2xl border border-gold/30 bg-gradient-to-r from-[#12141F] via-[#171A29] to-[#0D0F17] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-gold-sm">
        <div className="space-y-1">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-mono">
            {givingSummary.year} Year-to-Date Reconciled Contributions
          </span>
          <div className="flex items-baseline gap-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              {formattedTotal}
            </h2>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs gap-1">
              <ShieldCheck className="h-3 w-3" /> Audit Verified
            </Badge>
          </div>
        </div>

        <Link href="/give/statement">
          <Button variant="outline" size="sm" className="text-xs gap-1.5">
            <Download className="h-3.5 w-3.5 text-gold" />
            Generate Printable Tax Statement
          </Button>
        </Link>
      </div>

      {/* Transactions Table / List */}
      <Card variant="glass" className="overflow-hidden">
        <CardHeader className="border-b border-white/5 pb-4">
          <CardTitle className="text-sm font-semibold text-white uppercase tracking-wider">
            Recent Giving Transactions
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          {givingSummary.transactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.02] text-slate-400 border-b border-white/5 uppercase tracking-wider font-mono text-[10px]">
                  <tr>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Purpose / Category</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Receipt #</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {givingSummary.transactions.map((tx) => {
                    const formattedTxAmount = new Intl.NumberFormat("en-NG", {
                      style: "currency",
                      currency: tx.currency,
                    }).format(tx.amount);

                    return (
                      <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4 font-mono text-slate-400">{tx.date}</td>
                        <td className="px-6 py-4 font-medium text-white">{tx.category}</td>
                        <td className="px-6 py-4 font-mono font-bold text-gold">
                          {formattedTxAmount}
                        </td>
                        <td className="px-6 py-4 font-mono text-[11px] text-slate-400">
                          {tx.receiptNumber}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {tx.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/give/receipt/${tx.receiptNumber}`}
                            className="inline-flex items-center gap-1 text-gold hover:underline font-medium text-xs"
                          >
                            <span>View</span>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              No recent giving transactions recorded.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
