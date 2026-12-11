"use client";

import * as React from "react";
import Link from "next/link";
import { AnnualGivingStatement } from "../services/receipt.service";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Printer,
  Calendar,
  FileText,
  Search,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Download,
  Building2,
} from "lucide-react";

interface AnnualStatementViewProps {
  initialStatement: AnnualGivingStatement;
  availableYears?: number[];
}

export function AnnualStatementView({
  initialStatement,
  availableYears = [2026, 2025, 2024],
}: AnnualStatementViewProps) {
  const [statement, setStatement] = React.useState<AnnualGivingStatement>(initialStatement);
  const [selectedYear, setSelectedYear] = React.useState<number>(initialStatement.statementYear);
  const [emailQuery, setEmailQuery] = React.useState<string>(initialStatement.donorEmail);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    // In full client, triggers router.push or updates state
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("year", year.toString());
      if (emailQuery) url.searchParams.set("email", emailQuery);
      window.location.href = url.toString();
    }
  };

  const primaryTotalCurrency = Object.keys(statement.totalsByCurrency)[0] || "NGN";
  const primaryTotalAmount = statement.totalsByCurrency[primaryTotalCurrency] || 0;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* 1. Header Toolbar (Hidden during print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div className="space-y-1">
          <Badge variant="gold" className="gap-1.5 text-xs">
            <FileText className="h-3 w-3" /> Annual Tax Statement
          </Badge>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Year-End Charitable Contribution Record
          </h1>
          <p className="text-xs text-slate-400">
            Official summary of all reconciled contributions made to {statement.church.name}.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {/* Year Switcher */}
          <div className="flex items-center bg-black/40 border border-white/10 rounded-xl p-1">
            {availableYears.map((yr) => (
              <button
                key={yr}
                onClick={() => handleYearChange(yr)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedYear === yr
                    ? "bg-gold text-black shadow-gold-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={handlePrint}
            className="gap-1.5 text-xs font-semibold"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </Button>
        </div>
      </div>

      {/* 2. Official Printable Statement Document */}
      <div
        id="annual-statement-document"
        className="rounded-3xl border border-gold/30 bg-[#0C0E14] text-white p-8 sm:p-12 shadow-2xl space-y-8 print:border-none print:shadow-none print:p-0 print:text-black print:bg-white"
      >
        {/* Document Header */}
        <div className="border-b border-white/10 pb-8 print:border-black/20 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center font-serif font-bold text-base print:border-black print:text-black">
                NR
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white print:text-black tracking-tight">
                  {statement.church.name}
                </h2>
                <span className="text-[10px] uppercase tracking-widest text-gold print:text-gray-600 block">
                  Finance & Treasury Department
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 print:text-gray-600 max-w-sm">
              {statement.church.address}, {statement.church.city}, {statement.church.country}
            </p>
            <p className="text-[11px] text-slate-400 print:text-gray-600 font-mono">
              Phone: {statement.church.phone} • Email: {statement.church.email}
            </p>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <div className="inline-block px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 text-xs font-bold uppercase tracking-wider print:border-black print:text-black">
              Annual Tax Statement
            </div>
            <div className="font-serif text-2xl font-bold text-white print:text-black pt-1">
              Calendar Year {statement.statementYear}
            </div>
            <p className="text-[11px] text-slate-400 print:text-gray-600">
              Generated: {new Date(statement.generatedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Donor Information */}
        <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 print:border-black/20 print:bg-gray-50 space-y-1">
            <span className="text-[10px] uppercase font-sans text-slate-400 print:text-gray-500 tracking-wider">
              Member / Donor Details
            </span>
            <div className="font-bold text-sm text-white print:text-black font-sans">
              {statement.donorName}
            </div>
            <div className="text-slate-300 print:text-gray-700">{statement.donorEmail}</div>
            <div className="text-[11px] text-slate-400 print:text-gray-500 font-sans pt-1">
              Status: Verified Charitable Contributor
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 print:border-black/20 print:bg-gray-50 space-y-1 sm:text-right">
            <span className="text-[10px] uppercase font-sans text-slate-400 print:text-gray-500 tracking-wider">
              Annual Contribution Summary
            </span>
            <div className="text-2xl font-bold text-emerald-400 print:text-black">
              {primaryTotalCurrency} {primaryTotalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <div className="text-slate-300 print:text-gray-700 font-sans text-xs">
              Across <strong>{statement.totalContributionsCount}</strong> verified contributions in {statement.statementYear}
            </div>
          </div>
        </div>

        {/* Category Breakdown Chips */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 print:text-gray-700 font-sans">
            Giving Purpose Allocation ({statement.statementYear})
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(statement.categoryBreakdown).map(([cat, amount]) => (
              <div
                key={cat}
                className="p-3 rounded-xl bg-black/40 border border-white/5 print:border-black/10 print:bg-white space-y-1"
              >
                <span className="text-[10px] uppercase font-bold text-gold print:text-gray-700 tracking-wider block">
                  {cat.replace("_", " ")}
                </span>
                <div className="font-mono text-sm font-bold text-white print:text-black">
                  ₦{amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Itemized Contribution Ledger */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 print:text-gray-700 font-sans">
            Itemized Contribution Ledger
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 print:border-black/20 text-slate-400 print:text-gray-600 uppercase text-[10px] tracking-wider">
                  <th className="pb-2.5 font-medium">Date</th>
                  <th className="pb-2.5 font-medium">Receipt #</th>
                  <th className="pb-2.5 font-medium">Purpose</th>
                  <th className="pb-2.5 font-medium">Method</th>
                  <th className="pb-2.5 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 print:divide-gray-200 font-mono">
                {statement.transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 text-slate-300 print:text-gray-800">
                      {new Date(tx.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="py-3 font-semibold text-gold print:text-black">
                      <Link
                        href={`/give/receipt/${tx.receiptNumber}`}
                        className="hover:underline flex items-center gap-1"
                      >
                        {tx.receiptNumber}
                        <ExternalLink className="h-3 w-3 opacity-60 print:hidden" />
                      </Link>
                    </td>
                    <td className="py-3 text-white print:text-black capitalize font-sans">
                      {tx.category.toLowerCase().replace("_", " ")}
                    </td>
                    <td className="py-3 text-slate-400 print:text-gray-600 font-sans">
                      {tx.channel}
                    </td>
                    <td className="py-3 text-right font-bold text-slate-200 print:text-black">
                      {tx.currency} {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gold/40 print:border-black font-mono">
                  <th colSpan={4} className="pt-3 text-right uppercase text-xs font-bold text-white print:text-black">
                    Total {statement.statementYear} Contributions:
                  </th>
                  <th className="pt-3 text-right text-base font-bold text-emerald-400 print:text-black">
                    {primaryTotalCurrency} {primaryTotalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Legal Tax Exemption Statement */}
        <div className="py-4 border-t border-b border-white/10 print:border-black/20 text-[11px] text-slate-400 print:text-gray-600 leading-relaxed space-y-1 font-sans">
          <p>
            <strong>Official Tax Exemption Acknowledgment:</strong> {statement.church.name} certifies that all contributions listed above were received as voluntary charitable donations during the {statement.statementYear} tax calendar year.
          </p>
          <p>
            No goods or services were provided in whole or in part by {statement.church.name} in consideration for these contributions other than intangible religious benefits.
          </p>
        </div>

        {/* Signatures & Seal */}
        <div className="pt-6 grid grid-cols-2 gap-8 text-xs font-sans">
          <div className="space-y-4">
            <div className="font-serif italic text-gold print:text-gray-800 text-sm">
              Pastor David Emmanuel
            </div>
            <div className="border-t border-white/20 print:border-black pt-1">
              <p className="font-semibold text-white print:text-black">Senior Pastor</p>
              <p className="text-[10px] text-slate-400 print:text-gray-500">Board of Trustees</p>
            </div>
          </div>

          <div className="space-y-4 text-right">
            <div className="font-serif italic text-gold print:text-gray-800 text-sm">
              Deaconess Angela M.
            </div>
            <div className="border-t border-white/20 print:border-black pt-1">
              <p className="font-semibold text-white print:text-black">Church Treasurer</p>
              <p className="text-[10px] text-slate-400 print:text-gray-500">Financial Stewardship Council</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
