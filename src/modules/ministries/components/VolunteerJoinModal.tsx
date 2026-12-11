"use client";

import * as React from "react";
import { DepartmentMeta, DepartmentCode } from "../types/ministry.types";
import { submitVolunteerApplicationAction } from "../actions/ministry.actions";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  HeartHandshake,
  User,
  Mail,
  Phone,
  Clock,
} from "lucide-react";

interface VolunteerJoinModalProps {
  initialDepartment?: DepartmentMeta | null;
  departments: DepartmentMeta[];
  isOpen: boolean;
  onClose: () => void;
}

export function VolunteerJoinModal({
  initialDepartment,
  departments,
  isOpen,
  onClose,
}: VolunteerJoinModalProps) {
  const [selectedDeptCode, setSelectedDeptCode] = React.useState<DepartmentCode>(
    initialDepartment ? initialDepartment.code : "USHERS"
  );
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [spiritualGifts, setSpiritualGifts] = React.useState("");
  const [preferredServiceTime, setPreferredServiceTime] = React.useState("Any Sunday Service");
  const [experienceNotes, setExperienceNotes] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");

  React.useEffect(() => {
    if (initialDepartment) {
      setSelectedDeptCode(initialDepartment.code);
    }
  }, [initialDepartment]);

  if (!isOpen) return null;

  const currentDept =
    departments.find((d) => d.code === selectedDeptCode) || departments[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    const res = await submitVolunteerApplicationAction({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      departmentCode: selectedDeptCode,
      spiritualGifts: spiritualGifts.trim() || undefined,
      preferredServiceTime,
      experienceNotes: experienceNotes.trim() || undefined,
    });

    setIsLoading(false);

    if (res.success) {
      setIsSuccess(true);
      setSuccessMessage(res.message);
    } else {
      setErrorMessage(res.message || "Failed to submit application. Please check your inputs.");
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFullName("");
    setEmail("");
    setPhone("");
    setSpiritualGifts("");
    setExperienceNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#0C0E16] border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-gold" />
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Volunteer Ministry Application
              </h3>
              <p className="text-xs text-slate-400">
                Offer your gifts to build the House of God.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Success View */}
        {isSuccess ? (
          <div className="text-center py-6 space-y-5">
            <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <Badge variant="gold">{currentDept.name}</Badge>
              <h4 className="font-serif text-2xl font-bold text-white">
                Application Received!
              </h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {successMessage}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-left max-w-md mx-auto space-y-1 font-light text-slate-300">
              <div className="flex justify-between text-slate-400">
                <span>Team Leader:</span>
                <span className="text-white font-medium">{currentDept.leaderName}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Next Orientation & Rehearsal:</span>
                <span className="text-gold font-medium">{currentDept.meetingTime}</span>
              </div>
            </div>

            <Button variant="gold" size="sm" onClick={handleReset} className="text-black font-semibold">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Department Selector */}
            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold block">
                Department to Join *
              </label>
              <select
                value={selectedDeptCode}
                onChange={(e) => setSelectedDeptCode(e.target.value as DepartmentCode)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
              >
                {departments.map((d) => (
                  <option key={d.code} value={d.code} className="bg-[#0C0E16]">
                    {d.name} — {d.tagline}
                  </option>
                ))}
              </select>
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sister Grace Okon"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  Service Availability
                </label>
                <select
                  value={preferredServiceTime}
                  onChange={(e) => setPreferredServiceTime(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white focus:border-gold focus:outline-none"
                >
                  <option value="Any Sunday Service" className="bg-[#0C0E16]">Any Sunday Service</option>
                  <option value="First Service (08:00 AM)" className="bg-[#0C0E16]">First Service (08:00 AM)</option>
                  <option value="Second Service (10:30 AM)" className="bg-[#0C0E16]">Second Service (10:30 AM)</option>
                  <option value="Midweek Service (Wednesday)" className="bg-[#0C0E16]">Midweek Service (Wednesday)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                Spiritual Gifts / Relevant Skills (Optional)
              </label>
              <input
                type="text"
                value={spiritualGifts}
                onChange={(e) => setSpiritualGifts(e.target.value)}
                placeholder="e.g. Alto singer, Camera operation, Sound engineering, Protocol, Teaching"
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                Brief Ministry Experience / Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={experienceNotes}
                onChange={(e) => setExperienceNotes(e.target.value)}
                placeholder="Any previous church volunteer experience, training, or questions..."
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={onClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="gold"
                size="sm"
                disabled={isLoading || !fullName.trim() || !email.trim() || !phone.trim()}
                className="text-black font-semibold shadow-gold-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
