import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Larger 3 & 4 BHK Jodi Residences | Master Layout",
  description:
    "Explore larger-format 3 BHK Grande (1,250+ sq.ft.) and 4 BHK Jodi / Dual-Wing layouts (1,807–2,032 sq.ft.) at Kolte Patil The Reserve, Sinhgad Road, Pune. Request official sanction dossier.",
  keywords: [
    "Kolte Patil The Reserve 4 BHK",
    "Kolte Patil The Reserve 3 BHK Grande",
    "4 BHK flats Sinhgad Road Pune",
    "spacious 3 BHK flats near Nanded City",
    "luxury 4 BHK river view apartments Pune",
    "jodi flats Kolte Patil The Reserve",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-4-bhk-jodi",
  },
};

export default function KoltePatilTheReserve4BhkJodiPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-4-bhk-jodi"
      eyebrow="Larger-Format Residences • 21.03-Acre Master Layout"
      h1="Larger-Format 3 & 4 BHK Jodi Residences at The Reserve"
      subtitle="Crafted for joint families, senior executives, and HNI upgraders from Kothrud, Karve Nagar, and Erandwane—explore spacious 3 BHK Grande (1,250+ sq.ft.) and 4 BHK Dual-Wing / Jodi options (1,807–2,032 sq.ft.) overlooking the Mutha River."
      highlights={[
        { label: "3 BHK Grande", value: "1,250+ sq.ft.", detail: "Larger-format corner living & river deck" },
        { label: "4 BHK Jodi / Dual", value: "1,807–2,032 sq.ft.", detail: "4 full bedrooms + study/family lounge" },
        { label: "Ceiling Volume", value: "3.05 m", detail: "Monolithic Aluform with twin decks" },
        { label: "Parking Options", value: "2–3 EV Bays", detail: "Multi-level covered EV-ready allocation" },
      ]}
      bodySections={[
        {
          heading: "Important MahaRERA & Configuration Transparency",
          paragraphs: [
            "In Vyana Phase I (Towers T5, T6, T7; MahaRERA PM1261012600748), the confirmed standard configurations are 2 BHK (791 sq.ft. RERA carpet), 2.5 BHK, and 3 BHK (1,016 sq.ft. RERA carpet).",
            "Larger 3 BHK Grande and 4 BHK Dual-Wing / Jodi layouts are subject to adjacent-unit combination feasibility or dedicated larger-format master layout releases—contact our sales desk for official developer sanction and current unit availability.",
          ],
          bullets: [
            "24'0\" to 28'0\" expansive living-dining pavilion dimensions",
            "Private foyer entry & multi-generational bedroom wing separation",
            "Uninterrupted Mutha River and NDA hill vistas",
            "Full access to 19,750 sq.ft. clubhouse & 70%+ open riverside greens",
          ],
        },
      ]}
      dataTable={{
        title: "Configuration Matrix: Standard Vyana Phase I vs Larger-Format & Jodi Options",
        subtitle: "Clear distinction between MahaRERA-confirmed Vyana Phase I configurations and enquiry-based larger formats.",
        headers: ["Configuration", "Carpet Area", "Status / Verification", "Ideal Buyer Profile"],
        rows: [
          ["2 BHK (Vyana Phase I)", "791 sq.ft.", "Confirmed (MahaRERA PM1261012600748)", "Young families & rental investors"],
          ["3 BHK (Vyana Phase I)", "1,016 sq.ft.", "Confirmed (MahaRERA PM1261012600748)", "Growing families & Kothrud upgraders"],
          ["3 BHK Grande", "1,250+ sq.ft.", "Larger-Format / Verify Availability", "Executives seeking oversized living decks"],
          ["4 BHK Jodi / Dual-Wing", "1,807 – 2,032 sq.ft.", "Adjacent Combination / Sanction Subject", "Joint families & HNI / NRI buyers"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/floor-plans/3-bhk.png",
          alt: "Larger format 3 BHK Grande floor plan concept at The Reserve",
          caption: "Spacious 3 BHK layout concept for upgraders prioritizing large living-dining proportions.",
        },
        {
          src: "/images/floor-plans/vyana-3bhk-floorplan.png",
          alt: "Vyana 3 BHK stack blueprint suitable for dual-wing Jodi planning",
          caption: "Vyana Phase I 3 BHK (1,016 sq.ft.) stack layout — enquire for adjacent Jodi unit feasibility.",
        },
      ]}
      faqs={[
        {
          question: "Are 4 BHK residences available at Kolte Patil The Reserve?",
          answer: "Vyana Phase I confirms 2 BHK (791 sq.ft.), 2.5 BHK, and 3 BHK (1,016 sq.ft.) configurations. Larger 3 BHK Grande and 4 BHK Jodi / Dual-Wing options are available on enquiry subject to adjacent unit availability and official developer sanction.",
        },
        {
          question: "Where can I view the 3 BHK Grande and 4 BHK Jodi floor plans?",
          answer: "You can inspect all four layout tabs (2 BHK, 3 BHK, 3 BHK Grande, and 4 BHK Jodi) on our interactive Floor Plans page or request the official PDF dossier via WhatsApp.",
        },
      ]}
      relatedLinks={[
        { title: "Interactive 2, 3 & 4 BHK Floor Plans", url: "/kolte-patil-the-reserve-floor-plans" },
        { title: "21.03-Acre Master Plan Blueprint", url: "/kolte-patil-the-reserve-master-layout" },
        { title: "Vyana 3 BHK (1,016 sq.ft.) Cluster", url: "/kolte-patil-the-reserve-3-bhk" },
        { title: "Kothrud & Erandwane Upgrader Guide", url: "/guides/kothrud-erandwane-homebuyers-upgrade-guide-sinhgad-road" },
        { title: "Official Cost Sheet & Payment Plan", url: "/kolte-patil-the-reserve-payment-plan" },
        { title: "Book Private Sample Flat Visit", url: "/kolte-patil-the-reserve-sample-flat" },
      ]}
    />
  );
}
