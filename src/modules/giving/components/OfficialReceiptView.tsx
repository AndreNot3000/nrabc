"use client";

import * as React from "react";
import Link from "next/link";
import { OfficialReceipt } from "../services/receipt.service";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Printer,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  FileText,
  Heart,
  Share2,
} from "lucide-react";

interface OfficialReceiptViewProps {
  receipt: OfficialReceipt;
}

export function OfficialReceiptView({ receipt }: OfficialReceiptViewProps) {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Action Bar (Hidden during print) */}
      <div className="flex items-center justify-between print:hidden">
        <Link href="/give" className="text-xs text-slate-400 hover:text-gold transition-colors">
          ← Back to Giving
        </Link>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="gap-1.5 text-xs"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </Button>
          <Link href="/give/statement">
            <Button variant="secondary" size="sm" className="gap-1.5 text-xs">
              <FileText className="h-4 w-4" />
              <span>Annual Statement</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Printable Receipt Paper Card */}
      <div
        id="official-receipt"
        className="rounded-3xl border border-gold/30 bg-[#0C0E14] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden print:border-none print:shadow-none print:p-0 print:text-black print:bg-white"
      >
        {/* Ambient Top Glow (Screen only) */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent print:hidden" />

        {/* 1. Header & Identity */}
        <div className="border-b border-white/10 pb-6 print:border-black/20 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gold/15 text-gold border border-gold/30 flex items-center justify-center font-serif font-bold text-sm print:border-black print:text-black">
                NR
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white print:text-black">
                {receipt.church.name}
              </h2>
            </div>
            <p className="text-xs text-slate-400 print:text-gray-600 max-w-sm">
              {receipt.church.address}, {receipt.church.city}, {receipt.church.country}
            </p>
            <p className="text-[11px] text-slate-400 print:text-gray-600 font-mono">
              Tel: {receipt.church.phone} • Email: {receipt.church.email}
            </p>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <div className="inline-block px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 text-[11px] font-bold uppercase tracking-wider print:border-black print:text-black">
              Official Tax Receipt
            </div>
            <div className="font-mono text-xs font-bold text-gold print:text-black pt-1">
              {receipt.receiptNumber}
            </div>
            <p className="text-[11px] text-slate-400 print:text-gray-600">
              Date: {new Date(receipt.paidAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* 2. Donor & Payment Summary */}
        <div className="py-6 border-b border-white/10 print:border-black/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-sans text-slate-400 print:text-gray-500 tracking-wider">
              Issued To / Donor
            </span>
            <div className="font-bold text-sm text-white print:text-black">
              {receipt.isAnonymous ? "Anonymous Giver" : receipt.donorName}
            </div>
            {receipt.donorEmail && (
              <p className="text-slate-300 print:text-gray-700">{receipt.donorEmail}</p>
            )}
            {receipt.donorPhone && (
              <p className="text-slate-400 print:text-gray-600">{receipt.donorPhone}</p>
            )}
          </div>

          <div className="space-y-1 sm:text-right">
            <span className="text-[10px] uppercase font-sans text-slate-400 print:text-gray-500 tracking-wider">
              Transaction Details
            </span>
            <div className="text-slate-300 print:text-gray-700">
              Ref: <span className="text-white print:text-black font-bold">{receipt.transactionRef}</span>
            </div>
            <div className="text-slate-300 print:text-gray-700">
              Channel: {receipt.channel}
            </div>
            <div className="text-emerald-400 print:text-emerald-700 font-semibold flex sm:justify-end items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Reconciled & Audited
            </div>
          </div>
        </div>

        {/* 3. Financial Contribution Breakdown Table */}
        <div className="py-6 border-b border-white/10 print:border-black/20 space-y-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 print:border-black/20 text-slate-400 print:text-gray-600 uppercase text-[10px] tracking-wider">
                <th className="pb-2 font-medium">Designated Purpose</th>
                <th className="pb-2 font-medium">Type</th>
                <th className="pb-2 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 print:divide-gray-200 font-mono">
              <tr>
                <td className="py-3">
                  <div className="font-bold text-white print:text-black capitalize text-sm">
                    {receipt.category.toLowerCase().replace("_", " ")}
                  </div>
                  {receipt.notes && (
                    <div className="text-[11px] text-slate-400 print:text-gray-600 italic font-sans pt-0.5">
                      Dedication: "{receipt.notes}"
                    </div>
                  )}
                </td>
                <td className="py-3 text-slate-300 print:text-gray-700 capitalize">
                  {receipt.frequency.toLowerCase().replace("_", " ")}
                </td>
                <td className="py-3 text-right font-bold text-sm text-gold print:text-black">
                  {receipt.currency} {receipt.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gold/40 print:border-black font-mono">
                <th colSpan={2} className="pt-3 text-right uppercase text-xs font-bold text-white print:text-black">
                  Total Contribution Received:
                </th>
                <th className="pt-3 text-right text-base font-bold text-emerald-400 print:text-black">
                  {receipt.currency} {receipt.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </th>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* 4. Tax Exemption & Statutory Attestation */}
        <div className="py-6 border-b border-white/10 print:border-black/20 space-y-2 text-[11px] text-slate-400 print:text-gray-600 leading-relaxed">
          <p>
            <strong>Charitable Contribution Acknowledgment:</strong> {receipt.church.name} is a recognized ecclesiastical non-profit religious organization. No goods or services were provided in consideration of this contribution other than intangible religious and spiritual benefits.
          </p>
          <p>
            Please retain this digital receipt for your personal tax and financial records.
          </p>
        </div>

        {/* 5. Signatures & Seal */}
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
              <p className="text-[10px] text-slate-400 print:text-gray-500">Finance & Stewardship Dept</p>
            </div>
          </div>
        </div>

        {/* Pastoral Scripture Blessing */}
        <div className="mt-8 pt-4 border-t border-white/5 print:border-gray-200 text-center text-[11px] italic text-gold/80 print:text-gray-600 font-serif">
          "Now may He who supplies seed to the sower, and bread for food, supply and multiply the seed you have sown and increase the fruits of your righteousness." — 2 Corinthians 9:10
        </div>
      </div>
    </div>
  );
}
