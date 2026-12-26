"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useConcierge } from "@/context/ConciergeContext";
import { Phone, MessageCircle, Calendar, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const { setIsConciergeOpen } = useConcierge();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const primaryNavLinks = [
    { name: "Overview", href: "/overview" },
    { name: "Vyana", href: "/vyana" },
    { name: "Floor Plans", href: "/kolte-patil-the-reserve-floor-plans" },
    { name: "Pricing", href: "/kolte-patil-the-reserve-price" },
    { name: "Amenities", href: "/kolte-patil-the-reserve-amenities" },
    { name: "Location", href: "/kolte-patil-the-reserve-location" },
  ];

  const directoryLinks = [
    ...primaryNavLinks,
    { name: "Towers T5–T7", href: "/kolte-patil-the-reserve-towers" },
    { name: "MahaRERA", href: "/kolte-patil-the-reserve-rera" },
    { name: "E-Brochure", href: "/kolte-patil-the-reserve-brochure" },
    { name: "Pune Real Estate Blog", href: "/blog" },
    { name: "EMI Calculator", href: "/tools/emi-calculator" },
    { name: "Contact", href: "/kolte-patil-the-reserve-contact" },
  ];

  const whatsappUrl =
    "https://wa.me/917744009295?text=Hello%20Kolte%20Patil%20Sales%20Team%2C%20I%20am%20interested%20in%20The%20Reserve%20Sinhgad%20Road.%20Please%20share%20brochure%20and%20pricing.";

  return (
    <>
      {/* FLOATING ARCHITECTURAL NAVBAR */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
        <nav className="pointer-events-auto w-full max-w-7xl mx-auto flex items-center justify-between gap-4 py-2.5 px-4 md:px-6 rounded-full bg-[#06160E]/90 backdrop-blur-xl border border-[#D4AF37]/25 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
          {/* BRAND LOCKUP */}
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="relative h-9 w-9 rounded-lg overflow-hidden bg-white shrink-0">
              <Image
                src="/kolte-patil-logo.jpg"
                alt="Kolte-Patil Developers Ltd"
                fill
                sizes="36px"
                priority
                className="object-contain"
              />
            </div>

            <div className="h-6 w-[1px] bg-gradient-to-b from-[#D4AF37] to-[#8C701B] opacity-70 hidden sm:block" />

            <div className="flex flex-col leading-none">
              <span className="font-serif text-sm md:text-base tracking-[0.18em] uppercase font-bold text-white group-hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                THE RESERVE
              </span>
              <span className="font-sans text-[8px] tracking-[0.22em] font-semibold uppercase text-[#D4AF37] whitespace-nowrap mt-0.5">
                KOLTE PATIL • SINHGAD RD
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS (SINGLE LINE, ZERO WRAP) */}
          <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-7">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans text-[11px] uppercase tracking-[0.16em] font-medium text-white/85 hover:text-[#D4AF37] transition-colors relative py-1 group whitespace-nowrap shrink-0"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* RIGHT ACTION CLUSTER (ICON-ONLY PHONE & WHATSAPP) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:+917744009295"
              aria-label="Call Sales Concierge"
              title="Call Sales Concierge"
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[#D4AF37] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Sales Concierge"
              title="WhatsApp Sales Concierge"
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] border border-[#25D366]/30 text-[#25D366] hover:text-slate-950 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
            </a>

            <button
              type="button"
              onClick={() => setIsConciergeOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-white hover:to-white text-[#06160E] font-sans text-[11px] font-bold tracking-widest uppercase transition-all duration-300 shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Visit</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-[#D4AF37] hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4 text-white" />
              ) : (
                <Menu className="w-4 h-4 text-[#D4AF37]" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* FULL SCREEN ARCHITECTURAL MEGA MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#06160E]/98 backdrop-blur-2xl flex flex-col justify-between p-6 pt-28 md:p-16 overflow-y-auto"
          >
            <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {/* Menu Links */}
              <div className="flex flex-col gap-2">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] font-bold mb-2">
                  Directory
                </span>
                {directoryLinks.map((link, idx) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-serif text-xl md:text-2xl text-white hover:text-[#D4AF37] transition-all duration-300 flex items-center justify-between py-2 border-b border-white/5 group"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-sans text-xs text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{link.name}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#D4AF37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                ))}
              </div>

              {/* Sidebar Info & RERA Credential */}
              <div className="flex flex-col gap-6 md:pl-10 md:border-l border-white/10">
                <div>
                  <span className="font-serif text-xl text-white font-bold block mb-1">
                    The Reserve by Kolte-Patil
                  </span>
                  <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
                    A 21.03-acre master riverside sanctuary along the Mutha River at Vadgaon Khurd, Sinhgad Road, Pune.
                  </p>
                </div>

                <Link
                  href="/kolte-patil-the-reserve-rera"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 transition-colors flex flex-col gap-2 group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                      MahaRERA Registration
                    </span>
                    <span className="text-[10px] text-[#D4AF37] group-hover:underline">Verify Details →</span>
                  </div>
                  <span className="font-mono text-sm text-white font-bold tracking-wider">
                    PM1261012600748
                  </span>
                  <span className="text-[10px] text-white/50">
                    Vyana Phase 1 (Towers T5, T6, T7) • maharera.maharashtra.gov.in
                  </span>
                </Link>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="tel:+917744009295"
                    aria-label="Call Sales Concierge"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 text-white font-sans text-xs font-bold uppercase tracking-wider"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    <span>Call</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp VIP Concierge"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-slate-950 font-sans text-xs font-bold uppercase tracking-wider"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp VIP</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsConciergeOpen(true);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] text-[#06160E] font-sans text-xs font-bold uppercase tracking-wider text-center cursor-pointer"
                  >
                    Schedule Visit
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Credits */}
            <div className="max-w-5xl mx-auto w-full pt-8 mt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 font-light">
              <span>© {new Date().getFullYear()} The Reserve by Kolte-Patil Developers Ltd.</span>
              <span className="mt-2 sm:mt-0 font-mono text-[11px] text-[#D4AF37]/80">
                Vadgaon Khurd, Sinhgad Road, Pune
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
