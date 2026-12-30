import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Kolte Patil The Reserve | Sales Office & Site Visit Booking',
  description: 'Official contact and sales experience centre details for Kolte Patil The Reserve on Sinhgad Road, Pune. Connect with our VIP sales concierge or schedule a personalized site tour at Vadgaon Khurd. MahaRERA PM1261012600748.',
  keywords: [
    'Kolte Patil The Reserve Contact Number',
    'The Reserve Sinhgad Road Sales Office',
    'Kolte Patil The Reserve Site Visit',
    'The Reserve Vadgaon Khurd Phone Number'
  ],
  alternates: {
    canonical: 'https://koltepatil.digital/kolte-patil-the-reserve-contact',
    languages: {
      'en-IN': 'https://koltepatil.digital/kolte-patil-the-reserve-contact',
      'x-default': 'https://koltepatil.digital/kolte-patil-the-reserve-contact',
    },
  },
};

export default function KoltePatilContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
    </>
  );
}
