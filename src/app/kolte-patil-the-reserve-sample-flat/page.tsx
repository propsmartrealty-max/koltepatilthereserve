import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Sample Flat & Sales Experience Centre | Site Visit",
  description:
    "Book a private tour of the Kolte Patil The Reserve Sales Experience Centre & sample flat at Vadgaon Khurd, Sinhgad Road, Pune. Inspect 3.05 m ceiling heights, Kajaria tiles & Jaquar fittings.",
  keywords: [
    "Kolte Patil The Reserve sample flat",
    "Kolte Patil The Reserve site visit",
    "Kolte Patil The Reserve sales office",
    "Vyana Phase 1 sample flat",
    "The Reserve Sinhgad Road experience centre",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-sample-flat",
  },
};

export default function KoltePatilTheReserveSampleFlatPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-sample-flat"
      eyebrow="Experience Centre • Open 9:00 AM – 8:00 PM Daily"
      h1="Kolte Patil The Reserve Sample Flat & Experience Centre"
      subtitle="Walk through the life-size Vyana sample residence at Vadgaon Khurd, Sinhgad Road. Experience 3.05 m slab-to-slab ceiling volume, river-facing deck proportions, and full Aluform finishing quality firsthand."
      highlights={[
        { label: "Visiting Hours", value: "9 AM – 8 PM", detail: "Open all 7 days including weekends" },
        { label: "Ceiling Height", value: "3.05 m", detail: "~2.9 m clear height felt in person" },
        { label: "Finishes on Display", value: "Kajaria + Jaquar", detail: "Digital lock, video door & AC points" },
        { label: "Location", value: "Vadgaon Khurd", detail: "GPS: 18.4622871, 73.8013712" },
      ]}
      bodySections={[
        {
          heading: "What You Can Inspect During Your Private Site Visit",
          paragraphs: [
            "At the Sales Experience Centre on Sinhgad Road, our property advisors guide you through the 21.03-acre scale master model, Vyana Towers T5, T6, and T7 sun-path & river-view orientation, and the full interior specification suite.",
            "NRIs and outstation buyers can also book a live guided video walkthrough via WhatsApp Concierge.",
          ],
          bullets: [
            "Life-size 3.05 m ceiling height & deck-to-living room flow",
            "100% Aluform monolithic concrete finish & acoustic glazing preview",
            "Dedicated 1-on-1 cost sheet & floor-rise comparison session",
            "Complimentary pick-up/valet assistance at Experience Centre",
          ],
        },
      ]}
      dataTable={{
        title: "Sample Flat Specification & Interior Finish Checklist",
        subtitle: "Inspect these standard Vyana Phase I specifications during your Experience Centre walkthrough.",
        headers: ["Component", "Specified Standard / Brand", "Buyer Benefit"],
        rows: [
          ["Superstructure", "100% Monolithic Aluform Concrete", "Leakage resistance, crisp edges & seismic durability"],
          ["Floor-to-Floor Height", "3.05 m (~2.9 m Clear Ceiling)", "Superior daylight, air volume & false-ceiling room"],
          ["Flooring", "Glazed Vitrified Tiles (Kajaria / Equiv.)", "Low-maintenance luxury finish across living & bedrooms"],
          ["Sanitary & CP Fittings", "Jaquar Premium Series", "Concealed cisterns, anti-skid bath flooring"],
          ["Security & Smart Access", "Digital Door Lock + Video Door Phone", "Keyless entry + 24x7 gated boom-barrier security"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/gallery/clubhouse-step-seating.jpg",
          alt: "Amphitheater step seating and clubhouse at The Reserve Sinhgad Road",
          caption: "Contemporary amphitheater step-seating and social plaza near the Experience Centre.",
        },
        {
          src: "/images/gallery/interior-deck.jpg",
          alt: "Sample flat living room and deck at Kolte Patil The Reserve",
          caption: "Sample residence interior showcasing 3.05 m ceiling volume and wide balcony sliders.",
        },
      ]}
      faqs={[
        {
          question: "How can I book a sample flat visit at Kolte Patil The Reserve?",
          answer: "Use our online site visit form or message our WhatsApp Concierge to reserve a private VIP slot between 9:00 AM and 8:00 PM.",
        },
        {
          question: "Can outstation or NRI buyers request a virtual sample flat tour?",
          answer: "Yes. We provide both an interactive 3D digital twin online and live guided video tours for NRI buyers in Dubai, USA, UK, and Singapore.",
        },
      ]}
      relatedLinks={[
        { title: "Book Private Site Visit Online", url: "/kolte-patil-the-reserve-contact" },
        { title: "Virtual 3D Tour & Digital Twin", url: "/virtual-tour" },
        { title: "Architectural Specifications", url: "/kolte-patil-the-reserve-specifications" },
        { title: "Vyana 2 & 3 BHK Floor Plans", url: "/kolte-patil-the-reserve-floor-plans" },
        { title: "Visual Gallery", url: "/gallery" },
        { title: "Official E-Brochure PDF", url: "/kolte-patil-the-reserve-brochure" },
      ]}
    />
  );
}
