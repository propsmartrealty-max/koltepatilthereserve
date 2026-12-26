"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, Search, Rss } from "lucide-react";

export interface BlogArticleItem {
  url: string;
  type: "Master Guide" | "Market Insight" | "Project Comparison";
  title: string;
  excerpt: string;
  date: string;
  category?: string;
}

const CATEGORIES = ["All", "Master Guide", "Market Insight", "Project Comparison"] as const;

export default function BlogDirectory({ articles }: { articles: BlogArticleItem[] }) {
  const [selectedType, setSelectedType] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      const matchesType = selectedType === "All" || art.type === selectedType;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        (art.category || "").toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [articles, selectedType, query]);

  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedType === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedType(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#D4AF37] text-[#06160E]"
                    : "bg-white/5 text-white/75 hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Pune, Vyana, Sinhgad Rd..."
              aria-label="Search Pune real estate articles"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <a
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-[#D4AF37] font-semibold"
          >
            <Rss className="w-3.5 h-3.5" /> RSS Feed
          </a>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8 text-xs text-white/55">
        <span>
          Showing <strong className="text-white">{filtered.length}</strong> of {articles.length} verified publications
        </span>
        <span className="hidden sm:inline">
          Editorial Standard: Kolte-Patil Research Desk • MahaRERA PM1261012600748
        </span>
      </div>

      {/* Semantic HTML5 Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((article) => (
          <article
            key={article.url}
            className="group flex flex-col justify-between p-7 rounded-3xl bg-[#081E13] border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-[#0E2E1D] border border-[#D4AF37]/30 text-[10px] uppercase tracking-wider font-semibold text-[#D4AF37]">
                  {article.type}
                </span>
                <time
                  dateTime={article.date}
                  className="text-[10px] text-white/40 flex items-center gap-1.5 font-light"
                >
                  <Calendar className="w-3 h-3 text-[#D4AF37]/60" />
                  {new Date(article.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>

              <h2 className="font-serif text-xl text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-snug">
                <Link href={article.url} className="focus:outline-none">
                  {article.title}
                </Link>
              </h2>

              <p className="mt-3 text-xs text-white/70 font-light leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
            </div>

            <Link
              href={article.url}
              className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#D4AF37] group-hover:text-white transition-colors"
            >
              <span>Read Full Analysis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
