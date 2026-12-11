import * as React from "react";
import Link from "next/link";
import { Container } from "./Container";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ChurchConfig, DEFAULT_CHURCH_CONFIG } from "@/modules/core/services/church-profile.service";

interface FooterProps {
  config?: ChurchConfig;
}

export function Footer({ config = DEFAULT_CHURCH_CONFIG }: FooterProps) {
  // Primary two services for the top ribbon
  const primaryServices = config.serviceTimes.slice(0, 2);

  return (
    <footer className="border-t border-white/5 bg-[#07080B] text-slate-400">
      {/* Top Banner / Dynamic Service Times summary */}
      <div className="border-b border-white/5 py-8 bg-gradient-to-r from-transparent via-gold/5 to-transparent">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            {primaryServices.map((st, i) => (
              <div key={i} className="flex items-center justify-center md:justify-start gap-3">
                <div className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/20 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">
                    {st.day} Worship
                  </p>
                  <p className="text-sm font-semibold text-white">{st.time}</p>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/20 shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Location</p>
                <p className="text-sm font-semibold text-white line-clamp-1">
                  {config.address || `${config.city}, ${config.country}`}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Identity & About */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[1px] shadow-gold-sm">
                <div className="h-full w-full rounded-[11px] bg-[#090A0F] flex items-center justify-center">
                  <span className="font-serif text-lg font-bold text-gold">
                    {config.name ? config.name.slice(0, 2).toUpperCase() : "NR"}
                  </span>
                </div>
              </div>
              <div>
                <span className="font-serif text-lg font-semibold tracking-wider text-white">
                  {config.name}
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400">
                  {config.motto}
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {config.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              {config.youtubeUrl && (
                <a
                  href={config.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-gold/10 hover:text-gold transition-colors text-slate-300"
                  aria-label="YouTube"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              )}
              {config.facebookUrl && (
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-gold/10 hover:text-gold transition-colors text-slate-300"
                  aria-label="Facebook"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {config.instagramUrl && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-gold/10 hover:text-gold transition-colors text-slate-300"
                  aria-label="Instagram"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Discover
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  Our Mission & Beliefs
                </Link>
              </li>
              <li>
                <Link href="/visit" className="hover:text-gold transition-colors">
                  Plan Your Visit
                </Link>
              </li>
              <li>
                <Link href="/sermons" className="hover:text-gold transition-colors">
                  Sermon Library
                </Link>
              </li>
              <li>
                <a
                  href="/api/podcast.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Podcast RSS Feed</span>
                  <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-gold/15 text-gold border border-gold/30">
                    RSS
                  </span>
                </a>
              </li>
              <li>
                <Link href="/live" className="hover:text-gold transition-colors">
                  Church Online (Live)
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-gold transition-colors">
                  Upcoming Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/ministries" className="hover:text-gold transition-colors">
                  Ministries & Teams
                </Link>
              </li>
              <li>
                <Link href="/prayer" className="hover:text-gold transition-colors">
                  Prayer & Praise Wall
                </Link>
              </li>
              <li>
                <Link href="/give" className="hover:text-gold transition-colors">
                  Tithe & Online Giving
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-gold transition-colors">
                  Member Portal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold transition-colors">
                  Staff Administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>{config.address || `${config.city}, ${config.country}`}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span>{config.phone || "+234 Contact"}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <span>{config.email || "info@church.org"}</span>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="text-xs text-gold hover:underline font-semibold"
                >
                  Send an Inquiry Online &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {config.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Use
            </Link>
            <Link href="/admin/settings" className="hover:text-gold transition-colors">
              Church Settings
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
