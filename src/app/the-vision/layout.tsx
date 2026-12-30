import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Vision | 21.03-Acre Riverside Sanctuary by Kolte Patil Pune",
  description:
    "Explore the architectural vision behind Kolte Patil The Reserve at Vadgaon Khurd, Sinhgad Road, Pune — 21.03 acres along the Mutha River with NDA hill views.",
  alternates: {
    canonical: "https://koltepatil.digital/the-vision",
  },
};

export default function TheVisionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
