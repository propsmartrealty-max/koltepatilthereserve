import React from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Calendar, MessageCircle, ShieldCheck, CheckCircle2 } from "lucide-react";
import InternalLinkingMesh from "@/components/seo/InternalLinkingMesh";

export interface SerpClusterHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface SerpClusterFaq {
  question: string;
  answer: string;
}

export interface SerpClusterTable {
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export interface SerpClusterPhoto {
  src: string;
  alt: string;
  caption: string;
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
  dataTable?: SerpClusterTable;
  galleryPhotos?: SerpClusterPhoto[];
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
  dataTable,
  galleryPhotos,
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
        inLanguage: "en-IN",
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

        {/* Page-Specific Data Table (Floor-Rise, CLP Milestones, or Neighborhood Comparison) */}
        {dataTable && (
          <section aria-label={dataTable.title} className="mb-14 p-8 rounded-3xl bg-[#081E13] border border-[#D4AF37]/25 shadow-xl">
            <h2 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-2">
              {dataTable.title}
            </h2>
            {dataTable.subtitle && (
              <p className="text-white/65 text-xs md:text-sm font-light mb-6">
                {dataTable.subtitle}
              </p>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm text-white/85 border-collapse">
                <thead>
                  <tr className="border-b border-[#D4AF37]/30 text-[#D4AF37] uppercase tracking-wider text-[11px]">
                    {dataTable.headers.map((h) => (
                      <th key={h} className="py-3 pr-4 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-light">
                  {dataTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.03] transition-colors">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3.5 pr-4 ${cIdx === 0 ? "font-medium text-white" : "text-white/75"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Page-Specific Photography / Blueprints */}
        {galleryPhotos && galleryPhotos.length > 0 && (
          <section aria-label="Project Visuals & Blueprints" className="mb-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {galleryPhotos.map((photo) => (
                <figure key={photo.src} className="rounded-3xl overflow-hidden bg-[#081E13] border border-white/10">
                  <div className="relative aspect-[16/10] w-full bg-black/40">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-6 py-4 text-xs text-white/75 font-light border-t border-white/10">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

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
