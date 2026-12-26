import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil Developers Pune Projects | The Reserve Sinhgad Road Flagship",
  description:
    "Explore Kolte-Patil Developers Ltd (NSE: KOLTEPATIL) Pune residential portfolio & flagship Sinhgad Road project: The Reserve (Vyana Phase I, MahaRERA PM1261012600748).",
  keywords: [
    "Kolte Patil projects in Pune",
    "Kolte Patil Developers Pune",
    "Kolte Patil Sinhgad Road project",
    "Kolte Patil Vadgaon Khurd project",
    "Kolte Patil MahaRERA projects Pune",
    "Kolte Patil new launch Pune",
    "Kolte Patil 2 BHK projects Pune",
    "Kolte Patil 3 BHK projects Pune",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-developers-pune-projects",
  },
};

export default function KoltePatilDevelopersPuneProjectsPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-developers-pune-projects"
      eyebrow="NSE: KOLTEPATIL • BSE: 532924 • 33+ Years"
      h1="Kolte-Patil Developers Pune Projects — Featuring The Reserve"
      subtitle="Backed by over three decades of 'Creation, not Construction' across Pune, Mumbai, and Bengaluru, Kolte-Patil Developers Ltd presents its 21.03-acre South-West Pune flagship: The Reserve at Vadgaon Khurd, Sinhgad Road."
      highlights={[
        { label: "Legacy", value: "33+ Years", detail: "Trusted Grade-A listed Pune developer" },
        { label: "Delivered Footprint", value: "25M+ Sq.Ft.", detail: "Across residential & integrated townships" },
        { label: "Sinhgad Rd Flagship", value: "The Reserve", detail: "21.03-acre riverside sanctuary (Vyana Phase I)" },
        { label: "Public Listing", value: "NSE / BSE", detail: "Institutional governance & RERA transparency" },
      ]}
      bodySections={[
        {
          heading: "The Reserve (Vyana Phase I) in Kolte-Patil's Pune Portfolio",
          paragraphs: [
            "While Kolte-Patil is known across Pune for landmark developments in Hinjewadi, Kharadi, Baner, and Koregaon Park, The Reserve brings the same institutional design, Aluform engineering, and lifestyle clubhouse scale to the Sinhgad Road–Vadgaon Khurd corridor.",
            "Vyana Phase I (Towers T5, T6, T7; MahaRERA PM1261012600748) anchors the 21.03-acre master development with confirmed 2 BHK (791 sq.ft.), 2.5 BHK, and 3 BHK (1,016 sq.ft.) homes.",
          ],
          bullets: [
            "Complete MahaRERA compliance and escrow transparency",
            "30% EV-charging infrastructure and sustainable rainwater/solar systems",
            "Dedicated Sales Experience Centre on Sinhgad Road, Pune",
            "Direct NRI & domestic home-loan desk support",
          ],
        },
      ]}
      faqs={[
        {
          question: "Which is Kolte Patil's flagship new launch project on Sinhgad Road Pune?",
          answer: "The Reserve by Kolte-Patil (Vyana Phase I — Towers T5, T6, T7, MahaRERA PM1261012600748) at Vadgaon Khurd, Sinhgad Road.",
        },
        {
          question: "How do I get the official Kolte Patil The Reserve brochure and price list?",
          answer: "You can request the official Vyana Phase I brochure PDF and cost sheet via our enquiry form, brochure page, or WhatsApp concierge.",
        },
      ]}
      relatedLinks={[
        { title: "Kolte Patil The Reserve Sinhgad Road", url: "/kolte-patil-the-reserve-sinhgad-road" },
        { title: "About Kolte-Patil Developers Ltd", url: "/developer" },
        { title: "Vyana Phase I Master Layout", url: "/kolte-patil-the-reserve-master-layout" },
        { title: "Download Official Brochure", url: "/kolte-patil-the-reserve-brochure" },
        { title: "Pune Real Estate Portfolio 2026 Guide", url: "/guides/kolte-patil-pune-projects-portfolio-2026-the-reserve-sinhgad-road" },
        { title: "Contact Developer Sales Office", url: "/kolte-patil-the-reserve-contact" },
      ]}
    />
  );
}
