import type { Metadata } from "next";
import SerpClusterPage from "@/components/seo/SerpClusterPage";

export const metadata: Metadata = {
  title: "Kolte Patil The Reserve Payment Plan, Cost Sheet & Home Loans | 2026",
  description:
    "Check Vyana Phase I construction-linked payment plan, all-inclusive cost sheet, booking amount, PMC stamp duty (7% / 6% women), and approved bank home loans for Kolte Patil The Reserve.",
  keywords: [
    "Kolte Patil The Reserve payment plan",
    "Kolte Patil The Reserve cost sheet",
    "Kolte Patil The Reserve booking amount",
    "Kolte Patil The Reserve construction linked payment plan",
    "Kolte Patil The Reserve home loan",
    "Kolte Patil The Reserve bank approval",
    "Kolte Patil The Reserve stamp duty",
  ],
  alternates: {
    canonical: "https://koltepatil.digital/kolte-patil-the-reserve-payment-plan",
  },
};

export default function KoltePatilTheReservePaymentPlanPage() {
  return (
    <SerpClusterPage
      canonicalPath="/kolte-patil-the-reserve-payment-plan"
      eyebrow="CLP Schedule • Cost Sheet • Bank Approvals"
      h1="Kolte Patil The Reserve Payment Plan & Cost Sheet Guide"
      subtitle="Transparent RERA construction-linked payment schedules (CLP), indicative all-inclusive cost sheets for 2 BHK (₹85 Lacs*) and 3 BHK (₹1.25 Cr*), and pre-approved home loans with leading Indian banks."
      highlights={[
        { label: "2 BHK Starting", value: "₹85 Lacs*", detail: "791 sq.ft. RERA carpet (Indicative)" },
        { label: "3 BHK Starting", value: "₹1.25 Cr*", detail: "1,016 sq.ft. RERA carpet (Indicative)" },
        { label: "Payment Structure", value: "RERA CLP", detail: "Milestone-linked slab disbursements" },
        { label: "PMC Stamp Duty", value: "7% / 6%", detail: "1% concession for women owners + ₹30k reg." },
      ]}
      bodySections={[
        {
          heading: "How the Construction-Linked Payment Plan (CLP) Works",
          paragraphs: [
            "Under MahaRERA PM1261012600748 escrow rules, buyer payments are aligned to verified structural and finishing milestones—starting with booking token, agreement registration (10%), plinth/foundation, progressive Aluform slab milestones, brickwork/plaster, and final possession handover.",
            "Pre-approved project tie-ups with SBI, HDFC, ICICI Bank, Axis Bank, and Kotak Mahindra Bank enable fast sanction letters and automated milestone disbursements.",
          ],
          bullets: [
            "Request unit-specific floor-rise & facing cost sheet PDF",
            "Calculate monthly EMI with our interactive Home Loan EMI Planner",
            "Estimate exact PMC Stamp Duty & GST before booking",
            "NRI NRE/NRO remittance & Power of Attorney support available",
          ],
        },
      ]}
      dataTable={{
        title: "Indicative RERA Construction-Linked Payment Milestone Schedule (CLP)",
        subtitle: "Escrow-protected disbursements under MahaRERA PM1261012600748 (confirm exact tower-wise dates on official cost sheet).",
        headers: ["Milestone Stage", "Indicative % Due", "Cumulative %", "Verification Basis"],
        rows: [
          ["Booking & Application Token", "10% (Less Token)", "10%", "Allotment Letter"],
          ["Agreement for Sale Registration", "20% (incl. Stamp Duty)", "30%", "Registered Agreement"],
          ["Plinth & Basement Completion", "15%", "45%", "Architect Certificate"],
          ["Progressive Aluform Slabs (P1–P21)", "25% (Split across slabs)", "70%", "Stage-wise Slab Cert."],
          ["Internal Brickwork, Plaster & MEP", "15%", "85%", "Engineering Milestone"],
          ["Flooring, Painting & Lift Fit-Out", "10%", "95%", "Finishing Inspection"],
          ["OC & Possession Handover", "5%", "100%", "Occupancy Certificate"],
        ],
      }}
      galleryPhotos={[
        {
          src: "/images/overview/experience-center.jpg",
          alt: "The Reserve by Kolte-Patil Sales Experience Centre at Vadgaon Khurd Pune",
          caption: "Sales Experience Centre on Sinhgad Road for 1-on-1 cost sheet & bank loan consultations.",
        },
        {
          src: "/images/gallery/central-boulevard.jpg",
          alt: "Central landscaped boulevard at Kolte Patil The Reserve",
          caption: "21.03-acre traffic-calmed boulevard and residential drop-off plazas.",
        },
      ]}
      faqs={[
        {
          question: "Which banks have approved home loans for Kolte Patil The Reserve?",
          answer: "Vyana Phase I at The Reserve is pre-approved with major public and private banks including SBI, HDFC, ICICI Bank, Axis Bank, and Kotak Mahindra Bank.",
        },
        {
          question: "What are the stamp duty and registration charges at The Reserve?",
          answer: "Within PMC limits, stamp duty is 7% (6% if registered in a female owner or co-owner's name) plus ₹30,000 capped registration.",
        },
      ]}
      relatedLinks={[
        { title: "Official Price List & Cost Sheet", url: "/kolte-patil-the-reserve-price" },
        { title: "Interactive Home Loan EMI Calculator", url: "/tools/emi-calculator" },
        { title: "Maharashtra Stamp Duty Calculator", url: "/tools/stamp-duty-calculator" },
        { title: "MahaRERA PM1261012600748 Legal Hub", url: "/kolte-patil-the-reserve-rera" },
        { title: "2 BHK Residences (791 sq.ft.)", url: "/kolte-patil-the-reserve-2-bhk" },
        { title: "3 BHK Residences (1,016 sq.ft.)", url: "/kolte-patil-the-reserve-3-bhk" },
      ]}
    />
  );
}
