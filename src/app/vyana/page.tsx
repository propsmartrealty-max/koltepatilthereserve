"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useConcierge } from "@/context/ConciergeContext";
import RevealFooter from "@/components/layout/RevealFooter";
import {
  ShieldCheck,
  Calendar,
  Maximize2,
  CheckCircle2,
  MapPin,
  Building2,
  Waves,
  Trees,
  Compass,
  Download,
  Phone,
  ArrowRight
} from "lucide-react";

export default function VyanaPage() {
  const { setIsConciergeOpen } = useConcierge();
  const [selectedConfig, setSelectedConfig] = useState<"2BHK" | "3BHK">("3BHK");

  return (
    <div className="relative bg-[#06160E] text-white selection:bg-[#D4AF37] selection:text-[#06160E] min-h-screen flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] w-full flex flex-col justify-center items-center text-center px-6 pt-32 pb-20 overflow-hidden bg-[#06160E]">
        <div className="absolute inset-0 z-0">
          <Image
            priority
            src="/images/gallery/vyana-towers.jpg"
            alt="Vyana at The Reserve by Kolte Patil Towers T5 T6 T7 Sinhgad Road Pune"
            fill
            sizes="100vw"
            className="object-cover object-center transform scale-105 filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06160E] via-[#06160E]/60 to-[#06160E]/85" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#06160E]/50 to-[#06160E]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E2E1D]/90 border border-[#D4AF37]/40 backdrop-blur-md mb-6 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
                Phase 1 Official Launch • MahaRERA PM1261012600748
              </span>
            </div>
          </motion.div>

          {/* Core H1 Keyword Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.08] drop-shadow-2xl"
          >
            VYANA
            <span className="block font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#D4AF37] tracking-wider mt-2">
              at The Reserve by Kolte-Patil
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-sans text-sm md:text-base lg:text-lg text-[#C8D6CF] tracking-wide max-w-3xl leading-relaxed font-light"
          >
            The signature Phase 1 residential enclave comprising Towers T5, T6, and T7. Spanning 6.95 acres of dedicated riverside development within the 21.03-acre master sanctuary at Vadgaon Khurd, Sinhgad Road, Pune. Featuring 2 &amp; 3 BHK luxury residences with 3.05 m slab heights, 19,750 sq.ft. clubhouse, and 84-ft resort pool.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap justify-center items-center gap-4"
          >
            <button
              onClick={() => setIsConciergeOpen(true)}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-white hover:to-white text-[#06160E] font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-2xl flex items-center gap-2 cursor-pointer group"
            >
              <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Book Private VIP Viewing</span>
            </button>

            <Link
              href="/kolte-patil-the-reserve-price"
              className="px-8 py-4 rounded-full bg-[#0E2E1D]/90 hover:bg-white hover:text-[#06160E] text-white font-sans text-xs font-bold tracking-widest uppercase border border-[#D4AF37]/30 backdrop-blur-md transition-all duration-300 shadow-xl flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Get Vyana Cost Sheet</span>
            </Link>

            <Link
              href="/kolte-patil-the-reserve-floor-plans"
              className="px-6 py-4 rounded-full bg-white/5 hover:bg-white/15 text-white/90 font-sans text-xs font-semibold tracking-wider border border-white/15 backdrop-blur-md transition-colors"
            >
              Floor Plans →
            </Link>
          </motion.div>
        </div>

        {/* Live Metrics Grid */}
        <div className="relative z-10 max-w-5xl mx-auto w-full mt-16 pt-8 border-t border-[#D4AF37]/25 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl md:text-4xl text-[#D4AF37] font-bold">487</span>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#C8D6CF] font-light mt-1">
              Phase 1 Residences
            </span>
          </div>

          <div className="flex flex-col items-center md:border-l border-white/10">
            <span className="font-serif text-3xl md:text-4xl text-[#D4AF37] font-bold">3 Towers</span>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#C8D6CF] font-light mt-1">
              T5, T6 &amp; T7 (G+21 Floors)
            </span>
          </div>

          <div className="flex flex-col items-center md:border-l border-white/10">
            <span className="font-serif text-3xl md:text-4xl text-[#D4AF37] font-bold">3.05 m</span>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#C8D6CF] font-light mt-1">
              Slab-to-Slab Height
            </span>
          </div>

          <div className="flex flex-col items-center md:border-l border-white/10">
            <span className="font-serif text-3xl md:text-4xl text-[#D4AF37] font-bold">₹85 L*</span>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#C8D6CF] font-light mt-1">
              Starting Price Onwards
            </span>
          </div>
        </div>
      </section>

      {/* 2. VYANA CONFIGURATIONS (791 & 1,016 SQ.FT.) */}
      <section className="py-24 px-6 md:px-12 bg-[#0B2B1B] border-y border-[#D4AF37]/20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold block mb-3">
              Precision Space Planning
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white">
              Vyana Residential Configurations
            </h2>
            <p className="text-white/60 text-sm max-w-2xl mx-auto mt-3 font-light">
              Crafted with 100% monolithic Aluform poured concrete for zero dead space, damp-free longevity, and expansive living decks.
            </p>

            {/* Toggle Pills */}
            <div className="inline-flex rounded-full p-1 bg-white/5 border border-white/10 mt-8">
              <button
                onClick={() => setSelectedConfig("2BHK")}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedConfig === "2BHK"
                    ? "bg-[#D4AF37] text-[#06160E] shadow-md font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Vyana 2 BHK (791 Sq.Ft.)
              </button>
              <button
                onClick={() => setSelectedConfig("3BHK")}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedConfig === "3BHK"
                    ? "bg-[#D4AF37] text-[#06160E] shadow-md font-bold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Vyana 3 BHK (1,016 Sq.Ft.)
              </button>
            </div>
          </div>

          {/* Config Details Display */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#06160E] p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl">
            {/* Visual Floor Plan */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-6 flex items-center justify-center group">
              <Image
                src={
                  selectedConfig === "2BHK"
                    ? "/images/floor-plans/vyana-2bhk-floorplan.png"
                    : "/images/floor-plans/vyana-3bhk-floorplan.png"
                }
                alt={`Vyana ${selectedConfig} Floor Plan The Reserve Kolte Patil`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4 group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-wider text-white/40 bg-black/50 px-3 py-1 rounded-full">
                MahaRERA Approved Layout
              </span>
            </div>

            {/* Config Specs */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">
                  RERA Carpet Dimension
                </span>
                <h3 className="font-serif text-3xl text-white font-bold">
                  {selectedConfig === "2BHK"
                    ? "791 Sq.Ft. (73.49 Sq.M.)"
                    : "1,016 Sq.Ft. (94.39 Sq.M.)"}
                </h3>
                <p className="text-white/60 text-xs font-light mt-2 leading-relaxed">
                  {selectedConfig === "2BHK"
                    ? "Featuring an 18'0\" x 11'0\" living & dining lounge, 12'6\" x 10'6\" master bedroom suite with attached bath, 11'0\" x 10'0\" bedroom 2, dedicated dry utility balcony, and panoramic viewing deck overlooking Mutha river and NDA hills."
                    : "Expansive 21'0\" x 11'6\" living-dining hall, 13'6\" x 11'0\" master bedroom suite with private wardrobe niche, 12'0\" x 10'6\" bedroom 2, 11'0\" x 10'0\" bedroom 3, separate dry utility balcony, and wide river viewing deck."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[#D4AF37] font-bold block mb-1">Indicative Price</span>
                  <p className="text-white font-serif text-lg font-bold">
                    {selectedConfig === "2BHK" ? "₹ 85 L - ₹ 95 L*" : "₹ 1.25 Cr - ₹ 1.45 Cr*"}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[#D4AF37] font-bold block mb-1">Slab-to-Slab</span>
                  <p className="text-white font-serif text-lg font-bold">3.05 Meters (10 Ft)</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[#D4AF37] font-bold block mb-1">Construction</span>
                  <p className="text-white">100% Monolithic Aluform</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[#D4AF37] font-bold block mb-1">Orientation</span>
                  <p className="text-white">100% Vastu Aligned</p>
                </div>
              </div>

              <div className="flex gap-4 mt-2">
                <button
                  onClick={() => setIsConciergeOpen(true)}
                  className="flex-1 py-3.5 rounded-full bg-[#D4AF37] text-[#06160E] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors text-center cursor-pointer"
                >
                  Request Cost Sheet
                </button>
                <Link
                  href="/kolte-patil-the-reserve-floor-plans"
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs tracking-wider transition-colors flex items-center gap-1"
                >
                  All Blueprints →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TOWERS T5, T6, T7 ARCHITECTURAL MATRIX */}
      <section className="py-24 px-6 md:px-12 bg-[#06160E] relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold block mb-3">
              Phase 1 Vertical Engineering
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white">
              Towers T5, T6 &amp; T7 Overview
            </h2>
            <p className="text-white/60 text-sm max-w-2xl mx-auto mt-3 font-light">
              Positioned to maximize Mutha river views, NDA hill breezes, and natural cross-ventilation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                tower: "Tower T5",
                floors: "2B + Stilt + 21 Storeys",
                units: "8 Units Per Floor",
                view: "Mutha River & Resort Pool Vistas",
                status: "RERA Registration PM1261012600748",
                desc: "Direct proximity to the 19,750 sq.ft. signature clubhouse and landscaped arrival court."
              },
              {
                tower: "Tower T6",
                floors: "2B + Stilt + 21 Storeys",
                units: "8 Units Per Floor",
                view: "Panoramic Central Boulevard & Hills",
                status: "Active Plinth & Monolithic Pours",
                desc: "Central enclave position overlooking the pedestrian green boulevard and sports arenas."
              },
              {
                tower: "Tower T7",
                floors: "2B + Stilt + 21 Storeys",
                units: "8 Units Per Floor",
                view: "Uninterrupted NDA Hill Ridge & River",
                status: "Pre-Launch Priority Bookings",
                desc: "Corner vantage tower offering the maximum open-to-sky buffer and quietest residential atmosphere."
              }
            ].map((t, i) => (
              <div
                key={i}
                className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block mb-2">
                    Phase 1 Enclave
                  </span>
                  <h3 className="font-serif text-2xl text-white font-bold mb-4">{t.tower}</h3>
                  <div className="space-y-2 text-xs font-light text-white/70 mb-6">
                    <p><strong className="text-white">Structure:</strong> {t.floors}</p>
                    <p><strong className="text-white">Density:</strong> {t.units}</p>
                    <p><strong className="text-white">Prime Aspect:</strong> {t.view}</p>
                    <p><strong className="text-white">Compliance:</strong> {t.status}</p>
                  </div>
                  <p className="text-white/60 text-xs font-light leading-relaxed mb-6">
                    {t.desc}
                  </p>
                </div>

                <Link
                  href="/kolte-patil-the-reserve-towers"
                  className="w-full py-3 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#06160E] text-white text-xs font-semibold tracking-wider text-center transition-all"
                >
                  View Tower Blueprints →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED MAHARERA CREDENTIAL SECTION */}
      <section className="py-20 px-6 md:px-12 bg-[#05140D] border-t border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-[2.5rem] bg-[#0E2E1D]/50 border border-[#D4AF37]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white p-1 shrink-0 shadow-lg">
              <Image
                src="/images/qr/maharera-qr.png"
                alt="Vyana Phase 1 MahaRERA QR PM1261012600748"
                fill
                sizes="80px"
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block mb-1">
                Government Verified Registration
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-white font-bold">
                MahaRERA: PM1261012600748
              </h3>
              <p className="text-white/60 text-xs font-light mt-1">
                Registered entity: &lsquo;Vyana Phase-I-T5, T6, T7&rsquo; • Survey Nos. 39/41/42/43/44/45/46/59/parts, Vadgaon Khurd, Pune.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/kolte-patil-the-reserve-rera"
              className="px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#06160E] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors text-center shadow-lg"
            >
              Verify Approvals & Escrow
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <RevealFooter />
    </div>
  );
}
