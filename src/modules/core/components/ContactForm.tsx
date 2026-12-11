"use client";

import * as React from "react";
import { submitContactInquiryAction } from "../actions/contact.actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { Badge } from "@/shared/components/Badge";
import {
  Send,
  User,
  Mail,
  Phone,
  HelpCircle,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

const categories = [
  { value: "GENERAL", label: "General Inquiry / Question" },
  { value: "PASTORAL_COUNSELING", label: "Pastoral Care & Counseling" },
  { value: "BABY_DEDICATION", label: "Baby Dedication Request" },
  { value: "WEDDING_INQUIRY", label: "Wedding & Matrimony" },
  { value: "TESTIMONY", label: "Praise Report / Answered Prayer" },
  { value: "VOLUNTEER", label: "Joining a Ministry / Volunteering" },
];

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [category, setCategory] = React.useState<any>("GENERAL");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [hpField, setHpField] = React.useState(""); // Honeypot anti-spam

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [confirmation, setConfirmation] = React.useState<{
    inquiryId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const result = await submitContactInquiryAction({
      name,
      email,
      phone: phone || null,
      category,
      subject,
      message,
      hpField,
    });

    setIsSubmitting(false);

    if (result.success && result.inquiryId) {
      setConfirmation({
        inquiryId: result.inquiryId,
        message: result.message,
      });
    } else {
      setErrorMsg(result.message || "Failed to submit message. Please try again.");
    }
  };

  if (confirmation) {
    return (
      <Card variant="glass-gold" className="p-8 sm:p-12 text-center space-y-6 border border-gold/30 shadow-gold-sm animate-in fade-in duration-300">
        <div className="mx-auto h-16 w-16 rounded-full bg-gold/15 text-gold border border-gold/30 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-gold" />
        </div>

        <div className="space-y-2 max-w-md mx-auto">
          <Badge variant="gold">Inquiry Delivered</Badge>
          <h3 className="font-serif text-2xl font-bold text-white">
            Thank You for Connecting With Us
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {confirmation.message}
          </p>
        </div>

        <div className="bg-black/50 border border-white/10 rounded-xl p-4 max-w-xs mx-auto text-xs text-slate-400">
          <span>Reference Ticket:</span>
          <span className="font-mono text-gold font-bold block text-sm mt-0.5">
            #{confirmation.inquiryId}
          </span>
        </div>

        <Button
          variant="outline"
          onClick={() => {
            setConfirmation(null);
            setMessage("");
            setSubject("");
          }}
          className="text-xs"
        >
          Send Another Message
        </Button>
      </Card>
    );
  }

  return (
    <Card variant="glass-gold" className="p-6 sm:p-10 border border-gold/25 shadow-gold-sm">
      <CardHeader className="p-0 pb-6 space-y-1">
        <Badge variant="gold" className="w-fit text-xs">Direct Line to Church Office</Badge>
        <CardTitle className="text-2xl text-white">Send Us a Message</CardTitle>
        <CardDescription className="text-xs text-slate-300">
          Our pastoral staff and administrative team read and respond to every inquiry.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Honeypot field (hidden from real users, caught by spambots) */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            value={hpField}
            onChange={(e) => setHpField(e.target.value)}
            autoComplete="off"
          />
        </div>

        {/* Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <User className="h-3 w-3 text-gold" />
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Grace Adebayo"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Mail className="h-3 w-3 text-gold" />
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="grace@example.com"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Phone & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Phone className="h-3 w-3 text-gold" />
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 (0) 800 000 0000"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <HelpCircle className="h-3 w-3 text-gold" />
              Inquiry Type *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full rounded-xl bg-[#12141D] border border-white/10 px-4 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Inquiring about membership classes"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none"
          />
        </div>

        {/* Message */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <MessageSquare className="h-3 w-3 text-gold" />
              Your Message *
            </label>
            <span className="text-[10px] text-slate-400">{message.length}/2000</span>
          </div>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your inquiry or question here in detail..."
            maxLength={2000}
            className="w-full rounded-xl bg-white/5 border border-white/10 p-4 text-sm text-white placeholder-slate-500 focus:border-gold focus:outline-none leading-relaxed"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            isLoading={isSubmitting}
            className="w-full gap-2 text-base font-semibold shadow-gold-md"
          >
            <Send className="h-4 w-4 fill-black" />
            Send Message to Church Office
          </Button>
        </div>
      </form>
    </Card>
  );
}
