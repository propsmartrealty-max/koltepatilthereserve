import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pune Real Estate Investment & NRI ROI Hub | Kolte Patil The Reserve",
  description:
    "Explore capital appreciation, rental yield, Pune Ring Road & Metro catalysts, and NRI investment strategies for Kolte Patil The Reserve, Sinhgad Road, Pune.",
  alternates: {
    canonical: "https://koltepatil.digital/investment",
  },
};

export default function InvestmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
