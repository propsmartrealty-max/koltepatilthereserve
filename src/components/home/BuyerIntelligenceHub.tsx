"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, ShieldCheck, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";

type UnitType = "2BHK" | "3BHK";
type BuyerPersona = "families" | "it" | "nri";

const UNIT_PRESETS: Record<UnitType, { label: string; carpet: string; basePriceLakhs: number }> = {
  "2BHK": { label: "Vyana 2 BHK", carpet: "791 sq.ft.", basePriceLakhs: 85 },
  "3BHK": { label: "Vyana 3 BHK", carpet: "1,016 sq.ft.", basePriceLakhs: 125 },
};

const PERSONA_CORRIDORS: Record<
  BuyerPersona,
  {
    label: string;
    summary: string;
    points: { corridor: string; time: string; catalyst: string; href: string }[];
  }
> = {
  families: {
    label: "Kothrud & Legacy Pune",
    summary: "Upgrade from congested inner-city lanes to a 21.03-acre riverside gated community with 70%+ open greens.",
    points: [
      { corridor: "Kothrud & Karve Nagar", time: "15 mins", catalyst: "Direct connectivity via Warje–Sinhgad Flyover", href: "/location/kothrud" },
      { corridor: "Swargate Metro Hub", time: "12 mins", catalyst: "Pune Metro Purple Line & Multi-Modal Terminal", href: "/location/swargate" },
      { corridor: "Erandwane & Deccan", time: "18 mins", catalyst: "Signal-free corridor via Sinhgad Road Elevated Flyover", href: "/location/erandwane" },
    ],
  },
  it: {
    label: "IT & West Pune",
    summary: "Cut commute stress while securing 2x larger carpet areas and lower price-per-sq.ft. than Baner or Hinjewadi.",
    points: [
      { corridor: "Warje & Mumbai-Bengaluru Hwy", time: "7 mins", catalyst: "Instant NH-48 bypass access to West Pune", href: "/location/warje" },
      { corridor: "Hinjewadi & Mahalunge", time: "28 mins", catalyst: "Upcoming Pune Outer Ring Road rapid link", href: "/compare/the-reserve-vs-life-republic-hinjewadi-mahalunge" },
      { corridor: "Magarpatta & Hadapsar", time: "32 mins", catalyst: "Direct Katraj–Swargate–Hadapsar arterial route", href: "/location/magarpatta-city" },
    ],
  },
  nri: {
    label: "NRI & Capital Growth",
    summary: "Publicly listed developer (NSE: KOLTEPATIL) with RERA escrow governance and dual infrastructure appreciation.",
    points: [
      { corridor: "Pune Ring Road Junction", time: "5 mins", catalyst: "High-appreciation infrastructure belt at Vadgaon Khurd", href: "/guides/pune-real-estate-master-investment-guide-2026" },
      { corridor: "NRI Advisory & POA Desk", time: "Zero-Friction", catalyst: "Dedicated FEMA-compliant digital booking & documentation", href: "/investment/nri-homes-dubai-gulf-usa" },
      { corridor: "Pune Airport (Lohegaon)", time: "40 mins", catalyst: "Seamless connectivity for Gulf, US & Singapore NRIs", href: "/guides/nri-homebuyer-guide-pune-real-estate-dubai-usa-singapore" },
    ],
  },
};

