import React from "react";
import Link from "next/link";
import Script from "next/script";
import { Calendar, MessageCircle, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import InternalLinkingMesh from "@/components/seo/InternalLinkingMesh";
import { LANDMARK_CONNECTIVITY_18, AMENITY_CLUSTERS_27 } from "@/lib/keywordEcosystem";

export interface SerpClusterHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface SerpClusterFaq {
  question: string;
  answer: string;
}

export interface SerpClusterProps {
  canonicalPath: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  highlights: SerpClusterHighlight[];
  bodySections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  faqs: SerpClusterFaq[];
  relatedLinks: Array<{ title: string; url: string }>;
}

export default function SerpClusterPage({
  canonicalPath,
  eyebrow,
  h1,
  subtitle,
  highlights,
  bodySections,
  faqs,
  relatedLinks,
}: SerpClusterProps) {
  const canonicalUrl = `https://koltepatil.digital${canonicalPath}`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: h1,
        description: subtitle,
        isPartOf: { "@id": "https://koltepatil.digital/#website" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://koltepatil.digital/" },
          { "@type": "ListItem", position: 2, name: h1, item: canonicalUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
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
        id={`schema-${canonicalPath.replace(/\W+/g, "-")}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <main className="flex-1 container mx-auto px-6 py-32 md:py-40 max-w-6xl">
        {/* Hero */}
        <header className="mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] uppercase tracking-[0.2em] font-bold mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-semibold text-white tracking-tight leading-tight mb-6">
            {h1}
          </h1>
          <p className="text-white/75 text-base md:text-lg max-w-3xl leading-relaxed font-light mb-8">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/kolte-patil-the-reserve-contact"
              className="px-7 py-3.5 bg-[#D4AF37] text-[#06160E] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Private Site Visit</span>
            </Link>
            <a
              href="https://wa.me/917744009295?text=Hello%20Kolte%20Patil%20Team%2C%20please%20share%20the%20official%20Vyana%20Phase%201%20brochure%2C%20floor%20plans%20and%20cost%20sheet."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white/5 border border-white/20 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-[#06160E] transition-colors inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Cost Sheet</span>
            </a>
          </div>
        </header>

        {/* Key Metrics */}
        <section aria-label="Verified Project Highlights" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {highlights.map((item) => (
            <div key={item.label} className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
              <span className="text-[11px] uppercase tracking-wider text-[#D4AF37] font-bold block mb-1">
                {item.label}
              </span>
              <div className="font-serif text-xl md:text-2xl text-white font-semibold mb-1.5">
                {item.value}
              </div>
              <p className="text-xs text-white/60 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </section>

        {/* Editorial Content Sections */}
        <div className="space-y-8 mb-14">
          {bodySections.map((sec) => (
            <section key={sec.heading} className="p-8 rounded-3xl bg-[#081E13]/70 border border-white/10">
              <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-4">
                {sec.heading}
              </h2>
              <div className="space-y-3 text-white/75 text-sm md:text-base leading-relaxed font-light">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Landmarks & Amenities Snapshot */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          <div className="p-7 rounded-3xl bg-[#081E13] border border-white/10">
            <h2 className="font-serif text-xl text-white font-semibold mb-4">
              Sinhgad Road &amp; Pune Connectivity Corridors
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LANDMARK_CONNECTIVITY_18.slice(0, 10).map((lm) => (
                <Link
                  key={lm.name}
                  href={`/location/${lm.slug}`}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 text-xs transition-colors"
                >
                  <span className="text-white">{lm.name}</span>
                  <span className="text-[#D4AF37]">{lm.corridor}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-[#081E13] border border-white/10">
            <h2 className="font-serif text-xl text-white font-semibold mb-4">
              21.03-Acre Resort Amenities &amp; Lifestyle
            </h2>
            <div className="flex flex-wrap gap-2">
              {AMENITY_CLUSTERS_27.map((am) => (
                <Link
                  key={am}
                  href="/kolte-patil-the-reserve-amenities"
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
                >
                  {am}
                </Link>
              ))}
            </div>
            <Link
              href="/kolte-patil-the-reserve-floor-plans"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] font-bold hover:text-white transition-colors"
            >
              <span>Inspect 2 &amp; 3 BHK Floor Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section aria-label="Frequently Asked Questions" className="mb-14">
          <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-6">
            Key Buyer Questions &amp; RERA Answers
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl bg-[#081E13] border border-white/10">
                <h3 className="font-serif text-lg text-[#D4AF37] font-medium mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed font-light">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <InternalLinkingMesh
          title="Explore Related Kolte Patil The Reserve Pages"
          links={relatedLinks}
        />
      </main>
    </div>
  );
}
