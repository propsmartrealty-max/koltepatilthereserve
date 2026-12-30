"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, MessageCircle, ExternalLink, ShieldCheck } from "lucide-react";
import { useConcierge } from "@/context/ConciergeContext";

export default function RevealFooter() {
  const { setIsConciergeOpen } = useConcierge();

  const googleMapsUrl =
    "https://www.google.com/maps/place/The+Reserve+by+Kolte+Patil/@18.4622871,73.8013712,15z/data=!4m6!3m5!1s0x3bc29503207d73ff:0xbcace0773986e884!8m2!3d18.4622871!4d73.8013712!16s%2Fg%2F11ywbwz1k0";

  return (
    <footer className="relative w-full bg-[#040E09] border-t border-[#D4AF37]/25 text-white z-20 overflow-hidden">
      
      {/* Soft Ambient Light Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-20 pb-16">
        
        {/* TOP BRAND & NEWSLETTER STRIP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10 items-center">
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative h-12 w-28 shrink-0">
              <Image
                src="/kolte-patil-logo.png"
                alt="Kolte Patil The Reserve"
                fill
                sizes="120px"
                className="object-contain object-left filter brightness-110"
              />
            </div>
            <div className="sm:border-l border-white/15 sm:pl-6">
              <span className="font-serif text-2xl tracking-[0.2em] uppercase font-bold text-white block">
                THE RESERVE
              </span>
              <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                Vyana Sector 1 • Sinhgad Road, Pune
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setIsConciergeOpen(true)}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] text-[#06160E] font-sans text-xs font-bold tracking-widest uppercase hover:from-white hover:to-white transition-all duration-300 shadow-lg cursor-pointer text-center"
            >
              Request Cost Sheet & Blueprints
            </button>
            <a
              href="https://wa.me/917744009295?text=Hello%20Kolte%20Patil%20Sales%20Team%2C%20I%20am%20interested%20in%20The%20Reserve%20Sinhgad%20Road."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-full bg-white/5 hover:bg-[#25D366] text-white hover:text-slate-950 font-sans text-xs font-semibold tracking-wider border border-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* MAIN MULTI-COLUMN DIRECTORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-16 border-b border-white/10 text-xs">
          
          {/* Col 1: About Project */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              The Sanctuary
            </span>
            <p className="text-white/70 font-light leading-relaxed">
              A 21.03-acre masterplanned riverside development along the Mutha River at Vadgaon Khurd, Sinhgad Road, Pune. Featuring 2 & 3 BHK residences with 19,750 sq.ft. clubhouse and panoramic NDA hill views.
            </p>
            <div className="flex items-center gap-2 text-[#D4AF37] mt-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-semibold text-[11px]">IGBC Green Pre-Certified</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              Explore
            </span>
            <ul className="space-y-2.5 font-light text-white/75">
              <li><Link href="/kolte-patil-the-reserve-sinhgad-road" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">The Reserve Sinhgad Road</Link></li>
              <li><Link href="/kolte-patil-the-reserve-2-bhk" className="hover:text-[#D4AF37] transition-colors">2 BHK Residences (791 Sq.Ft.)</Link></li>
              <li><Link href="/kolte-patil-the-reserve-3-bhk" className="hover:text-[#D4AF37] transition-colors">3 BHK Residences (1,016 Sq.Ft.)</Link></li>
              <li><Link href="/kolte-patil-the-reserve-4-bhk-jodi" className="hover:text-[#D4AF37] transition-colors">Larger 3 &amp; 4 BHK Jodi Layouts</Link></li>
              <li><Link href="/kolte-patil-the-reserve-nanded-city" className="hover:text-[#D4AF37] transition-colors">The Reserve Near Nanded City</Link></li>
              <li><Link href="/kolte-patil-the-reserve-vadgaon-khurd" className="hover:text-[#D4AF37] transition-colors">The Reserve Vadgaon Khurd</Link></li>
              <li><Link href="/kolte-patil-the-reserve-payment-plan" className="hover:text-[#D4AF37] transition-colors">Payment Plan &amp; Home Loans</Link></li>
              <li><Link href="/kolte-patil-the-reserve-sample-flat" className="hover:text-[#D4AF37] transition-colors">Sample Flat &amp; Experience Centre</Link></li>
              <li><Link href="/kolte-patil-the-reserve-investment" className="hover:text-[#D4AF37] transition-colors">Investment Potential &amp; ROI</Link></li>
              <li><Link href="/overview" className="hover:text-[#D4AF37] transition-colors">The Narrative & Vision</Link></li>
              <li><Link href="/kolte-patil-the-reserve-price" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">Pricing & Cost Sheet</Link></li>
              <li><Link href="/kolte-patil-the-reserve-brochure" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">Download E-Brochure PDF</Link></li>
              <li><Link href="/kolte-patil-the-reserve-rera" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">MahaRERA PM1261012600748</Link></li>
              <li><Link href="/kolte-patil-the-reserve-floor-plans" className="hover:text-[#D4AF37] transition-colors">Vyana 2 & 3 BHK Blueprints</Link></li>
              <li><Link href="/kolte-patil-the-reserve-towers" className="hover:text-[#D4AF37] transition-colors">Towers T5, T6, T7 Guide</Link></li>
              <li><Link href="/kolte-patil-the-reserve-construction-status" className="hover:text-[#D4AF37] transition-colors">Live Construction Progress</Link></li>
              <li><Link href="/kolte-patil-the-reserve-possession-date" className="hover:text-[#D4AF37] transition-colors">Possession & Handover Dates</Link></li>
              <li><Link href="/kolte-patil-the-reserve-master-layout" className="hover:text-[#D4AF37] transition-colors">21-Acre Master Layout</Link></li>
              <li><Link href="/kolte-patil-the-reserve-amenities" className="hover:text-[#D4AF37] transition-colors">The 19,750 Sq.Ft. Clubhouse</Link></li>
              <li><Link href="/the-reserve-sinhgad-road-connectivity" className="hover:text-[#D4AF37] transition-colors">Sinhgad Road Connectivity</Link></li>
              <li><Link href="/kolte-patil-the-reserve-review" className="hover:text-[#D4AF37] transition-colors">Project Review & Pros/Cons</Link></li>
              <li><Link href="/kolte-patil-developers-pune-projects" className="hover:text-[#D4AF37] transition-colors">Kolte-Patil Pune Projects</Link></li>
              <li><Link href="/kolte-patil-kharadi-new-launch" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">Kolte-Patil Kharadi New Launch</Link></li>
              <li><Link href="/the-club" className="hover:text-[#D4AF37] transition-colors">The Club Privileges</Link></li>
              <li><Link href="/kolte-patil-the-reserve-specifications" className="hover:text-[#D4AF37] transition-colors">Architectural Specifications</Link></li>
              <li><Link href="/gallery" className="hover:text-[#D4AF37] transition-colors">Visual Gallery</Link></li>
            </ul>
          </div>

          {/* Col 3: Micro-Market & Location */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              Connectivity
            </span>
            <ul className="space-y-2.5 font-light text-white/75">
              <li><Link href="/kolte-patil-the-reserve-location" className="hover:text-[#D4AF37] transition-colors">Location Overview</Link></li>
              <li><Link href="/kolte-patil-the-reserve-location" className="hover:text-[#D4AF37] transition-colors font-medium text-[#D4AF37]">Sinhgad Road Flyover (12 Mins)</Link></li>
              <li><Link href="/location/nanded-fata" className="hover:text-[#D4AF37] transition-colors">Nanded Fata (3 Mins)</Link></li>
              <li><Link href="/location/swargate" className="hover:text-[#D4AF37] transition-colors">Swargate Metro (15 Mins)</Link></li>
              <li><Link href="/location/kothrud" className="hover:text-[#D4AF37] transition-colors">Kothrud Corridor (15 Mins)</Link></li>
              <li><Link href="/location/pune-ring-road" className="hover:text-[#D4AF37] transition-colors">Upcoming Ring Road Access</Link></li>
              <li><Link href="/compare/the-reserve-vs-nanded-city-pune" className="hover:text-[#D4AF37] transition-colors">The Reserve vs Nanded City</Link></li>
            </ul>
          </div>

          {/* Col 4: Kolte-Patil Universe */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              Kolte-Patil Universe
            </span>
            <ul className="space-y-2.5 font-light text-white/75">
              <li><a href="https://www.koltepatil.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">Corporate Portal <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://www.koltepatil.com/life-republic" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">Life Republic, Hinjewadi</a></li>
              <li><a href="https://www.koltepatil.com/24k" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">24K Luxury, Baner</a></li>
              <li><a href="https://www.koltepatil.com/ivy-estate" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">Ivy Estate, Wagholi</a></li>
              <li><Link href="/developer" className="hover:text-[#D4AF37] transition-colors">3 Decades of Excellence</Link></li>
            </ul>
          </div>

          {/* Col 5: MahaRERA Credential & QR */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              MahaRERA Credential
            </span>

            <Link
              href="/kolte-patil-the-reserve-rera"
              className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 transition-colors flex items-center gap-3 group"
            >
              <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white p-1 shrink-0">
                <Image
                  src="/images/qr/maharera-qr.png"
                  alt="MahaRERA PM1261012600748 QR Code"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1">
                  MahaRERA Reg. <ShieldCheck className="w-2.5 h-2.5 text-[#D4AF37]" />
                </span>
                <span className="font-mono text-xs text-white font-bold tracking-wider mt-0.5">
                  PM1261012600748
                </span>
                <span className="text-[9px] text-[#D4AF37] group-hover:underline mt-1">
                  View Sanctions & Escrow →
                </span>
              </div>
            </Link>

            {/* Sales Office Address */}
            <div className="text-[11px] text-white/70 font-light flex flex-col gap-1.5 pt-1">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Sales Experience Centre
              </span>
              <p>Survey Nos. 39/41/42/43/44/45/46/59/parts, Vadgaon Khurd, Sinhgad Road, Pune - 411041</p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline font-medium text-[11px] flex items-center gap-1 mt-1"
              >
                Open Google Maps Navigation 📍
              </a>
            </div>
          </div>

        </div>

        {/* COMPREHENSIVE PUNE REAL ESTATE & TOWNSHIP KEYWORD ECOSYSTEM DIRECTORY */}
        <div className="py-12 border-b border-white/10 text-xs">
          <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              Pune Real Estate Knowledge Graph &amp; Keyword Ecosystem
            </span>
            <span className="text-[11px] text-white/50 font-light">
              Index of 2 BHK, 3 BHK, 4 BHK, Townships &amp; Micro-Markets across Pune
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[11px] font-light text-white/60">
            {/* Cluster 1: Configurations & Residences */}
            <div className="flex flex-col gap-2">
              <span className="text-white font-medium text-xs text-[#D4AF37] mb-1">Configurations &amp; Living</span>
              <Link href="/vyana" className="hover:text-white transition-colors font-medium text-[#D4AF37]">Vyana Phase 1 Official Portal</Link>
              <Link href="/kolte-patil-vyana-the-reserve" className="hover:text-white transition-colors">Kolte Patil Vyana Sinhgad Road</Link>
              <Link href="/the-residences/2-bhk-pune" className="hover:text-white transition-colors">2 BHK Flats Sinhgad Road (791 Sq.Ft.)</Link>
              <Link href="/the-residences/3-bhk-pune" className="hover:text-white transition-colors">3 BHK Luxury Residences Pune (1,016 Sq.Ft.)</Link>
              <Link href="/the-residences/4-bhk-pune" className="hover:text-white transition-colors">4 BHK Sky Suites &amp; Combined Residences</Link>
              <Link href="/the-residences/5-bhk-pune" className="hover:text-white transition-colors">5 BHK Presidential Sky Mansions</Link>
              <Link href="/the-residences/sky-duplex-pune" className="hover:text-white transition-colors">Luxury Sky Duplexes &amp; Double-Height Voids</Link>
              <Link href="/the-residences/simplex-penthouses-pune" className="hover:text-white transition-colors">Top-Floor Simplex Penthouses</Link>
              <Link href="/the-residences/vastu-compliant-homes" className="hover:text-white transition-colors">100% Vastu Compliant Homes Pune</Link>
              <Link href="/kolte-patil-the-reserve-floor-plans" className="hover:text-white transition-colors">Vyana Phase 1 Architectural Blueprints</Link>
              <Link href="/kolte-patil-the-reserve-price" className="hover:text-white transition-colors">Itemized Price List &amp; Cost Sheet</Link>
            </div>

            {/* Cluster 2: West Pune, Hinjewadi & PCMC */}
            <div className="flex flex-col gap-2">
              <span className="text-white font-medium text-xs text-[#D4AF37] mb-1">West Pune, Hinjewadi &amp; PCMC</span>
              <Link href="/compare/the-reserve-vs-life-republic-hinjewadi-mahalunge" className="hover:text-white transition-colors">The Reserve vs Life Republic Hinjewadi</Link>
              <Link href="/compare/the-reserve-vs-pride-purple-park-titan-hinjewadi" className="hover:text-white transition-colors">The Reserve vs Pride Purple Park Titan</Link>
              <Link href="/compare/the-reserve-vs-mahindra-happinest-tathawade" className="hover:text-white transition-colors">The Reserve vs Mahindra Happinest Tathawade</Link>
              <Link href="/location/hinjewadi" className="hover:text-white transition-colors">Hinjewadi IT Parks Reverse Commute</Link>
              <Link href="/location/mahalunge" className="hover:text-white transition-colors">Mahalunge Township vs Riverside Luxury</Link>
              <Link href="/location/baner" className="hover:text-white transition-colors">Baner Real Estate Alternative</Link>
              <Link href="/location/wakad" className="hover:text-white transition-colors">Wakad &amp; Western Bypass Transit</Link>
              <Link href="/location/pashan" className="hover:text-white transition-colors">Flats in Pashan vs The Reserve</Link>
              <Link href="/location/sus" className="hover:text-white transition-colors">Flats in Sus &amp; Sus-Pashan Road</Link>
              <Link href="/location/ravet" className="hover:text-white transition-colors">Ravet &amp; PCMC Express Corridor</Link>
            </div>

            {/* Cluster 3: South, Central & East Pune Corridors */}
            <div className="flex flex-col gap-2">
              <span className="text-white font-medium text-xs text-[#D4AF37] mb-1">South, Central &amp; East Pune</span>
              <Link href="/kolte-patil-the-reserve-location" className="hover:text-white transition-colors">Operational Sinhgad Road Flyover</Link>
              <Link href="/location/warje" className="hover:text-white transition-colors">Warje River Bridge (6 Mins)</Link>
              <Link href="/location/kothrud" className="hover:text-white transition-colors">Kothrud Corridor via Rajaram Bridge (12 Mins)</Link>
              <Link href="/location/erandwane" className="hover:text-white transition-colors">Erandwane Luxury Upgrade (14 Mins)</Link>
              <Link href="/location/sahakar-nagar" className="hover:text-white transition-colors">Sahakar Nagar &amp; Padmavati (10 Mins)</Link>
              <Link href="/location/swargate" className="hover:text-white transition-colors">Swargate Metro Station (12 Mins)</Link>
              <Link href="/location/mukund-nagar" className="hover:text-white transition-colors">Mukund Nagar &amp; Gultekdi</Link>
              <Link href="/location/koregaon-park" className="hover:text-white transition-colors">Koregaon Park vs The Reserve</Link>
              <Link href="/location/magarpatta-city" className="hover:text-white transition-colors">Magarpatta City &amp; Hadapsar IT Belt</Link>
              <Link href="/location/keshav-nagar" className="hover:text-white transition-colors">Keshav Nagar &amp; Kharadi Bypass</Link>
            </div>

            {/* Cluster 4: NRI, Research & Approvals */}
            <div className="flex flex-col gap-2">
              <span className="text-white font-medium text-xs text-[#D4AF37] mb-1">Guides, Research &amp; Approvals</span>
              <Link href="/guides/pune-real-estate-master-investment-guide-2026" className="hover:text-white transition-colors font-medium text-[#D4AF37]">2026 Pune Real Estate Master Guide</Link>
              <Link href="/compare/the-reserve-vs-pune-real-estate-micro-markets-comparison" className="hover:text-white transition-colors">The Reserve vs Entire Pune Real Estate</Link>
              <Link href="/compare/the-reserve-sinhgad-road-vs-kothrud-erandwane-properties" className="hover:text-white transition-colors">The Reserve vs Kothrud / Erandwane</Link>
              <Link href="/guides/kothrud-erandwane-homebuyers-upgrade-guide-sinhgad-road" className="hover:text-white transition-colors">Kothrud &amp; Erandwane Upgrade Manual</Link>
              <Link href="/guides/warje-karve-nagar-to-sinhgad-road-luxury-homes" className="hover:text-white transition-colors">Warje &amp; Karve Nagar Upgrade Guide</Link>
              <Link href="/investment/nri-homes-dubai-gulf-usa" className="hover:text-white transition-colors">NRI Real Estate (Dubai, Gulf, USA)</Link>
              <Link href="/kolte-patil-the-reserve-rera" className="hover:text-white transition-colors font-medium text-[#D4AF37]">MahaRERA PM1261012600748 Hub</Link>
              <Link href="/blog" className="hover:text-white transition-colors">Real Estate Editorial &amp; Blog</Link>
              <Link href="/insights" className="hover:text-white transition-colors">Market Intelligence &amp; Reports</Link>
              <Link href="/tools/emi-calculator" className="hover:text-white transition-colors">Home Loan EMI Calculator</Link>
            </div>
          </div>
        </div>

        {/* GOOGLE & MAHARERA COMPLIANCE DISCLAIMER */}
        <div className="py-8 text-[11px] text-white/65 leading-relaxed max-w-5xl mx-auto text-center font-light border-b border-white/10 space-y-2">
          <p>
            <strong className="text-[#D4AF37] font-semibold uppercase tracking-wider">Disclaimer:</strong>{" "}
            This website (https://koltepatil.digital) is an independent informational and marketing portal for{" "}
            <strong className="text-white/90 font-medium">Kolte Patil The Reserve</strong> at Vadgaon Khurd, Sinhgad Road, Pune, and is not the official corporate website of the promoter. The Phase I enclave is registered with MahaRERA under{" "}
            <strong className="text-white/90 font-medium">Vyana Phase-I — Towers T5, T6 &amp; T7 (MahaRERA Reg. No: PM1261012600748)</strong>, verifiable at{" "}
            <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] underline hover:text-white">
              maharera.maharashtra.gov.in
            </a>.
          </p>
          <p>
            All floor plans, carpet areas, indicative prices, renders, visuals, distances, and amenities are for general informational purposes only and do not constitute an offer or legal contract. Prices and unit availability are subject to change without prior notice as per official cost sheets and statutory RERA approvals.
          </p>
        </div>

        {/* BOTTOM COPYRIGHT & LEGAL LINKS */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-white/50 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Kolte Patil The Reserve All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#D4AF37] transition-colors py-1.5 inline-block">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#D4AF37] transition-colors py-1.5 inline-block">Terms of Use</Link>
            <Link href="/faq" className="hover:text-[#D4AF37] transition-colors py-1.5 inline-block">FAQs</Link>
            <Link href="/kolte-patil-the-reserve-contact" className="hover:text-[#D4AF37] transition-colors py-1.5 inline-block">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
