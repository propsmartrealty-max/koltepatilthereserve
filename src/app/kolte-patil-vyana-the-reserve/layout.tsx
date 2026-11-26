import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kolte Patil Vyana The Reserve Sinhgad Road Pune | 2 & 3 BHK',
  description: 'Kolte Patil Vyana at The Reserve on Sinhgad Road, Pune. Towers T5, T6, T7 offering 2 & 3 BHK riverside homes (791 & 1,016 sq.ft.). MahaRERA PM1261012600748.',
  keywords: [
    'Kolte Patil Vyana',
    'Vyana The Reserve',
    'Kolte Patil Vyana Sinhgad Road',
    'Vyana Pune',
    'Vyana Phase 1',
    'MahaRERA PM1261012600748'
  ],
  alternates: {
    canonical: 'https://thereserve.koltepatil.digital/kolte-patil-vyana-the-reserve',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