export default function BuyerIntelligenceHub() {
  const [unit, setUnit] = useState<UnitType>("3BHK");
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [femaleOwner, setFemaleOwner] = useState<boolean>(true);
  const [persona, setPersona] = useState<BuyerPersona>("families");

  const calc = useMemo(() => {
    const baseRupees = UNIT_PRESETS[unit].basePriceLakhs * 100000;
    const stampRate = femaleOwner ? 0.06 : 0.07; // PMC 7% standard, 6% with 1% female rebate
    const stampDuty = Math.round(baseRupees * stampRate);
    const registration = 30000; // Maharashtra statutory cap
    const loanAmount = Math.round(baseRupees * (1 - downPaymentPct / 100));
    const monthlyRate = 0.085 / 12; // 8.5% p.a. benchmark
    const months = 20 * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = Math.round((loanAmount * monthlyRate * factor) / (factor - 1));

    return {
      baseLakhs: UNIT_PRESETS[unit].basePriceLakhs,
      stampDutyLakhs: (stampDuty / 100000).toFixed(2),
      registration,
      loanLakhs: (loanAmount / 100000).toFixed(1),
      emiFormatted: emi.toLocaleString("en-IN"),
      stampRatePct: femaleOwner ? "6%" : "7%",
    };
  }, [unit, downPaymentPct, femaleOwner]);

  const activePersona = PERSONA_CORRIDORS[persona];

  return (
    <section
      aria-labelledby="buyer-intelligence-heading"
      className="py-20 md:py-28 px-6 md:px-12 bg-[#071A10] border-t border-white/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header with Google Helpful Content E-E-A-T Attribution */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-semibold uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Pune Homebuyer Intelligence • MahaRERA PM1261012600748
            </div>
            <h2 id="buyer-intelligence-heading" className="font-serif text-3xl md:text-5xl text-white tracking-tight">
              Interactive Cost, EMI &amp; Pune Commute Planner
            </h2>
            <p className="text-sm md:text-base text-[#C8D6CF] leading-relaxed">
              Transparent, decision-ready numbers for Pune buyers—calculate PMC stamp duty, female-owner rebates, and monthly EMI alongside real commute times.
            </p>
          </div>
          <div className="text-xs text-white/60 space-y-1 shrink-0">
            <p>Jurisdiction: <span className="text-white font-medium">PMC (Pune Municipal Corp)</span></p>
            <p>Benchmark Home Loan: <span className="text-white font-medium">8.5% p.a. • 20 Yrs</span></p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Interactive EMI & Stamp Duty Estimator */}
          <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-[#0B2316] border border-[#D4AF37]/25 shadow-2xl space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-xl md:text-2xl text-white">Live EMI &amp; Stamp Duty Estimator</h3>
              </div>
              <Link
                href="/tools/emi-calculator"
                className="text-xs text-[#D4AF37] hover:text-white flex items-center gap-1 transition-colors"
              >
                Full Calculator <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Unit Selector */}
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(UNIT_PRESETS) as UnitType[]).map((key) => {
                const active = unit === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setUnit(key)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#D4AF37] text-[#06160E] border-[#D4AF37] font-semibold"
                        : "bg-white/5 text-white border-white/10 hover:border-[#D4AF37]/40"
                    }`}
                  >
                    <div className="text-xs uppercase tracking-wider opacity-80">{UNIT_PRESETS[key].carpet}</div>
                    <div className="text-base font-bold mt-0.5">{UNIT_PRESETS[key].label}</div>
                    <div className="text-xs mt-1 opacity-90">From ₹{UNIT_PRESETS[key].basePriceLakhs} Lacs*</div>
                  </button>
                );
              })}
            </div>

            {/* Down Payment Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-white/80">
                <span>Down Payment Contribution</span>
                <span className="text-[#D4AF37] font-bold">{downPaymentPct}%</span>
              </div>
              <input
                type="range"
                min={15}
                max={45}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                aria-label="Down payment percentage"
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            {/* Female Co-Owner Toggle */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 cursor-pointer">
              <span className="text-xs md:text-sm text-white/90">
                Female Owner / Co-Owner (1% Maharashtra Rebate)
              </span>
              <input
                type="checkbox"
                checked={femaleOwner}
                onChange={(e) => setFemaleOwner(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37]"
              />
            </label>

            {/* Live Output Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[#06160E] border border-white/10">
                <div className="text-[11px] text-white/60">Est. Monthly EMI</div>
                <div className="text-lg md:text-xl font-bold text-[#D4AF37] mt-1">₹{calc.emiFormatted}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#06160E] border border-white/10">
                <div className="text-[11px] text-white/60">Stamp Duty ({calc.stampRatePct})</div>
                <div className="text-lg md:text-xl font-bold text-white mt-1">₹{calc.stampDutyLakhs} L</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#06160E] border border-white/10">
                <div className="text-[11px] text-white/60">Loan ({100 - downPaymentPct}%)</div>
                <div className="text-lg md:text-xl font-bold text-white mt-1">₹{calc.loanLakhs} L</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <Link href="/kolte-patil-the-reserve-price" className="text-[#D4AF37] hover:underline flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> View Full Cost Sheet
              </Link>
              <Link href="/tools/stamp-duty-calculator" className="text-white/75 hover:text-[#D4AF37] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Detailed Stamp Duty Tool
              </Link>
            </div>
          </div>

          {/* Right: Interactive Pune Micro-Market Commute Matrix */}
          <div className="lg:col-span-6 p-6 md:p-8 rounded-3xl bg-[#0B2316] border border-white/10 shadow-2xl space-y-6">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-xl md:text-2xl text-white">Pune Corridor &amp; ROI Explorer</h3>
            </div>

            {/* Persona Tabs */}
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PERSONA_CORRIDORS) as BuyerPersona[]).map((key) => {
                const active = persona === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPersona(key)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#D4AF37] text-[#06160E]"
                        : "bg-white/5 text-white/75 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {PERSONA_CORRIDORS[key].label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs md:text-sm text-[#C8D6CF] leading-relaxed">{activePersona.summary}</p>

            <div className="space-y-3">
              {activePersona.points.map((item) => (
                <Link
                  key={item.corridor}
                  href={item.href}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-[#06160E] border border-white/10 hover:border-[#D4AF37]/50 transition-all"
                >
                  <div className="space-y-1 pr-4">
                    <div className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                      {item.corridor}
                    </div>
                    <div className="text-xs text-white/60">{item.catalyst}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-bold">
                      {item.time}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
