"use client";

import * as React from "react";
import { ServiceTimeItem } from "../validation/church-profile.schema";
import { registerVisitAction } from "../actions/visit.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Users,
  Baby,
  CheckCircle2,
  Sparkles,
  MapPin,
  Car,
  QrCode,
} from "lucide-react";

interface PlanVisitFormProps {
  serviceTimes: ServiceTimeItem[];
  churchAddress?: string;
}

export function PlanVisitForm({ serviceTimes, churchAddress }: PlanVisitFormProps) {
  // Generate upcoming 4 Sundays
  const upcomingSundays = React.useMemo(() => {
    const dates: Array<{ label: string; value: string }> = [];
    const now = new Date();
    let current = new Date(now);

    // Find the next Sunday
    const daysUntilSunday = (7 - current.getDay()) % 7;
    current.setDate(current.getDate() + (daysUntilSunday === 0 ? 7 : daysUntilSunday));

    for (let i = 0; i < 4; i++) {
      const dateStr = current.toISOString().split("T")[0];
      const formatted = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(current);

      dates.push({
        label: i === 0 ? `This Sunday (${formatted})` : formatted,
        value: dateStr,
      });

      // Next Sunday
      current.setDate(current.getDate() + 7);
    }
    return dates;
  }, []);

  // Form State
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [visitDate, setVisitDate] = React.useState(upcomingSundays[0]?.value || "");
  const [serviceName, setServiceName] = React.useState(
    serviceTimes[0]
      ? `${serviceTimes[0].day} ${serviceTimes[0].time} (${serviceTimes[0].title})`
      : "Sunday 9:00 AM"
  );
  const [adultsCount, setAdultsCount] = React.useState(1);
  const [hasKids, setHasKids] = React.useState(false);
  const [childrenCount, setChildrenCount] = React.useState(1);
  const [specialAssistance, setSpecialAssistance] = React.useState("");
  const [howDidYouHear, setHowDidYouHear] = React.useState("Friend / Family");

  // Status State
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [confirmation, setConfirmation] = React.useState<{
    registrationId: string;
    visitorName: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const result = await registerVisitAction({
      firstName,
      lastName,
      email,
      phone,
      visitDate,
      serviceName,
      adultsCount,
      hasKids,
      childrenCount: hasKids ? childrenCount : 0,
      specialAssistance,
      howDidYouHear,
    });

    setIsSubmitting(false);

    if (result.success && result.registrationId) {
      setConfirmation({
        registrationId: result.registrationId,
        visitorName: result.visitorName || `${firstName} ${lastName}`,
        message: result.message,
      });
    } else {
      setErrorMsg(result.message || "Something went wrong. Please check your form.");
    }
  };

  // SUCCESS CONFIRMATION PASS VIEW
  if (confirmation) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-gradient-to-br from-[#12141F] via-[#161928] to-[#0D0F17] p-8 sm:p-12 text-center space-y-8 animate-in fade-in zoom-in-95 duration-300 shadow-gold-sm">
        <div className="mx-auto h-16 w-16 rounded-full bg-gold/15 text-gold border border-gold/30 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-gold" />
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <Badge variant="gold" className="text-xs">VIP Guest Pass Confirmed</Badge>
          <h3 className="font-serif text-3xl font-bold text-white">
            We Can't Wait to Welcome You, {firstName}!
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {confirmation.message}
          </p>
        </div>

        {/* Digital Pass Card */}
        <div className="max-w-md mx-auto glass-card-gold rounded-2xl p-6 text-left space-y-4 border border-gold/30">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gold font-bold">Guest Access Pass</p>
              <p className="text-base font-bold text-white">{confirmation.visitorName}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono bg-black/60 px-2.5 py-1 rounded border border-gold/20 text-gold">
                #{confirmation.registrationId}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
            <div>
              <span className="text-[10px] uppercase text-slate-400 block">Date</span>
              <strong className="text-white">{visitDate}</strong>
            </div>
            <div>
              <span className="text-[10px] uppercase text-slate-400 block">Service</span>
              <strong className="text-white line-clamp-1">{serviceName}</strong>
            </div>
            <div>
              <span className="text-[10px] uppercase text-slate-400 block">Party Size</span>
              <strong className="text-white">
                {adultsCount} Adult{adultsCount > 1 ? "s" : ""}
                {hasKids ? ` & ${childrenCount} Child${childrenCount > 1 ? "ren" : ""}` : ""}
              </strong>
            </div>
            <div>
              <span className="text-[10px] uppercase text-slate-400 block">Reserved Parking</span>
              <strong className="text-emerald-400 flex items-center gap-1">
                <Car className="h-3.5 w-3.5" /> VIP Parking Lot
              </strong>
            </div>
          </div>

          <div className="pt-2 border-t border-white/5 text-[11px] text-slate-400">
            Show this confirmation to the parking attendant at the gate for priority parking and a warm escort to the Welcome Lounge.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            variant="outline"
            onClick={() => setConfirmation(null)}
            className="text-xs"
          >
            Plan Another Visit
          </Button>
          <a href="#directions">
            <Button variant="gold" className="text-xs gap-1.5">
              <MapPin className="h-4 w-4 fill-black" />
              View Location & Driving Directions
            </Button>
          </a>
        </div>
      </div>
    );
  }

  // STANDARD FORM VIEW
  return (
    <Card variant="glass-gold" className="p-6 sm:p-10 border border-gold/25 shadow-gold-sm">
      <CardHeader className="p-0 pb-8 space-y-2 text-center sm:text-left">
        <Badge variant="gold" className="w-fit mx-auto sm:mx-0 text-xs">
          First-Time Guest RSVP
        </Badge>
        <CardTitle className="text-2xl sm:text-3xl text-white">
          Plan Your Visit in 60 Seconds
        </CardTitle>
        <CardDescription className="text-sm text-slate-300">
          Letting us know you're coming gives us the honor of reserving your parking, saving seats, and preparing your welcome pack.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300">
            {errorMsg}
          </div>
        )}

        {/* 1. Name & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-gold" />
              First Name *
            </label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="e.g. Samuel"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-gold" />
              Last Name *
            </label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="e.g. Adebayo"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-gold" />
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="samuel@example.com"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gold" />
              Phone Number (For directions & parking SMS) *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 (0) 800 000 0000"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* 2. Date & Service Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              When Will You Visit? *
            </label>
            <select
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full rounded-xl bg-[#12141D] border border-white/10 px-4 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
            >
              {upcomingSundays.map((sun) => (
                <option key={sun.value} value={sun.value}>
                  {sun.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" />
              Service Time *
            </label>
            <select
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full rounded-xl bg-[#12141D] border border-white/10 px-4 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
            >
              {serviceTimes.map((st) => (
                <option key={st.id} value={`${st.day} ${st.time} (${st.title})`}>
                  {st.day} {st.time} — {st.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Family & Children */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Baby className="h-4 w-4 text-gold" />
              <span className="text-xs font-semibold text-white">
                Are you bringing children? (Ages 0–12)
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={hasKids}
                onChange={(e) => setHasKids(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold"></div>
            </label>
          </div>

          {hasKids && (
            <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-4 animate-in fade-in duration-200">
              <div className="text-xs text-slate-300">
                Number of children joining Sunday School:
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setChildrenCount(num)}
                    className={`h-8 w-8 rounded-lg text-xs font-bold border transition-colors ${
                      childrenCount === num
                        ? "bg-gold text-black border-gold"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. Special Requests */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Special Requests or Needs (Optional)
          </label>
          <input
            type="text"
            value={specialAssistance}
            onChange={(e) => setSpecialAssistance(e.target.value)}
            placeholder="e.g. Wheelchair access, elderly seating assistance, prayer request..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-gold focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            isLoading={isSubmitting}
            className="w-full text-base font-semibold shadow-gold-md"
          >
            <Sparkles className="h-4 w-4 fill-black mr-2" />
            Complete Pre-Registration & Get VIP Parking Pass
          </Button>
          <p className="text-[11px] text-center text-slate-400 mt-2">
            No spam. We will only send you a reminder text and directions to the worship center.
          </p>
        </div>
      </form>
    </Card>
  );
}
