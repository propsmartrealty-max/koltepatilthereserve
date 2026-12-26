import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy, Google Analytics & DPDP Compliance | Kolte Patil The Reserve",
  description:
    "Privacy Policy, Cookie & Google Analytics Consent, and India Digital Personal Data Protection (DPDP) Act 2023 compliance for The Reserve by Kolte-Patil (koltepatil.digital).",
  alternates: {
    canonical: "https://koltepatil.digital/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 w-full flex flex-col bg-[#06160E] text-white">
      <section className="pt-40 pb-16 px-6 md:px-12 border-b border-white/10">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block mb-4">
            Data Governance &amp; Google Privacy Standards
          </span>
          <h1 className="font-serif text-4xl md:text-5xl mb-4 leading-tight text-white">
            Privacy Policy &amp; Cookie Disclosure
          </h1>
          <p className="text-xs text-white/60">Effective Date: January 1, 2026 • Last Updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12">
        <article className="container mx-auto max-w-4xl space-y-8 text-sm md:text-base text-[#C8D6CF] leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">1. Scope &amp; DPDP Act 2023 Compliance</h2>
            <p>
              This Privacy Policy governs how <strong className="text-white">koltepatil.digital</strong> collects, processes, and safeguards personal information submitted by visitors inquiring about <strong className="text-white">The Reserve by Kolte-Patil (Vyana Phase 1, MahaRERA PM1261012600748)</strong>, in compliance with India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 and applicable Google advertising and analytics policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">2. Information We Collect</h2>
            <p>
              When you submit a site-visit request, brochure download, or cost-sheet enquiry, we collect only the contact details you voluntarily provide (name, phone number, email address, and unit preference). Enquiry submissions are transmitted over HTTPS and routed through our server-side Cloudflare edge handler without exposing recipient addresses on the client.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">3. Google Analytics, Google Tag Manager &amp; Cookies</h2>
            <p>
              We use first-party and third-party cookies—including Google Analytics (GA4), Google Tag Manager, and Cloudflare Web Analytics—to measure aggregate traffic, Core Web Vitals, and page performance. Google&apos;s use of advertising and analytics cookies is governed by Google&apos;s Privacy Policy. You may opt out of Google Analytics tracking via the Google Analytics Opt-out Browser Add-on or your browser&apos;s cookie controls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">4. Purpose &amp; Non-Disclosure</h2>
            <p>
              Submitted contact details are used solely to share official project brochures, floor plans, MahaRERA documentation, and schedule private Experience Centre tours at Vadgaon Khurd, Sinhgad Road, Pune. We never sell or rent user data to unrelated third-party brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">5. Your Rights &amp; Contact</h2>
            <p>
              You may request access, correction, or deletion of your inquiry data at any time via our{" "}
              <Link href="/kolte-patil-the-reserve-contact" className="text-[#D4AF37] hover:underline">
                Contact &amp; Concierge Portal
              </Link>
              .
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
