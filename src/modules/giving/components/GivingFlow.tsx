"use client";

import * as React from "react";
import {
  GIVING_CATEGORIES,
  SUPPORTED_CURRENCIES,
  CHURCH_BANK_ACCOUNTS,
  CurrencyConfig,
} from "../constants/giving.constants";
import { submitGivingIntentAction, GivingActionResult } from "../actions/giving.actions";
import { Card, CardContent } from "@/shared/components/Card";
import { Badge } from "@/shared/components/Badge";
import { Button } from "@/shared/components/Button";
import {
  Heart,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Lock,
  Building2,
  Copy,
  Check,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Repeat,
  DollarSign,
  FileText,
  AlertCircle,
} from "lucide-react";

interface GivingFlowProps {
  churchName?: string;
}

export function GivingFlow({ churchName = "New Revelation Assembly" }: GivingFlowProps) {
  // 1. State
  const [frequency, setFrequency] = React.useState<"ONE_TIME" | "MONTHLY">("ONE_TIME");
  const [currencyCode, setCurrencyCode] = React.useState<string>("NGN");
  const [category, setCategory] = React.useState<string>("TITHE");
  const [amount, setAmount] = React.useState<number | string>(10000);
  const [isAnonymous, setIsAnonymous] = React.useState<boolean>(false);
  const [donorName, setDonorName] = React.useState<string>("");
  const [donorEmail, setDonorEmail] = React.useState<string>("");
  const [donorPhone, setDonorPhone] = React.useState<string>("");
  const [notes, setNotes] = React.useState<string>("");

  // UI status
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [result, setResult] = React.useState<GivingActionResult | null>(null);
  const [formErrors, setFormErrors] = React.useState<Record<string, string[]>>({});
  const [copiedAccount, setCopiedAccount] = React.useState<string | null>(null);
  const [openBankWire, setOpenBankWire] = React.useState<boolean>(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);
  const [isRedirecting, setIsRedirecting] = React.useState<boolean>(false);

  const activeCurrency: CurrencyConfig =
    SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.NGN;

  // Handle currency change: default amount to the 3rd preset
  const handleCurrencyChange = (newCode: string) => {
    setCurrencyCode(newCode);
    const cfg = SUPPORTED_CURRENCIES[newCode] || SUPPORTED_CURRENCIES.NGN;
    setAmount(cfg.presets[2] || 50);
  };

  const handleCopyAccount = (accountNum: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(accountNum);
      setCopiedAccount(accountNum);
      setTimeout(() => setCopiedAccount(null), 2500);
    }
  };

  const handleProceedToPayment = () => {
    if (result?.authorizationUrl) {
      setIsRedirecting(true);
      window.location.href = result.authorizationUrl;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormErrors({});

    const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;

    const res = await submitGivingIntentAction({
      amount: numericAmount,
      currency: currencyCode,
      category,
      frequency,
      donorName: isAnonymous ? undefined : donorName,
      donorEmail,
      donorPhone: donorPhone || undefined,
      notes: notes || undefined,
      isAnonymous,
    });

    setIsLoading(false);
    if (!res.success && res.errors) {
      setFormErrors(res.errors);
    } else {
      setResult(res);
    }
  };

  const selectedCategoryMeta = GIVING_CATEGORIES.find((c) => c.id === category);

  return (
    <div className="space-y-12">
      {/* ------------------------------------------------------------- */}
      {/* GIVING FORM CARD                                              */}
      {/* ------------------------------------------------------------- */}
      <Card variant="glass-gold" className="p-6 sm:p-10 border-gold/25 relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        {result?.success ? (
          /* Confirmation & Gateway Hand-Off Notice */
          <div className="py-10 text-center space-y-6 max-w-lg mx-auto animate-fade-in">
            <div className="h-16 w-16 rounded-full bg-gold/15 text-gold border border-gold/30 mx-auto flex items-center justify-center shadow-gold-sm">
              <CheckCircle2 className="h-9 w-9 text-gold" />
            </div>

            <div className="space-y-2">
              <Badge variant="gold">Giving Intent Ready</Badge>
              <h2 className="font-serif text-3xl font-bold text-white">
                Preparing Secure Gateway
              </h2>
              <p className="text-sm text-slate-300">
                Thank you for your generous heart to worship and partner with {churchName}.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2 text-slate-400">
                <span>Reference</span>
                <span className="text-gold font-bold">{result.transactionRef}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2 text-slate-400">
                <span>Purpose</span>
                <span className="text-white font-semibold">{selectedCategoryMeta?.label}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2 text-slate-400">
                <span>Amount</span>
                <span className="text-emerald-400 font-bold text-sm">
                  {activeCurrency.symbol}{Number(result.summary?.amount).toLocaleString()} {activeCurrency.code}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2 text-slate-400">
                <span>Frequency</span>
                <span className="text-white capitalize">{result.summary?.frequency.toLowerCase().replace("_", "-")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Receipt Sent To</span>
                <span className="text-white">{result.summary?.donorEmail}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-gold/10 border border-gold/20 text-xs text-gold/90 text-left flex items-start gap-3">
                <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-gold" />
                <span>
                  {result.isSimulation ? (
                    <>
                      <strong>Sandbox Simulation Mode:</strong> Clicking proceed will simulate a successful transaction callback, generate your official digital receipt, and log it to the audit ledger.
                    </>
                  ) : (
                    <>
                      <strong>Paystack 256-Bit Secure Checkout:</strong> You will be securely redirected to Paystack to complete your donation with Card, USSD, or Bank Transfer.
                    </>
                  )}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  variant="gold"
                  size="lg"
                  disabled={isRedirecting}
                  isLoading={isRedirecting}
                  className="w-full gap-2 text-sm font-semibold"
                  onClick={handleProceedToPayment}
                >
                  <CreditCard className="h-4 w-4 fill-black" />
                  <span>
                    {isRedirecting
                      ? "Redirecting to Secure Gateway..."
                      : `Proceed to Pay ${activeCurrency.symbol}${Number(
                          result.summary?.amount
                        ).toLocaleString()} ${result.summary?.currency}`}
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={isRedirecting}
                  className="w-full text-sm"
                  onClick={() => setResult(null)}
                >
                  Modify Giving Details
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* STEP 1: GIVING FREQUENCY & CURRENCY */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              {/* Frequency Toggle */}
              <div className="inline-flex p-1 rounded-2xl bg-black/50 border border-white/10">
                <button
                  type="button"
                  onClick={() => setFrequency("ONE_TIME")}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    frequency === "ONE_TIME"
                      ? "bg-gold text-black shadow-gold-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  One-Time Worship Gift
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency("MONTHLY")}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    frequency === "MONTHLY"
                      ? "bg-gold text-black shadow-gold-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Repeat className="h-3.5 w-3.5" />
                  Monthly Partner
                </button>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
                  Currency:
                </span>
                {Object.keys(SUPPORTED_CURRENCIES).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => handleCurrencyChange(cur)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      currencyCode === cur
                        ? "bg-white/15 border-gold text-gold"
                        : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {cur} ({SUPPORTED_CURRENCIES[cur].symbol})
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 2: PURPOSE SELECTION */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                    1. Select Giving Purpose
                  </h3>
                  <p className="text-xs text-slate-400">
                    Designate your tithes, offerings, or sacrificial seed to its biblical purpose.
                  </p>
                </div>
                {selectedCategoryMeta && (
                  <Badge variant="outline" className="hidden sm:inline-flex text-[11px] text-gold border-gold/30">
                    {selectedCategoryMeta.scripture}
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {GIVING_CATEGORIES.map((cat) => {
                  const isSelected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden group ${
                        isSelected
                          ? "bg-gold/15 border-gold shadow-gold-sm"
                          : "bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                          {cat.badge}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
                        )}
                      </div>
                      <div className="font-serif text-sm font-bold text-white group-hover:text-gold transition-colors">
                        {cat.label}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                      <div className="mt-2 text-[10px] text-gold/80 italic font-mono">
                        {cat.scripture}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: AMOUNT SELECTION */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                    2. Choose Offering Amount ({activeCurrency.code})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Pick a preset tier or enter any custom contribution.
                  </p>
                </div>
                <span className="text-xs text-slate-400">
                  Min: {activeCurrency.symbol}{activeCurrency.minAmount.toLocaleString()}
                </span>
              </div>

              {/* Preset buttons */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {activeCurrency.presets.map((preset) => {
                  const isSelected = Number(amount) === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                        isSelected
                          ? "bg-gold text-black border-gold shadow-gold-sm"
                          : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {activeCurrency.symbol}{preset.toLocaleString()}
                    </button>
                  );
                })}
              </div>

              {/* Custom amount field */}
              <div className="relative mt-2">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold font-bold text-xl pointer-events-none">
                  {activeCurrency.symbol}
                </span>
                <input
                  type="number"
                  min={activeCurrency.minAmount}
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Or enter custom amount"
                  className="w-full rounded-2xl bg-white/5 border border-white/10 pl-11 pr-4 py-4 text-xl font-bold text-white placeholder-slate-500 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                />
              </div>

              {formErrors.amount && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {formErrors.amount[0]}
                </p>
              )}
            </div>

            {/* STEP 4: GIVER INFORMATION & PRAYER DEDICATION */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                    3. Giver Information & Prayer Anchor
                  </h3>
                  <p className="text-xs text-slate-400">
                    Your financial statement and receipt will be issued to your email.
                  </p>
                </div>

                {/* Anonymous Toggle */}
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-300 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 hover:border-white/20">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded border-white/20 text-gold focus:ring-gold accent-[#D4AF37]"
                  />
                  <span>Give Anonymously (Hide Name)</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {!isAnonymous && (
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required={!isAnonymous}
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Deaconess Chidinma Adeleke"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                    />
                    {formErrors.donorName && (
                      <p className="text-[11px] text-red-400">{formErrors.donorName[0]}</p>
                    )}
                  </div>
                )}

                <div className={`space-y-1.5 ${isAnonymous ? "sm:col-span-2" : ""}`}>
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    Email Address (For Tax Receipt & Audit Log) *
                  </label>
                  <input
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="e.g. blessings@example.com"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                  {formErrors.donorEmail && (
                    <p className="text-[11px] text-red-400">{formErrors.donorEmail[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    Phone Number (Optional for SMS / WhatsApp Receipt)
                  </label>
                  <input
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="e.g. +234 803 123 4567"
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    Prayer Point or Seed Dedication (Pastoral team intercedes over every seed)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Sowing in thanksgiving for my daughter's university admission, and standing in faith for divine healing..."
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none resize-none"
                  />
                </div>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="pt-4 space-y-3">
              <Button
                type="submit"
                variant="gold"
                size="lg"
                disabled={isLoading}
                isLoading={isLoading}
                className="w-full gap-2 text-base font-semibold py-4"
              >
                <CreditCard className="h-5 w-5 fill-black" />
                <span>
                  Give {activeCurrency.symbol}{Number(amount || 0).toLocaleString()} {activeCurrency.code}{" "}
                  {frequency === "MONTHLY" ? "Monthly" : "Now"} (Paystack)
                </span>
              </Button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="h-4 w-4" /> 256-bit SSL Encrypted
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-gold" /> Paystack PCI-DSS Level 1 Certified
                </span>
                <span className="hidden sm:inline">•</span>
                <span>Immediate Digital Receipt</span>
              </div>
            </div>
          </form>
        )}
      </Card>

      {/* ------------------------------------------------------------- */}
      {/* ALTERNATIVE: DIRECT BANK TRANSFER / WIRE ACCOUNTS             */}
      {/* ------------------------------------------------------------- */}
      <div className="rounded-3xl border border-white/10 bg-[#0E1017] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gold/10 text-gold border border-gold/20 flex items-center justify-center shrink-0">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white">
                Direct Electronic Bank Transfer & Wire
              </h3>
              <p className="text-xs text-slate-400">
                Prefer using your mobile banking app, USSD, or international SWIFT wire transfer?
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpenBankWire(!openBankWire)}
            className="gap-1.5 self-start sm:self-auto text-xs"
          >
            <span>{openBankWire ? "Hide Accounts" : "View Bank Accounts"}</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openBankWire ? "rotate-180" : ""}`} />
          </Button>
        </div>

        {openBankWire && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 animate-fade-in">
            {CHURCH_BANK_ACCOUNTS.map((acc) => (
              <div
                key={acc.accountNumber}
                className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2 relative group hover:border-gold/30 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {acc.purpose}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white/10 text-slate-300">
                    {acc.currency}
                  </span>
                </div>

                <div className="font-semibold text-sm text-white">
                  {acc.bankName}
                </div>

                <div className="flex items-center justify-between bg-white/5 rounded-xl p-2.5 border border-white/10">
                  <div>
                    <div className="text-[10px] uppercase text-slate-400">Account Number</div>
                    <div className="font-mono text-base font-bold text-white tracking-widest">
                      {acc.accountNumber}
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant={copiedAccount === acc.accountNumber ? "gold" : "secondary"}
                    size="sm"
                    onClick={() => handleCopyAccount(acc.accountNumber)}
                    className="gap-1 text-xs h-8 px-2.5"
                  >
                    {copiedAccount === acc.accountNumber ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </Button>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Name: <strong className="text-slate-300">{acc.accountName}</strong></span>
                  {acc.swiftCode && (
                    <span className="font-mono text-gold">SWIFT: {acc.swiftCode}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* FINANCIAL STEWARDSHIP & INTEGRITY STATEMENT                   */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0C0E14] border border-white/10 space-y-2.5">
          <div className="h-8 w-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center font-bold text-sm">
            1
          </div>
          <h4 className="font-serif text-base font-bold text-white">
            Biblical Stewardship
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every naira, dollar, and pound received is accounted for with prayerful diligence, allocated exclusively toward worship, pastoral care, and kingdom expansion.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0C0E14] border border-white/10 space-y-2.5">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
            2
          </div>
          <h4 className="font-serif text-base font-bold text-white">
            Independent Audit
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Our financial ledgers undergo comprehensive annual audits by external certified chartered accountants, upholding highest corporate governance standards.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0C0E14] border border-white/10 space-y-2.5">
          <div className="h-8 w-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-sm">
            3
          </div>
          <h4 className="font-serif text-base font-bold text-white">
            Instant Receipts & Portal
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every transaction automatically generates an immutable receipt number and is logged to your Member Portal profile for seamless tax reporting.
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* GIVING FAQS                                                   */}
      {/* ------------------------------------------------------------- */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-white text-center">
          Frequently Asked Questions About Giving
        </h3>

        <div className="space-y-2 max-w-2xl mx-auto">
          {[
            {
              q: "Is it safe to give online using my debit or credit card?",
              a: "Yes, 100%. All card and bank transactions are processed through Paystack, a certified PCI-DSS Level 1 payment processor. Your card numbers never touch or get stored on our church servers.",
            },
            {
              q: "Can I give from abroad in foreign currencies (USD, GBP, EUR)?",
              a: "Yes. Simply select your desired currency tab (USD, GBP, EUR, or NGN). International debit and credit cards (Visa, MasterCard, American Express) are fully supported.",
            },
            {
              q: "How do recurring monthly contributions work?",
              a: "When you select 'Monthly Kingdom Partner', Paystack securely tokens your card to debit your agreed gift on the same date each month. You can pause or cancel at any time from your Member Portal or by contacting accounts.",
            },
            {
              q: "Will I receive an official tax or annual giving statement?",
              a: "Yes. An automated PDF receipt is emailed immediately upon payment confirmation. Additionally, members can download an itemized end-of-year giving statement from their Member Portal.",
            },
          ].map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#0E1017] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-semibold text-white hover:text-gold transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-gold" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-3 animate-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
