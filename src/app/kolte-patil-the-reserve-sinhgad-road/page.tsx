import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Sinhgad Road Pune | Official Project Dossier",
  description:
    "Explore Kolte Patil The Reserve at Vadgaon Khurd, Sinhgad Road, Pune — 21.03-acre riverside sanctuary. Vyana Phase I (T5, T6, T7) offers 2 BHK (791 sq.ft.) & 3 BHK (1,016 sq.ft.). MahaRERA PM1261012600748.",
  keywords: [
    "Kolte Patil The Reserve Sinhgad Road",
    "Kolte Patil Reserve Sinhgad Road",
    "Kolte Patil The Reserve Pune",
    "The Reserve by Kolte Patil",
    "Kolte Patil The Reserve Vadgaon Khurd",
    "Kolte Patil The Reserve Nanded City",
    "flats on Sinhgad Road Pune",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-sinhgad-road",
  },
};

export default function KoltePatilTheReserveSinhgadRoadPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-sinhgad-road"
      eyebrow="MahaRERA PM1261012600748 • Sinhgad Road, Pune"
      h1="Kolte Patil The Reserve, Sinhgad Road Pune"
      subtitle="A 21.03-acre riverside residential sanctuary at Vadgaon Khurd, Sinhgad Road. Vyana Phase I (Towers T5, T6 & T7) delivers thoughtfully planned 2 BHK (791 sq.ft.) and 3 BHK (1,016 sq.ft.) homes overlooking the Mutha River and NDA hills."
      highlights={[
        { label: "Master Layout", value: "21.03 Acres", detail: "70%+ open landscaped greens along Mutha River" },
        { label: "Vyana Phase I", value: "T5, T6 & T7", detail: "G+21 storeys, 487 exclusive residences" },
        { label: "RERA Carpet", value: "791 & 1,016 sq.ft.", detail: "Confirmed 2 BHK, 2.5 BHK & 3 BHK layouts" },
        { label: "Clubhouse", value: "19,750 sq.ft.", detail: "84x27 ft. pool, pickleball court & EV bays" },
      ]}
      bodySections={[
        {
          heading: "Why The Reserve by Kolte-Patil Leads Sinhgad Road Real Estate",
          paragraphs: [
            "Positioned at Survey Nos. 39/41/42/43/44/45/46/59, Vadgaon Khurd near Nanded Fata, The Reserve combines low-density township planning with direct connectivity to the Sinhgad Road Elevated Flyover, Swargate Metro, Warje/NH-48, and the upcoming Pune Ring Road.",
            "Every tower in Vyana Phase I is built using 100% monolithic Aluform construction with 3.05 m slab-to-slab heights, Kajaria vitrified flooring, Jaquar fittings, and 30% EV-ready multi-level parking.",
          ],
          bullets: [
            "Official MahaRERA Registration (Vyana Phase I): PM1261012600748",
            "Publicly listed developer: Kolte-Patil Developers Ltd (NSE: KOLTEPATIL)",
            "Direct Mutha Riverfront edge and panoramic NDA hill views",
            "3 mins to Nanded City & Nanded Phata; 5 mins to D-Mart & Orchids School",
          ],
        },
      ]}
      dataTable={{
        title: "Vyana Phase I — Tower-Wise Floor & Orientation Matrix (T5, T6, T7)",
        subtitle: "Registered under MahaRERA PM1261012600748 across 487 units (G+21 storeys, 3 elevators per tower).",
        headers: ["Tower / Wing", "Storeys", "Primary Views", "Confirmed Configurations", "Structure"],
        rows: [
          ["Tower T5 (Vyana)", "G + 21 Floors", "Mutha Riverfront & Central Greens", "2 BHK (791 sq.ft.) & 3 BHK (1,016 sq.ft.)", "100% Aluform"],
          ["Tower T6 (Vyana)", "G + 21 Floors", "Clubhouse Podium & NDA Hills", "2 BHK (791 sq.ft.) & 2.5 BHK", "100% Aluform"],
          ["Tower T7 (Vyana)", "G + 21 Floors", "NDA Hills & Eco-Buffer", "2 BHK (791 sq.ft.) & 3 BHK (1,016 sq.ft.)", "100% Aluform"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/gallery/vyana-towers.jpg",
          alt: "Vyana Phase I Towers T5 T6 T7 at The Reserve by Kolte-Patil Sinhgad Road",
          caption: "Vyana Phase I architectural elevation at Vadgaon Khurd, Sinhgad Road (MahaRERA PM1261012600748).",
        },
        {
          src: "/images/overview/21-acres-masterplan.jpg",
          alt: "21.03-acre riverside master plan at Kolte Patil The Reserve Pune",
          caption: "21.03-acre master layout with 70%+ open spaces along the Mutha River corridor.",
        },
      ]}
      faqs={[
        {
          question: "What is the exact location of Kolte Patil The Reserve on Sinhgad Road?",
          answer: "The Reserve is located at Vadgaon Khurd, Sinhgad Road, Pune - 411041, roughly 3 minutes from Nanded Fata and Nanded City.",
        },
        {
          question: "What is the MahaRERA registration number for Vyana Phase 1?",
          answer: "Vyana Phase I (Towers T5, T6, and T7) is registered under MahaRERA number PM1261012600748.",
        },
      ]}
      relatedLinks={[
        { title: "Kolte Patil The Reserve 2 BHK (791 sq.ft.)", url: "/kolte-patil-the-reserve-2-bhk" },
        { title: "Kolte Patil The Reserve 3 BHK (1,016 sq.ft.)", url: "/kolte-patil-the-reserve-3-bhk" },
        { title: "Vyana Phase I Official Price & Cost Sheet", url: "/kolte-patil-the-reserve-price" },
        { title: "Sinhgad Road Connectivity & Landmarks", url: "/the-reserve-sinhgad-road-connectivity" },
        { title: "Project Review & Buyer Analysis", url: "/kolte-patil-the-reserve-review" },
        { title: "Kolte-Patil Pune Projects Portfolio", url: "/kolte-patil-developers-pune-projects" },
      ]}
    />
  );
}
