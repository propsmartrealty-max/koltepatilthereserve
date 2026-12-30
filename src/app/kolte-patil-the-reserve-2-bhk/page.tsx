import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve 2 BHK (791 Sq.Ft.) | Price & Floor Plan Sinhgad Road",
  description:
    "Explore 2 BHK residences (791 sq.ft. RERA carpet) at Kolte Patil The Reserve, Vyana Phase I, Vadgaon Khurd, Sinhgad Road, Pune. Starting ₹85 Lacs*. MahaRERA PM1261012600748.",
  keywords: [
    "Kolte Patil The Reserve 2 BHK",
    "The Reserve 2 BHK flats Pune",
    "2 BHK flats Sinhgad Road",
    "2 BHK flats Vadgaon Khurd",
    "2 BHK flats near Nanded City",
    "791 sq ft 2 BHK Kolte Patil",
    "Kolte Patil The Reserve 2 BHK price",
    "Kolte Patil The Reserve 2 BHK floor plan",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-2-bhk",
  },
};

export default function KoltePatilTheReserve2BhkPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-2-bhk"
      eyebrow="2 BHK Residences • 791 Sq.Ft. RERA Carpet"
      h1="2 BHK Luxury Flats at Kolte Patil The Reserve, Sinhgad Road"
      subtitle="Master-planned 2 BHK homes in Vyana Phase I (Towers T5, T6, T7) offering 791 sq.ft. zero-wastage RERA carpet area, private river/hill-facing decks, and 3.05 m ceiling heights starting ₹85 Lacs*."
      highlights={[
        { label: "RERA Carpet Area", value: "791 sq.ft.", detail: "Zero-wastage ergonomic 2 BHK layout" },
        { label: "Indicative Pricing", value: "From ₹85 Lacs*", detail: "Flexible construction-linked payment plans" },
        { label: "Towers & Phase", value: "Vyana Phase I", detail: "Towers T5, T6 & T7 (PM1261012600748)" },
        { label: "Ceiling Height", value: "3.05 m", detail: "~2.9 m clear height with cross-ventilation" },
      ]}
      bodySections={[
        {
          heading: "Why Buyers Choose the 791 Sq.Ft. 2 BHK at Vyana Phase I",
          paragraphs: [
            "Unlike compact 620–680 sq.ft. 2 BHK units common across Pune, Vyana Phase I delivers a generous 791 sq.ft. RERA carpet footprint with wide living-dining proportions, a functional balcony deck, and separation between entertaining and bedroom zones.",
            "Buyers comparing 1 BHK or compact 2 BHK options in Dhayari, Vadgaon Budruk, Nanded City, or Anand Nagar frequently upgrade to The Reserve's 2 BHK for its 21.03-acre riverside ecosystem and Grade-A Aluform durability.",
          ],
          bullets: [
            "3.05 m slab-to-slab height for brighter, cooler interiors",
            "Kajaria glazed vitrified tiles, Jaquar sanitaryware, and digital door lock",
            "Access to 19,750 sq.ft. clubhouse, 84x27 ft. pool & pickleball court",
            "Pre-approved home loans with SBI, HDFC, ICICI & Axis Bank",
          ],
        },
      ]}
      dataTable={{
        title: "2 BHK (791 Sq.Ft. RERA Carpet) — Architectural Room Dimensions & Floor-Rise Bands",
        subtitle: "Zero-wastage ergonomic layout with 3.05 m slab-to-slab ceiling height in Towers T5, T6 & T7.",
        headers: ["Space / Zone", "Indicative Dimensions", "Floor-Rise / Elevation Tier", "Key Specification"],
        rows: [
          ["Living & Dining Room", "18'0\" x 11'0\"", "Floors 1–7 (Garden/Podium)", "Kajaria glazed vitrified flooring"],
          ["Master Bedroom", "12'6\" x 10'6\"", "Floors 8–14 (Mid-Rise Breeze)", "Attached bath + AC point provision"],
          ["Bedroom 02", "11'0\" x 10'0\"", "Floors 15–21 (Panoramic River/Hill)", "Full-height sliding window + mosquito mesh"],
          ["Kitchen + Dry Balcony", "9'6\" x 7'6\" + 5'0\" x 4'0\"", "All Stacks", "Granite platform + SS sink + utility"],
          ["Viewing Deck Balcony", "10'0\" x 4'6\"", "Vastu-aligned orientation", "Toughened glass railing"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/floor-plans/vyana-2bhk-floorplan.png",
          alt: "Vyana 2 BHK 791 sq.ft. RERA carpet floor plan at Kolte Patil The Reserve",
          caption: "Official Vyana Phase I 2 BHK (791 sq.ft. RERA carpet) blueprint with zero dead corridor space.",
        },
        {
          src: "/images/gallery/interior-deck.jpg",
          alt: "2 BHK living room and balcony deck at Kolte Patil The Reserve Sinhgad Road",
          caption: "Bright living-to-deck flow with 3.05 m slab-to-slab height and cross-ventilation.",
        },
      ]}
      faqs={[
        {
          question: "What is the carpet area and starting price of 2 BHK at Kolte Patil The Reserve?",
          answer: "The 2 BHK in Vyana Phase I measures 791 sq.ft. RERA carpet area, with indicative pricing starting from ₹85 Lacs*.",
        },
        {
          question: "Does the 2 BHK include balcony and EV parking access?",
          answer: "Yes. Layouts include private sit-out balconies and multi-level parking with 30% EV-charging readiness.",
        },
      ]}
      relatedLinks={[
        { title: "Explore 3 BHK Residences (1,016 sq.ft.)", url: "/kolte-patil-the-reserve-3-bhk" },
        { title: "Full Floor Plans & Dimensions", url: "/kolte-patil-the-reserve-floor-plans" },
        { title: "Official 2026 Price List & Cost Sheet", url: "/kolte-patil-the-reserve-price" },
        { title: "2 BHK Flats in Sinhgad Road Guide", url: "/the-residences/2-bhk-pune" },
        { title: "Stamp Duty Calculator (PMC)", url: "/tools/stamp-duty-calculator" },
        { title: "EMI Calculator", url: "/tools/emi-calculator" },
      ]}
    />
  );
}
