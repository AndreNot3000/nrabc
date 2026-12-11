"use client";

import * as React from "react";
import { ChildCheckInSession } from "../types/child-security.types";
import { QrCodeRenderer } from "@/shared/components/QrCodeRenderer";
import { Card } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Printer,
  X,
  ShieldCheck,
  AlertTriangle,
  Heart,
  Baby,
  Calendar,
  Clock,
  Phone,
  Lock,
} from "lucide-react";

interface ChildSecurityBadgeProps {
  session: ChildCheckInSession;
  onClose?: () => void;
}

export function ChildSecurityBadge({ session, onClose }: ChildSecurityBadgeProps) {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const classroomName =
    session.classroom === "TODDLERS"
      ? "Toddlers Kingdom (Ages 1 - 3)"
      : session.classroom === "EXPLORERS"
      ? "Faith Explorers (Ages 4 - 7)"
      : "Junior Disciples (Ages 8 - 12)";

  const hasAllergy = Boolean(session.allergies);

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      {/* Action Header */}
      {onClose && (
        <div className="flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-lg font-bold text-white">
              Security Badges & Claim Ticket
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Printable Security Badges Container */}
      <div
        id="child-badge-printable"
        className="space-y-6 print:space-y-4 print:p-0"
      >
        {/* ========================================================= */}
        {/* TAG 1: CHILD WEARABLE BADGE                               */}
        {/* ========================================================= */}
        <div className="rounded-3xl border-2 border-gold/40 bg-white text-slate-950 p-6 space-y-4 shadow-xl relative overflow-hidden print:border-black print:rounded-none">
          {/* Top Ecclesiastical Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-700 block">
                NEW REVELATION ASSEMBLY
              </span>
              <span className="text-xs font-serif font-bold text-slate-900">
                Children&apos;s Church Ministry
              </span>
            </div>
            <div className="bg-slate-900 text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
              {session.classroom}
            </div>
          </div>

          {/* Child Identity Main Block */}
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-semibold block">
              CHILD NAME
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-950 uppercase leading-none">
              {session.childName}
            </h1>
            <p className="text-xs font-medium text-slate-700 pt-1">
              Age {session.age} • {classroomName}
            </p>
          </div>

          {/* Security PIN Big Highlight Box */}
          <div className="p-3.5 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-400 flex items-center justify-between">
            <div>
              <span className="text-[9px] uppercase font-mono font-bold text-slate-500 block">
                SECURITY CLAIM PIN
              </span>
              <span className="font-mono text-2xl font-black tracking-widest text-slate-950">
                {session.securityPin}
              </span>
            </div>

            <div className="text-right text-[11px] font-mono text-slate-600">
              <div className="flex items-center gap-1 justify-end">
                <Clock className="h-3 w-3" />
                <span>{new Date(session.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <span className="text-[10px] text-slate-400 block">
                {new Date(session.checkedInAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Medical & Allergy Alert (High Visibility) */}
          {hasAllergy ? (
            <div className="p-3 rounded-xl bg-rose-50 border-2 border-rose-500 text-rose-950 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase font-mono">
                <AlertTriangle className="h-4 w-4" />
                <span>MEDICAL / ALLERGY ALERT</span>
              </div>
              <p className="text-xs font-bold text-rose-950">
                {session.allergies}
              </p>
              {session.specialMedicalNotes && (
                <p className="text-[11px] text-rose-800">
                  Note: {session.specialMedicalNotes}
                </p>
              )}
            </div>
          ) : session.specialMedicalNotes ? (
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs">
              <span className="font-bold">Medical Note:</span> {session.specialMedicalNotes}
            </div>
          ) : null}

          {/* Parent Emergency Contact Line */}
          <div className="border-t border-slate-200 pt-2 flex items-center justify-between text-[11px] text-slate-600 font-mono">
            <div className="flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-slate-800" />
              <span>Parent: {session.parentName}</span>
            </div>
            <span>{session.parentPhone}</span>
          </div>
        </div>

        {/* Perforated Divider for Thermal Paper */}
        <div className="border-t-2 border-dashed border-white/20 my-2 print:border-black flex items-center justify-center">
          <span className="text-[9px] uppercase font-mono text-slate-400 bg-slate-900 print:bg-white px-3 -mt-2">
            ✂ CUT OR TEAR HERE ✂
          </span>
        </div>

        {/* ========================================================= */}
        {/* TAG 2: MATCHING PARENT CLAIM TICKET                       */}
        {/* ========================================================= */}
        <div className="rounded-3xl border-2 border-slate-700 bg-slate-900 text-white p-6 space-y-4 shadow-xl print:bg-white print:text-black print:border-black print:rounded-none">
          <div className="flex items-center justify-between border-b border-white/10 print:border-slate-300 pb-2">
            <div className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-gold" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-gold">
                PARENT SECURITY CLAIM TICKET
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              KEEP SAFE
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono text-slate-400 block">
                CHILD PICKUP CREDENTIAL
              </span>
              <h2 className="text-xl font-serif font-bold text-white print:text-black">
                {session.childName}
              </h2>
              <p className="text-xs text-slate-300 print:text-slate-700 font-medium">
                {classroomName}
              </p>
            </div>

            {/* Claim PIN Box */}
            <div className="text-right p-3 rounded-2xl bg-gold/10 border border-gold/40 print:border-black">
              <span className="text-[9px] font-mono uppercase text-gold block font-bold">
                MATCHING CODE
              </span>
              <span className="font-mono text-2xl font-black text-white print:text-black">
                {session.securityPin}
              </span>
            </div>
          </div>

          {/* Child Protection Security Notice */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 print:border-slate-200 print:bg-slate-50 text-[11px] text-slate-300 print:text-slate-700 leading-relaxed">
            <p className="font-semibold text-gold mb-0.5 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Child Safety Protocol:
            </p>
            Present this ticket (or mobile code) to the Sunday School teacher at
            dismissal. Children will strictly NOT be released without matching
            PIN verification.
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 print:hidden">
        <Button
          onClick={handlePrint}
          variant="gold"
          size="default"
          className="flex-1 gap-2 text-xs"
        >
          <Printer className="h-4 w-4" />
          <span>Print Security Badges (Thermal / Sticker)</span>
        </Button>
        {onClose && (
          <Button
            onClick={onClose}
            variant="outline"
            size="default"
            className="text-xs"
          >
            Done
          </Button>
        )}
      </div>
    </div>
  );
}
