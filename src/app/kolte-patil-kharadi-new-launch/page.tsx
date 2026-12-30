import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Building2, CheckCircle2, Compass, MapPin, ShieldCheck, Sparkles, Train } from "lucide-react";
import KharadiLeadForm from "@/components/kharadi/KharadiLeadForm";

export const metadata: Metadata = {
  title: "Kolte Patil Kharadi New Launch Pune | Luxury 2, 3 & 4 BHK Near EON IT Park",
  description:
    "Explore Kolte Patil Kharadi New Launch in East Pune near EON IT Park & World Trade Center Pune. Priority registration for luxury 2, 3 & 4 BHK residences, floor plans, pre-launch pricing & East Pune connectivity.",
  keywords: [
    "Kolte Patil Kharadi New Launch",
    "Kolte Patil Kharadi Pune",
    "Kolte Patil New Launch Kharadi",
    "Kolte Patil Upcoming Project Kharadi",
    "2 BHK Flats in Kharadi Pune",
    "3 BHK Luxury Flats in Kharadi",
    "4 BHK Apartments Near EON IT Park Kharadi",
    "New Residential Projects in Kharadi Pune 2026",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-kharadi-new-launch",
    languages: {
      "en-IN": "https://koltepatil.digital/kolte-patil-kharadi-new-launch",
      "x-default": "https://koltepatil.digital/kolte-patil-kharadi-new-launch",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://koltepatil.digital/kolte-patil-kharadi-new-launch",
    title: "Kolte Patil Kharadi New Launch | East Pune IT Corridor Residences",
    description:
      "Dedicated East Pune portal for Kolte Patil Kharadi New Launch near EON IT Park & WTC Pune. Request pre-launch floor plans, cost sheet & priority EOI access.",
    siteName: "Kolte Patil Kharadi New Launch",
    images: [
      {
        url: "/images/gallery/architectural-grandeur.jpg",
        width: 1200,
        height: 630,
        alt: "Kolte Patil Kharadi New Launch East Pune",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const kharadiLandmarks = [
  { name: "EON IT Park (Phase I & II)", distance: "5 Mins", category: "IT & SEZ Hub" },
  { name: "World Trade Center (WTC) Pune", distance: "6 Mins", category: "Global Business" },
  { name: "Gera Commerzone & IT Tower", distance: "6 Mins", category: "Tech Campus" },
  { name: "Kharadi-Hadapsar Bypass / Magarpatta", distance: "10 Mins", category: "Arterial Corridor" },
  { name: "Viman Nagar & Phoenix Marketcity", distance: "12 Mins", category: "Retail & Lifestyle" },
  { name: "Kalyani Nagar & Ramwadi Metro", distance: "14 Mins", category: "Aqua Line Metro" },
  { name: "Pune International Airport (Lohegaon)", distance: "18 Mins", category: "Air Connectivity" },
  { name: "Koregaon Park Annexe", distance: "15 Mins", category: "Fine Dining & Social" },
];

const kharadiFaqs = [
  {
    question: "Where is the Kolte Patil Kharadi New Launch located in Pune?",
    answer:
      "The upcoming Kolte-Patil residential launch is situated in Kharadi, East Pune — positioned close to EON IT Park, World Trade Center Pune, Gera Commerzone, and the Kharadi-Viman Nagar arterial belt.",
  },
  {
    question: "What apartment configurations are planned for Kolte Patil Kharadi New Launch?",
    answer:
      "The East Pune Kharadi development is planned around spacious 2 BHK, 3 BHK, and select larger-format 4 BHK residences tailored for IT professionals, executives, and NRI investors. Register for the official unit matrix upon RERA release.",
  },
  {
    question: "How can I verify the MahaRERA number and official cost sheet for Kharadi?",
    answer:
      "MahaRERA registration, sanctioned floor plans, and official all-inclusive cost sheets are shared directly with registered priority applicants as each phase opens. Submit the priority dossier form on this page to receive verified documents.",
  },
  {
    question: "Why is Kharadi considered East Pune's highest rental-yield corridor?",
    answer:
      "Home to EON IT Park, World Trade Center, and Barclays/UBS/Credit Suisse campuses, Kharadi commands consistent corporate tenant demand, strong resale liquidity, and quick access to Pune International Airport and the Aqua Line Metro.",
  },
];

export default function KoltePatilKharadiNewLaunchPage() {
  const canonicalUrl = "https://koltepatil.digital/kolte-patil-kharadi-new-launch";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Kolte Patil Kharadi New Launch Pune | East Pune Luxury Residences",
        description:
          "Standalone official overview for Kolte-Patil Kharadi New Launch near EON IT Park and World Trade Center, East Pune.",
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://koltepatil.digital/#website" },
        mainEntity: { "@id": `${canonicalUrl}#residence-entity` },
      },
      {
        "@type": "ApartmentComplex",
        "@id": `${canonicalUrl}#residence-entity`,
        name: "Kolte Patil Kharadi New Launch",
        description:
          "Upcoming residential development by Kolte-Patil Developers Ltd in Kharadi, East Pune near EON IT Park and World Trade Center.",
        url: canonicalUrl,
        image: "https://koltepatil.digital/images/gallery/architectural-grandeur.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kharadi IT Corridor, Near EON IT Park",
          addressLocality: "Kharadi, Pune",
          addressRegion: "Maharashtra",
          postalCode: "411014",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "18.5515",
          longitude: "73.9498",
        },
        brand: {
          "@type": "Brand",
          name: "Kolte-Patil Developers Ltd",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://koltepatil.digital/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kolte Patil Kharadi New Launch",
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: kharadiFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="relative bg-[#06160E] text-[#FBF9F5] min-h-screen flex flex-col">
      <Script
        id="schema-kolte-patil-kharadi-new-launch"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1 container mx-auto px-6 py-32 md:py-40 max-w-6xl">
        {/* Hero Header */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] uppercase tracking-[0.2em] font-bold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>East Pune IT Corridor • Kharadi 411014 • Standalone Entity</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-tight mb-6">
            Kolte Patil Kharadi New Launch, Pune
          </h1>

          <p className="text-white/75 text-base md:text-lg max-w-3xl leading-relaxed font-light mb-8">
            An independent East Pune residential launch by{" "}
            <strong className="text-white font-medium">Kolte-Patil Developers Ltd (NSE: KOLTEPATIL)</strong>{" "}
            in Kharadi — minutes from EON IT Park, World Trade Center Pune, and Pune International Airport. Register for pre-launch floor plans, unit availability, and official cost sheets.
          </p>
        </header>

        {/* Key Metrics */}
        <section
          aria-label="Kharadi Launch Highlights"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14"
        >
          <div className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
            <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-bold block mb-1">
              Micro-Market
            </span>
            <div className="font-serif text-2xl text-white font-semibold mb-1">Kharadi, East Pune</div>
            <p className="text-xs text-white/60">Prime IT &amp; Global Capability Centre hub (411014)</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
            <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-bold block mb-1">
              Planned Formats
            </span>
            <div className="font-serif text-2xl text-white font-semibold mb-1">2, 3 &amp; 4 BHK</div>
            <p className="text-xs text-white/60">Modern high-rise residences &amp; podium lifestyle</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
            <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-bold block mb-1">
              Tech Park Access
            </span>
            <div className="font-serif text-2xl text-white font-semibold mb-1">5 Mins EON IT</div>
            <p className="text-xs text-white/60">Walk-to-work &amp; WTC Pune proximity</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
            <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-bold block mb-1">
              Developer Legacy
            </span>
            <div className="font-serif text-2xl text-white font-semibold mb-1">33+ Years</div>
            <p className="text-xs text-white/60">NSE/BSE listed Grade-A Pune builder</p>
          </div>
        </section>

        {/* Priority Registration Card */}
        <section
          aria-label="Priority Pre-Launch Registration"
          className="mb-14 p-8 md:p-10 rounded-3xl bg-[#081E13] border border-[#D4AF37]/30 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block">
                Priority EOI &amp; Pre-Launch Access
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold">
                Request Kharadi Launch Brochure &amp; Floor Plans
              </h2>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Receive verified MahaRERA updates, tower layouts, and early-bird pre-launch pricing for Kolte-Patil&apos;s upcoming Kharadi development directly from our East Pune desk.
              </p>
              <ul className="space-y-2 text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Independent East Pune project dossier (separate from Sinhgad Road)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Priority unit selection &amp; NRI remote booking assistance</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <KharadiLeadForm />
            </div>
          </div>
        </section>

        {/* East Pune Connectivity & Investment Thesis */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          <div className="p-8 rounded-3xl bg-[#081E13]/80 border border-white/10">
            <div className="flex items-center gap-2.5 mb-4">
              <MapPin className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-serif text-2xl text-white font-semibold">
                Kharadi IT Corridor &amp; Transit Distances
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {kharadiLandmarks.map((lm) => (
                <div
                  key={lm.name}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between"
                >
                  <span className="text-xs font-medium text-white">{lm.name}</span>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[11px] text-white/55">{lm.category}</span>
                    <span className="text-[11px] text-[#D4AF37] font-semibold">{lm.distance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-[#081E13]/80 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Compass className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="font-serif text-2xl text-white font-semibold">
                  Why Invest in Kolte-Patil Kharadi
                </h2>
              </div>
              <p className="text-sm text-white/75 leading-relaxed font-light mb-5">
                Kharadi remains East Pune&apos;s premier employment magnet, anchored by EON Free Zone, World Trade Center, and Fortune 500 technology campuses. Limited Grade-A residential supply near EON IT Park supports strong rental yields and steady capital appreciation.
              </p>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Direct proximity to Kharadi IT hubs, Viman Nagar &amp; Kalyani Nagar</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>High corporate tenant absorption for 2 &amp; 3 BHK residences</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Train className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>Seamless Aqua Line Metro (Ramwadi) &amp; Pune Airport access</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
              <span>Also exploring South-West Pune?</span>
              <Link
                href="/kolte-patil-developers-pune-projects"
                className="text-[#D4AF37] font-semibold hover:underline"
              >
                View Kolte-Patil Pune Portfolio →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section aria-label="Kharadi New Launch FAQs" className="mb-10">
          <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-6">
            Frequently Asked Questions — Kolte Patil Kharadi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kharadiFaqs.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
                <h3 className="font-serif text-lg text-[#D4AF37] font-medium mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed font-light">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
