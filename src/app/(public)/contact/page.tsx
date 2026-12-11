import * as React from "react";
import { Container } from "@/shared/components/Container";
import { Badge } from "@/shared/components/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/shared/components/Card";
import { Button } from "@/shared/components/Button";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { ContactForm } from "@/modules/core/components/ContactForm";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  HelpCircle,
  HeartHandshake,
  Navigation,
} from "lucide-react";

export const metadata = {
  title: "Contact Us & Inquiries | New Revelation Assembly",
  description:
    "Get in touch with the church office, request pastoral counseling, inquire about baby dedications, or ask any questions.",
};

export default async function ContactPage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28 space-y-20">
      {/* ------------------------------------------------------------- */}
      {/* 1. HERO HEADER                                                */}
      {/* ------------------------------------------------------------- */}
      <Container className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="gold" className="gap-2">
          <MessageCircle className="h-3.5 w-3.5 text-gold" />
          We Are Here for You
        </Badge>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
          Get in Touch with Our Church Family
        </h1>
        <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed">
          Whether you need prayer, have questions about our services, or want to speak with a pastor—we would love to hear from you.
        </p>
      </Container>

      {/* ------------------------------------------------------------- */}
      {/* 2. MAIN TWO-COLUMN CONTACT WORKFLOW                          */}
      {/* ------------------------------------------------------------- */}
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Office Hours (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone & Email Card */}
            <Card variant="glass" className="p-6 space-y-5">
              <h3 className="font-serif text-lg font-bold text-white border-b border-white/5 pb-3">
                Direct Contact Lines
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-gold/10 text-gold border border-gold/20 shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Main Church Office
                    </span>
                    <a
                      href={`tel:${churchConfig.phone}`}
                      className="text-white hover:text-gold font-medium text-sm transition-colors"
                    >
                      {churchConfig.phone}
                    </a>
                    <span className="text-slate-400 block text-[10px] mt-0.5">
                      Available Mon–Fri, 9:00 AM – 5:00 PM
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-gold/10 text-gold border border-gold/20 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      General Email Inquiries
                    </span>
                    <a
                      href={`mailto:${churchConfig.email}`}
                      className="text-white hover:text-gold font-medium text-sm transition-colors"
                    >
                      {churchConfig.email}
                    </a>
                    <span className="text-slate-400 block text-[10px] mt-0.5">
                      Replies sent within 24 to 48 hours
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Office Hours & Pastoral Care */}
            <Card variant="glass" className="p-6 space-y-4 text-xs">
              <div className="flex items-center gap-2 text-white font-serif font-bold text-base border-b border-white/5 pb-3">
                <Clock className="h-4 w-4 text-gold" />
                <span>Office Hours & Pastoral Care</span>
              </div>

              <div className="space-y-2.5 text-slate-300">
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-400">Monday – Thursday:</span>
                  <span className="text-white font-medium">9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-400">Friday:</span>
                  <span className="text-white font-medium">9:00 AM – 3:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-400">Saturday:</span>
                  <span className="text-slate-400">Closed (Choir & Usher rehearsals)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sunday:</span>
                  <span className="text-gold font-bold">Services & Ministry (All Day)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 bg-gold/5 -mx-6 -mb-6 p-4 rounded-b-2xl flex items-center gap-2 text-[11px] text-slate-300">
                <HeartHandshake className="h-4 w-4 text-gold shrink-0" />
                <span>
                  <strong>Pastoral Counseling:</strong> By appointment. Select "Pastoral Care" on the form.
                </span>
              </div>
            </Card>

            {/* Worship Campus Address */}
            <Card variant="glass" className="p-6 space-y-4 text-xs">
              <div className="flex items-center gap-2 text-white font-serif font-bold text-base border-b border-white/5 pb-3">
                <MapPin className="h-4 w-4 text-gold" />
                <span>Worship Campus</span>
              </div>

              <p className="text-slate-300 leading-relaxed">
                <strong className="text-white block font-serif text-sm">
                  {churchConfig.name}
                </strong>
                {churchConfig.address}
                <br />
                {churchConfig.city}, {churchConfig.country}
              </p>

              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${churchConfig.name} ${churchConfig.address} ${churchConfig.city}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
                    <Navigation className="h-3.5 w-3.5" />
                    Open in Maps
                  </Button>
                </a>
              </div>
            </Card>
          </div>

          {/* Right Column: The Working Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
