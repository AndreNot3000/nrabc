"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { Menu, X, Heart, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  churchName?: string;
  motto?: string;
}

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Plan a Visit", href: "/visit" },
  { name: "Sermons", href: "/sermons" },
  { name: "Live", href: "/live", isLive: true },
  { name: "Events", href: "/events" },
  { name: "Ministries", href: "/ministries" },
  { name: "Prayer", href: "/prayer" },
  { name: "Contact", href: "/contact" },
];

export function Navbar({
  churchName = "NEW REVELATION ASSEMBLY",
  motto = "A Place of Grace & Faith",
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  // Extract initials (e.g. "NR")
  const initials = churchName
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "CH";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#090A0F]/80 backdrop-blur-md transition-all">
      <Container size="wide">
        <div className="flex h-20 items-center justify-between">
          {/* Logo / Dynamic Church Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8C6D23] p-[1px] shadow-gold-sm transition-transform duration-300 group-hover:scale-105">
              <div className="h-full w-full rounded-[11px] bg-[#090A0F] flex items-center justify-center">
                <span className="font-serif text-lg font-bold text-gold">{initials}</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-wider text-white group-hover:text-gold transition-colors line-clamp-1">
                {churchName}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 line-clamp-1">
                {motto}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-gold flex items-center gap-2 ${
                    isActive ? "text-gold font-semibold" : "text-slate-300"
                  }`}
                >
                  {link.name}
                  {link.isLive && (
                    <Badge variant="live" className="text-[10px] px-2 py-0.5">
                      Stream
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/give">
              <Button variant="gold" size="sm" className="gap-2">
                <Heart className="h-4 w-4 fill-black" />
                Give Online
              </Button>
            </Link>
            <Link href="/portal">
              <Button variant="secondary" size="sm" className="gap-2">
                <User className="h-4 w-4 text-gold" />
                Member Portal
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link href="/give">
              <Button variant="gold" size="sm" className="px-3">
                Give
              </Button>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/10 bg-[#0E1017] lg:hidden"
          >
            <Container className="py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-2 text-base font-medium text-slate-200 hover:text-gold border-b border-white/5"
                >
                  <span>{link.name}</span>
                  {link.isLive && (
                    <Badge variant="live" className="text-[10px]">
                      Live
                    </Badge>
                  )}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Link href="/portal" onClick={() => setIsOpen(false)}>
                  <Button variant="secondary" className="w-full justify-center gap-2">
                    <User className="h-4 w-4 text-gold" />
                    Member Portal Login
                  </Button>
                </Link>
                <Link href="/give" onClick={() => setIsOpen(false)}>
                  <Button variant="gold" className="w-full justify-center gap-2">
                    <Heart className="h-4 w-4 fill-black" />
                    Give Online
                  </Button>
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
