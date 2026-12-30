import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Club | 19,750 Sq.Ft. Clubhouse & Resort Amenities | The Reserve Pune",
  description:
    "Discover The Club at The Reserve by Kolte-Patil, Sinhgad Road, Pune: 19,750 sq.ft. clubhouse, 84x27 ft. resort swimming pool, pickleball court & wellness spaces.",
  alternates: {
    canonical: "https://koltepatil.digital/the-club",
  },
};

export default function TheClubLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
