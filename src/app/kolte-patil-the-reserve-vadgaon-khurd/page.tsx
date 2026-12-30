import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Vadgaon Khurd Pune | Riverside 2 & 3 BHK Flats",
  description:
    "Discover Kolte Patil The Reserve at Vadgaon Khurd, Sinhgad Road, Pune – 411041. 21.03-acre Mutha riverfront development with Vyana Phase I (T5, T6, T7). MahaRERA PM1261012600748.",
  keywords: [
    "Kolte Patil The Reserve Vadgaon Khurd",
    "flats in Vadgaon Khurd Pune",
    "2 BHK flats Vadgaon Khurd",
    "3 BHK flats Vadgaon Khurd",
    "river facing flats Vadgaon Khurd",
    "new launch flats Vadgaon Khurd",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-vadgaon-khurd",
  },
};

export default function KoltePatilTheReserveVadgaonKhurdPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-vadgaon-khurd"
      eyebrow="Vadgaon Khurd • Pune 411041 • Mutha Riverfront"
      h1="Kolte Patil The Reserve, Vadgaon Khurd, Sinhgad Road"
      subtitle="Situated at Survey Nos. 39/41/42/43/44/45/46/59, Vadgaon Khurd, The Reserve by Kolte-Patil brings institutional Grade-A residential architecture to one of South-West Pune's fastest-appreciating riverside pockets."
      highlights={[
        { label: "Address", value: "Vadgaon Khurd", detail: "Sinhgad Road, Pune – 411041 (PMC)" },
        { label: "Land Parcel", value: "21.03 Acres", detail: "Mutha Riverfront & NDA hill views" },
        { label: "Configurations", value: "2 & 3 BHK", detail: "791 & 1,016 sq.ft. RERA carpet" },
        { label: "MahaRERA", value: "PM1261012600748", detail: "Vyana Phase I registered enclave" },
      ]}
      bodySections={[
        {
          heading: "Vadgaon Khurd: PMC Infrastructure Meets Riverside Tranquility",
          paragraphs: [
            "Vadgaon Khurd sits inside Pune Municipal Corporation (PMC) limits with direct access to the Sinhgad Road Elevated Flyover, D-Mart, Sinhgad Institutes, Sinhgad Hospital, and the upcoming Pune Ring Road.",
            "Unlike cramped standalone plots in inner suburbs, The Reserve spans 21.03 acres with 70%+ open spaces, a 19,750 sq.ft. clubhouse, and dedicated pedestrian boulevards.",
          ],
          bullets: [
            "PMC water supply, civic infrastructure & 7% (6% female) stamp duty",
            "5 mins to Dhayari Phata, Vadgaon Budruk & Sinhgad College",
            "7 mins to Warje / NH-48 bypass; 12 mins to Swargate Metro",
            "GPS Coordinates: 18.4622871, 73.8013712",
          ],
        },
      ]}
      dataTable={{
        title: "Vadgaon Khurd Civic, Education, Healthcare & Transit Matrix",
        subtitle: "Verified surrounding social infrastructure within PMC limits (Survey Nos. 39–59, Vadgaon Khurd).",
        headers: ["Landmark / Facility", "Category", "Approx. Drive Time", "Corridor"],
        rows: [
          ["D-Mart Sinhgad Road", "Daily Retail & Groceries", "4 Mins", "Vadgaon Khurd / Sinhgad Rd"],
          ["Orchids International School", "K-12 Education", "5 Mins", "Sinhgad Road"],
          ["Sinhgad Hospital & Institutes", "Healthcare & College", "5–6 Mins", "Vadgaon Budruk"],
          ["Nanded City & Nanded Phata", "Township / IT & Retail", "3 Mins", "Sinhgad Road Junction"],
          ["Warje Junction & NH-48", "Highway Connectivity", "7 Mins", "Mumbai-Bengaluru Bypass"],
          ["Swargate Metro Hub", "Multimodal Metro", "12 Mins", "Via Elevated Flyover"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/overview/location-map.jpg",
          alt: "Location map of Kolte Patil The Reserve at Vadgaon Khurd Sinhgad Road Pune",
          caption: "Vadgaon Khurd micro-market map showing Sinhgad Road, Nanded Fata, Warje, and Ring Road links.",
        },
        {
          src: "/images/gallery/landscaped-plazas.jpg",
          alt: "Landscaped plazas and eco-park at Kolte Patil The Reserve Vadgaon Khurd",
          caption: "Pedestrian-only landscaped gardens and riverfront green buffer inside Vadgaon Khurd.",
        },
      ]}
      faqs={[
        {
          question: "Is Vadgaon Khurd under Pune Municipal Corporation (PMC)?",
          answer: "Yes. Vadgaon Khurd falls under PMC limits, offering municipal infrastructure and standard 7% stamp duty (6% with the 1% female owner/co-owner concession).",
        },
        {
          question: "What are the river and hill views at Vadgaon Khurd?",
          answer: "The Reserve borders the Mutha River corridor with panoramic views toward the NDA hills.",
        },
      ]}
      relatedLinks={[
        { title: "Flats in Vadgaon Khurd Guide", url: "/location/vadgaon-khurd" },
        { title: "Flats in Dhayari Pune", url: "/location/dhayari" },
        { title: "Flats in Vadgaon Budruk Pune", url: "/location/vadgaon-budruk" },
        { title: "21.03-Acre Master Layout Blueprint", url: "/kolte-patil-the-reserve-master-layout" },
        { title: "Official Location & Google Maps", url: "/kolte-patil-the-reserve-location" },
        { title: "Book Experience Centre Visit", url: "/kolte-patil-the-reserve-contact" },
      ]}
    />
  );
}
