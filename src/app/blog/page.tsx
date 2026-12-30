import type { Metadata } from "next";
import Script from "next/script";
import { getAllInsights, getAllGuides, getAllCompares } from "@/lib/mdx";
import InternalLinkingMesh from "@/components/seo/InternalLinkingMesh";
import BlogDirectory, { BlogArticleItem } from "@/components/blog/BlogDirectory";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Pune Real Estate Editorial & Market Reports | Kolte Patil The Reserve",
  description: "Official real estate research, buyer guides, and micro-market comparisons for Pune. Deep intelligence on Sinhgad Road, Hinjewadi, Baner, Mahalunge, and Kolte Patil The Reserve.",
  keywords: [
    "Pune Real Estate Blog",
    "Kolte Patil The Reserve Articles",
    "Sinhgad Road Property Guide",
    "Hinjewadi vs Sinhgad Road Comparison",
    "Pune Luxury Apartments Analysis 2026",
    "MahaRERA PM1261012600748 Guides"
  ],
  alternates: {
    canonical: "https://koltepatil.digital/blog",
    languages: {
      "en-IN": "https://koltepatil.digital/blog",
      "x-default": "https://koltepatil.digital/blog",
    },
  },
};

export default function BlogPage() {
  const insights = getAllInsights();
  const guides = getAllGuides();
  const compares = getAllCompares();

  const allArticles: BlogArticleItem[] = [
    ...guides.map((g) => ({
      url: `/guides/${g.slug}`,
      type: "Master Guide" as const,
      title: g.meta.title,
      excerpt: g.meta.excerpt,
      date: g.meta.date,
      category: g.meta.category,
    })),
    ...insights.map((i) => ({
      url: `/insights/${i.slug}`,
      type: "Market Insight" as const,
      title: i.meta.title,
      excerpt: i.meta.excerpt,
      date: i.meta.date,
      category: i.meta.category,
    })),
    ...compares.map((c) => ({
      url: `/compare/${c.slug}`,
      type: "Project Comparison" as const,
      title: c.meta.title,
      excerpt: c.meta.excerpt,
      date: c.meta.date,
      category: c.meta.category,
    })),
  ].sort((a, b) => (new Date(a.date) > new Date(b.date) ? -1 : 1));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "The Reserve by Kolte Patil Real Estate Journal",
    "description": "Comprehensive market intelligence, architectural perspectives, and micro-market guides for Pune real estate.",
    "url": "https://koltepatil.digital/blog",
    "publisher": {
      "@type": "Organization",
      "name": "Kolte Patil The Reserve",
      "logo": "https://koltepatil.digital/kolte-patil-logo.png"
    },
    "blogPost": allArticles.map((art) => ({
      "@type": "BlogPosting",
      "headline": art.title,
      "description": art.excerpt,
      "url": `https://koltepatil.digital${art.url}`,
      "datePublished": art.date,
      "author": {
        "@type": "Organization",
        "name": "Kolte-Patil Research Desk"
      }
    }))
  };

  return (
    <div className="relative bg-[#06160E] text-white selection:bg-[#D4AF37] selection:text-[#06160E] min-h-screen">
      <Script
        id="blog-aggregate-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 px-6 md:px-12 border-b border-white/10 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E2E1D] border border-[#D4AF37]/30 mb-6 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-sans text-[10px] md:text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold">
              Research & Editorial Journal • Pune Real Estate 2026
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white tracking-tight leading-tight">
            Market Intelligence &
            <span className="block text-[#D4AF37] mt-2 font-light">
              Architectural Perspectives
            </span>
          </h1>

          <p className="mt-6 font-sans text-sm md:text-base text-[#C8D6CF] max-w-2xl mx-auto leading-relaxed font-light">
            In-depth analytical reports, project comparisons, and master buyer manuals examining Sinhgad Road, Hinjewadi, Baner, Mahalunge, and the greater Pune residential market.
          </p>
        </div>
      </section>

      {/* INTERACTIVE ARTICLES DIRECTORY */}
      <BlogDirectory articles={allArticles} />

      {/* INTERNAL LINKING MESH */}
      <section className="py-16 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <InternalLinkingMesh 
            title="Explore The Reserve Real Estate Dossier" 
            links={[
              { title: "Kolte Patil The Reserve Price & Cost Sheet", url: "/kolte-patil-the-reserve-price" },
              { title: "2 BHK (791 Sq.Ft.) Residences", url: "/kolte-patil-the-reserve-2-bhk" },
              { title: "3 BHK (1,016 Sq.Ft.) Residences", url: "/kolte-patil-the-reserve-3-bhk" },
              { title: "4 BHK Jodi Luxury Residences", url: "/kolte-patil-the-reserve-4-bhk-jodi" },
              { title: "Kolte Patil The Reserve Sinhgad Road", url: "/kolte-patil-the-reserve-sinhgad-road" },
              { title: "Flats Near Nanded City Pune", url: "/kolte-patil-the-reserve-nanded-city" },
              { title: "Vadgaon Khurd Riverside Living", url: "/kolte-patil-the-reserve-vadgaon-khurd" },
              { title: "Download Official Project E-Brochure PDF", url: "/kolte-patil-the-reserve-brochure" },
              { title: "Vyana 2 & 3 BHK Floor Plans", url: "/kolte-patil-the-reserve-floor-plans" },
              { title: "MahaRERA PM1261012600748 Legal Hub", url: "/kolte-patil-the-reserve-rera" },
              { title: "Live Construction Status & On-Site Updates", url: "/kolte-patil-the-reserve-construction-status" },
              { title: "Towers T5, T6, T7 Elevation & Layouts", url: "/kolte-patil-the-reserve-towers" },
              { title: "21-Acre Master Layout Plan", url: "/kolte-patil-the-reserve-master-layout" },
              { title: "Investment & Appreciation Potential", url: "/kolte-patil-the-reserve-investment" },
              { title: "Sales Office & Site Navigation", url: "/kolte-patil-the-reserve-contact" },
            ]} 
          />
        </div>
      </section>
    </div>
  );
}
