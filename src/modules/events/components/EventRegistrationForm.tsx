"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { EventItem, EventTicketTier } from "../types/event.types";
import { RegistrationTier } from "../types/event-registration.types";
import { registerForEventAction } from "../actions/event-registration.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Ticket,
  User,
  Mail,
  Phone,
  Baby,
  Sparkles,
  Check,
  AlertCircle,
  Loader2,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface EventRegistrationFormProps {
  event: EventItem;
  initialTier?: RegistrationTier;
  currentUser?: {
    name?: string;
    email?: string;
    phone?: string;
  } | null;
}

export function EventRegistrationForm({
  event,
  initialTier,
  currentUser,
}: EventRegistrationFormProps) {
  const router = useRouter();

  // Selected tier (defaults to query tier or first available tier)
  const defaultTier: RegistrationTier =
    initialTier && event.tiers.some((t) => t.tier === initialTier)
      ? initialTier
      : (event.tiers[0]?.tier as RegistrationTier) || "FREE_DELEGATE";

  const [selectedTier, setSelectedTier] = React.useState<RegistrationTier>(defaultTier);
  const [fullName, setFullName] = React.useState(currentUser?.name || "");
  const [email, setEmail] = React.useState(currentUser?.email || "");
  const [phone, setPhone] = React.useState(currentUser?.phone || "");
  const [needChildCare, setNeedChildCare] = React.useState(false);
  const [childCount, setChildCount] = React.useState(1);
  const [specialNotes, setSpecialNotes] = React.useState("");

  const [isPending, setIsPending] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const activeTierObj = event.tiers.find((t) => t.tier === selectedTier) || event.tiers[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const res = await registerForEventAction({
        eventSlug: event.slug,
        fullName,
        email,
        phone,
        tier: selectedTier,
        childCareCount: needChildCare ? childCount : 0,
        specialNotes,
      });

      if (!res.success) {
        setErrorMessage(res.error || "Failed to register. Please check your inputs.");
        if (res.fieldErrors) {
          setFieldErrors(res.fieldErrors);
        }
        setIsPending(false);
        return;
      }

      if (res.redirectUrl) {
        router.push(res.redirectUrl);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "An unexpected network error occurred.");
      setIsPending(false);
    }
  };

  return (
    <Card variant="glass" className="border-white/10 p-6 sm:p-10 space-y-8">
      {/* Form Header */}
      <div className="space-y-2 border-b border-white/5 pb-6">
        <div className="flex items-center gap-2">
          <Ticket className="h-5 w-5 text-gold" />
          <h2 className="font-serif text-2xl font-bold text-white">
            Delegate Registration & Digital Pass
          </h2>
        </div>
        <p className="text-xs text-slate-300">
          Complete your registration below. A tamper-proof QR entrance pass will be
          generated instantly for your mobile device.
        </p>
      </div>

      {/* Member Pre-Fill Notice */}
      {currentUser && (
        <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-between text-xs text-gold">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>
              Signed in as <strong>{currentUser.name}</strong>. Details pre-filled for 1-click registration.
            </span>
          </div>
          <Badge variant="gold" className="text-[10px]">MEMBER</Badge>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Tier Selection Grid */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
            1. Select Delegate Pass Tier <span className="text-rose-400">*</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {event.tiers.map((t) => {
              const isSelected = selectedTier === t.tier;
              const isFree = t.price === 0;
              const priceText = isFree
                ? "Free"
                : new Intl.NumberFormat("en-NG", {
                    style: "currency",
                    currency: t.currency,
                    maximumFractionDigits: 0,
                  }).format(t.price);

              return (
                <button
                  type="button"
                  key={t.tier}
                  onClick={() => setSelectedTier(t.tier as RegistrationTier)}
                  className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? "bg-gold/15 border-gold shadow-gold-sm ring-1 ring-gold"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-gold">
                        {t.tier.replace(/_/g, " ")}
                      </span>
                      {isSelected && (
                        <div className="h-4 w-4 rounded-full bg-gold text-slate-950 flex items-center justify-center">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <h4 className="font-serif text-sm font-bold text-white">
                      {t.name}
                    </h4>
                  </div>

                  <div>
                    <span className="text-lg font-serif font-bold text-white">
                      {priceText}
                    </span>
                    <span className="text-[10px] text-slate-400 block">
                      {t.availableSeats} seats remaining
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          {fieldErrors.tier && (
            <p className="text-[11px] text-rose-400">{fieldErrors.tier}</p>
          )}
        </div>

        {/* Selected Tier Perks Summary */}
        {activeTierObj && (
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold block">
              Tier Inclusions for {activeTierObj.name}:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {activeTierObj.perks.map((perk, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="h-3 w-3 text-gold shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Contact & Identity Information */}
        <div className="space-y-4">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
            2. Delegate Identification
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs text-slate-300 font-medium">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Deaconess Mary Adebayo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              {fieldErrors.fullName && (
                <p className="text-[11px] text-rose-400">{fieldErrors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">
                Email Address (For Digital QR Pass) <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              {fieldErrors.email && (
                <p className="text-[11px] text-rose-400">{fieldErrors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">
                Phone Number <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="+234 800 000 0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              {fieldErrors.phone && (
                <p className="text-[11px] text-rose-400">{fieldErrors.phone}</p>
              )}
            </div>
          </div>
        </div>

        {/* 3. Child Care Integration (Sunday School) */}
        {event.hasChildCare && (
          <div className="space-y-3 p-4 rounded-2xl bg-emerald-500/[0.04] border border-emerald-500/20">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="needChildCare"
                checked={needChildCare}
                onChange={(e) => setNeedChildCare(e.target.checked)}
                className="mt-1 h-4 w-4 rounded bg-white/10 border-white/20 text-emerald-500 focus:ring-0 cursor-pointer"
              />
              <div className="space-y-0.5">
                <label
                  htmlFor="needChildCare"
                  className="text-xs font-semibold text-white cursor-pointer flex items-center gap-1.5"
                >
                  <Baby className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Request Supervised Sunday School Child Care</span>
                </label>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Complimentary childcare provided by trained children&apos;s church teachers.
                  Safety PIN credentials (`SEC-XXXX`) will be assigned for pickup.
                </p>
              </div>
            </div>

            {needChildCare && (
              <div className="pt-2 pl-7 flex items-center gap-3">
                <label className="text-xs text-slate-300">Number of Children:</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setChildCount(num)}
                      className={`h-7 w-7 rounded-lg border text-xs font-mono font-bold transition-all ${
                        childCount === num
                          ? "bg-emerald-500 text-slate-950 border-emerald-400"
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
        )}

        {/* 4. Special Notes / Accommodations */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-300 font-medium">
            Special Notes / Accessibility Needs (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Wheelchair ramp access needed, pastoral team delegation"
            value={specialNotes}
            onChange={(e) => setSpecialNotes(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-gold transition-colors resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="gold"
            size="default"
            disabled={isPending}
            className="w-full py-6 text-sm font-semibold tracking-wide gap-2 shadow-gold-sm"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Issuing Encrypted Pass & Generating QR...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                <span>Complete Registration & Generate Pass</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 text-center pt-3">
            <Lock className="h-3 w-3 text-gold" />
            <span>256-bit HMAC tamper-proof digital QR code generated instantly</span>
          </div>
        </div>
      </form>
    </Card>
  );
}
