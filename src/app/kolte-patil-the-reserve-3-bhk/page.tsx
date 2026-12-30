import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve 3 BHK (1,016 Sq.Ft.) | Price & Floor Plan Pune",
  description:
    "Explore spacious 3 BHK river-view residences (1,016 sq.ft. RERA carpet) at Kolte Patil The Reserve, Vyana Phase I, Sinhgad Road, Pune. Starting ₹1.25 Cr*. MahaRERA PM1261012600748.",
  keywords: [
    "Kolte Patil The Reserve 3 BHK",
    "The Reserve 3 BHK flats Pune",
    "3 BHK flats Sinhgad Road",
    "3 BHK flats Vadgaon Khurd",
    "3 BHK flats near Nanded City",
    "1016 sq ft 3 BHK Kolte Patil",
    "Kolte Patil The Reserve 3 BHK price",
    "Kolte Patil The Reserve 3 BHK floor plan",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-3-bhk",
  },
};

export default function KoltePatilTheReserve3BhkPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-3-bhk"
      eyebrow="3 BHK Residences • 1,016 Sq.Ft. RERA Carpet"
      h1="3 BHK Riverside Flats at Kolte Patil The Reserve, Sinhgad Road"
      subtitle="Expansive 3 BHK residences in Vyana Phase I (Towers T5, T6, T7) offering 1,016 sq.ft. RERA carpet area, Mutha River & NDA hill vistas, and low-density 21.03-acre living starting ₹1.25 Cr*."
      highlights={[
        { label: "RERA Carpet Area", value: "1,016 sq.ft.", detail: "Spacious corner & river-facing 3 BHK layouts" },
        { label: "Indicative Pricing", value: "From ₹1.25 Cr*", detail: "All-inclusive cost sheet available on request" },
        { label: "Density Advantage", value: "487 Units", detail: "Across 3 towers (T5, T6, T7) in 21.03 acres" },
        { label: "MahaRERA ID", value: "PM1261012600748", detail: "Verified Vyana Phase I registration" },
      ]}
      bodySections={[
        {
          heading: "Designed for Joint Families, Upgraders & NRI Investors",
          paragraphs: [
            "Families upgrading from Kothrud, Karve Nagar, Erandwane, and Warje find the 1,016 sq.ft. 3 BHK at Vyana Phase I delivers genuine breathing room—three full-sized bedrooms, wide living-dining decks, and unobstructed views of the Mutha River and NDA hills.",
            "For buyers searching 3.5 BHK or 4 BHK options on Sinhgad Road, Vyana Phase I's 1,016 sq.ft. 3 BHK plus 21.03-acre resort amenities offers comparable lifestyle scale with Grade-A listed developer execution.",
          ],
          bullets: [
            "Panoramic Mutha River and NDA hill orientation on select stacks",
            "3 high-speed elevators per tower (G+21 floors, 8 units per floor)",
            "19,750 sq.ft. clubhouse, 84x27 ft. pool, cycling track & pet park",
            "Full NRI concierge support under FEMA/NRE/NRO guidelines",
          ],
        },
      ]}
      dataTable={{
        title: "3 BHK (1,016 Sq.Ft. RERA Carpet) — Room Dimensions & View Orientation Matrix",
        subtitle: "Spacious corner & river-facing stacks in Vyana Phase I (starting ₹1.25 Cr*, subject to floor-rise).",
        headers: ["Space / Zone", "Indicative Dimensions", "View / Stack Advantage", "Included Finish"],
        rows: [
          ["Living & Dining Hall", "21'0\" x 11'6\"", "Opens to River/Hill Deck", "Digital door lock + Video door phone"],
          ["Master Bedroom Suite", "13'6\" x 11'0\"", "Corner natural light", "Jaquar CP/Sanitary + Wardrobe niche"],
          ["Bedroom 02 (Guest/Parents)", "12'0\" x 10'6\"", "Cross-ventilated window", "AC point & concealed wiring"],
          ["Bedroom 03 (Study/Kids)", "11'0\" x 10'0\"", "Flexible work/family suite", "Kajaria vitrified flooring"],
          ["Panoramic River Deck", "11'6\" x 5'0\"", "Mutha River & NDA Hill vistas", "Anti-skid deck tiles + glass balustrade"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/floor-plans/vyana-3bhk-floorplan.png",
          alt: "Vyana 3 BHK 1,016 sq.ft. RERA carpet floor plan at Kolte Patil The Reserve",
          caption: "Vyana Phase I 3 BHK (1,016 sq.ft. RERA carpet) layout with private river-facing deck.",
        },
        {
          src: "/images/gallery/master-bedroom.jpg",
          alt: "Master bedroom suite at Kolte Patil The Reserve Sinhgad Road Pune",
          caption: "Spacious master bedroom suite designed for joint families and Kothrud/Warje upgraders.",
        },
      ]}
      faqs={[
        {
          question: "What is the carpet area and price of 3 BHK at Kolte Patil The Reserve?",
          answer: "The 3 BHK in Vyana Phase I has a confirmed RERA carpet area of 1,016 sq.ft., starting from ₹1.25 Cr*.",
        },
        {
          question: "How does the 3 BHK at The Reserve compare to Kothrud or Nanded City?",
          answer: "It provides new-generation Aluform construction, 3.05 m ceiling height, and 21.03-acre riverside openness at a more compelling value per sq.ft. than standalone Kothrud redevelopments or high-density townships.",
        },
      ]}
      relatedLinks={[
        { title: "Explore 2 BHK Residences (791 sq.ft.)", url: "/kolte-patil-the-reserve-2-bhk" },
        { title: "Vyana Floor Plans & Stack Layouts", url: "/kolte-patil-the-reserve-floor-plans" },
        { title: "Official 3 BHK Cost Sheet & Price", url: "/kolte-patil-the-reserve-price" },
        { title: "The Reserve vs Nanded City Comparison", url: "/compare/the-reserve-vs-nanded-city-pune" },
        { title: "Kothrud & Erandwane Upgrader Guide", url: "/guides/kothrud-erandwane-homebuyers-upgrade-guide-sinhgad-road" },
        { title: "NRI Homebuyer Guide (Dubai, USA, Singapore)", url: "/guides/nri-homebuyer-guide-pune-real-estate-dubai-usa-singapore" },
      ]}
    />
  );
}
