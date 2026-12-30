import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Near Nanded City Pune | 2 & 3 BHK Riverside Homes",
  description:
    "Explore Kolte Patil The Reserve near Nanded City on Sinhgad Road, Pune — 21.03-acre low-density sanctuary with 2 BHK (791 sq.ft.) & 3 BHK (1,016 sq.ft.) homes. MahaRERA PM1261012600748.",
  keywords: [
    "Kolte Patil The Reserve Nanded City",
    "Kolte Patil The Reserve near Nanded City",
    "flats near Nanded City Pune",
    "2 BHK flats near Nanded City",
    "3 BHK flats near Nanded City",
    "new launch projects near Nanded City",
    "The Reserve vs Nanded City",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-nanded-city",
  },
};

export default function KoltePatilTheReserveNandedCityPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-nanded-city"
      eyebrow="3 Mins from Nanded City • Sinhgad Road"
      h1="Kolte Patil The Reserve Near Nanded City, Pune"
      subtitle="Just 3 minutes from Nanded City and Nanded Phata, Vyana Phase I at The Reserve offers an exclusive 21.03-acre riverside alternative with only 487 units in Phase 1, 791 sq.ft. 2 BHKs, and 1,016 sq.ft. 3 BHKs."
      highlights={[
        { label: "Distance to Nanded City", value: "3 Mins", detail: "Direct Sinhgad Road corridor access" },
        { label: "Phase 1 Density", value: "487 Units", detail: "Low-density living vs mega-townships" },
        { label: "Confirmed Sizes", value: "791 & 1,016 sq.ft.", detail: "2 BHK, 2.5 BHK & 3 BHK RERA carpet" },
        { label: "Clubhouse", value: "19,750 sq.ft.", detail: "84x27 ft. pool & pickleball court" },
      ]}
      bodySections={[
        {
          heading: "Why Buyers Around Nanded City Upgrade to The Reserve",
          paragraphs: [
            "Families searching near Nanded City and Nanded Phata often want modern Aluform construction, taller 3.05 m ceilings, and uncrowded clubhouse amenities rather than 10,000-unit mega-township density.",
            "The Reserve by Kolte-Patil delivers 70%+ open landscaped greens along the Mutha River with NDA hill views, while keeping schools, D-Mart, and IT/commute hubs within 3 to 12 minutes.",
          ],
          bullets: [
            "3 mins to Nanded City & Nanded Phata; 5 mins to D-Mart & Orchids School",
            "100% full Aluform monolithic concrete construction",
            "30% EV-charging ready parking bays across 2 Basements + Stilt",
            "Verified MahaRERA PM1261012600748 (Vyana Phase I — T5, T6, T7)",
          ],
        },
      ]}
      dataTable={{
        title: "Neighborhood Comparison: The Reserve vs Nanded City vs Dhayari Standalone",
        subtitle: "Objective buyer comparison across density, construction tech, ceiling height, and open greens.",
        headers: ["Parameter", "The Reserve (Vyana Phase I)", "Nanded City Township", "Standalone Dhayari/Vadgaon"],
        rows: [
          ["Master Land & Density", "21.03 Acres (487 units in Phase 1)", "700 Acres (10,000+ total units)", "0.5–2 Acres (Single/Twin tower)"],
          ["Construction Tech", "100% Monolithic Aluform", "Mixed RCC / Conventional", "Conventional Brick/RCC"],
          ["Slab-to-Slab Height", "3.05 m (~2.9 m Clear)", "Standard 2.85–2.95 m", "Standard 2.85 m"],
          ["Clubhouse & Pool", "19,750 sq.ft. + 84x27 ft. pool", "Shared township club", "Minimal / Rooftop only"],
          ["EV Parking Readiness", "30% EV-Ready Multi-Level Bays", "Limited / Retrofitted", "Rare"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/gallery/river-hills.jpg",
          alt: "Mutha River and NDA hill views from Kolte Patil The Reserve near Nanded City",
          caption: "Scenic Mutha riverfront edge and NDA hills just 3 minutes from Nanded City.",
        },
        {
          src: "/images/gallery/resort-swimming-pool.jpg",
          alt: "84x27 ft resort swimming pool at Kolte Patil The Reserve clubhouse",
          caption: "Dedicated 19,750 sq.ft. clubhouse and 84x27 ft. swimming pool exclusive to The Reserve residents.",
        },
      ]}
      faqs={[
        {
          question: "How far is Kolte Patil The Reserve from Nanded City Pune?",
          answer: "The Reserve is located at Vadgaon Khurd on Sinhgad Road, approximately 3 minutes from Nanded City and Nanded Phata.",
        },
        {
          question: "Are 2 BHK and 3 BHK river-view flats available near Nanded City?",
          answer: "Yes. Vyana Phase I offers 2 BHK (791 sq.ft. RERA carpet) and 3 BHK (1,016 sq.ft. RERA carpet) apartments with Mutha River and NDA hill vistas.",
        },
      ]}
      relatedLinks={[
        { title: "The Reserve vs Nanded City Comparison", url: "/compare/the-reserve-vs-nanded-city-pune" },
        { title: "Flats Near Nanded City Micro-Market", url: "/location/nanded-city" },
        { title: "Flats Near Nanded Phata Junction", url: "/location/nanded-phata" },
        { title: "Kolte Patil The Reserve 2 BHK", url: "/kolte-patil-the-reserve-2-bhk" },
        { title: "Kolte Patil The Reserve 3 BHK", url: "/kolte-patil-the-reserve-3-bhk" },
        { title: "Sinhgad Road Connectivity Map", url: "/the-reserve-sinhgad-road-connectivity" },
      ]}
    />
  );
}
