import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Vyana at The Reserve by Kolte Patil | Sinhgad Road, Pune | 2 & 3 BHK',
  description: 'Official Phase 1 Portal: Vyana at The Reserve by Kolte-Patil on Sinhgad Road, Vadgaon Khurd, Pune. Towers T5, T6, T7 featuring 2 & 3 BHK riverside residences (791 & 1,016 sq.ft.), 19,750 sq.ft. clubhouse, and 84-ft resort pool. MahaRERA PM1261012600748.',
  keywords: [
    'Vyana',
    'Vyana Kolte Patil',
    'Vyana at The Reserve',
    'Vyana The Reserve Pune',
    'Vyana Sinhgad Road',
    'Kolte Patil Vyana',
    'Vyana Phase 1',
    'Vyana Towers T5 T6 T7',
    'Kolte Patil The Reserve Vyana',
    'The Reserve Vyana Vadgaon Khurd',
    'MahaRERA PM1261012600748',
    '2 BHK Vyana Sinhgad Road',
    '3 BHK Vyana Sinhgad Road'
  ],
  alternates: {
    canonical: 'https://thereserve.koltepatil.digital/vyana',
    languages: {
      'en-IN': 'https://thereserve.koltepatil.digital/vyana',
      'x-default': 'https://thereserve.koltepatil.digital/vyana',
    },
  },
  openGraph: {
    title: 'Vyana at The Reserve by Kolte Patil | Official Phase 1 Portal',
    description: 'Discover Vyana Phase 1 (Towers T5, T6, T7) at The Reserve by Kolte Patil, Sinhgad Road, Pune. Premium 2 & 3 BHK riverside residences from ₹85 L*. MahaRERA PM1261012600748.',
    url: 'https://thereserve.koltepatil.digital/vyana',
    siteName: 'The Reserve by Kolte Patil',
    images: [
      {
        url: '/images/gallery/vyana-towers.jpg',
        width: 1200,
        height: 630,
        alt: 'Vyana at The Reserve by Kolte Patil, Sinhgad Road, Pune',
      },
    ],
  },
};

export default function VyanaLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ApartmentComplex',
    '@id': 'https://thereserve.koltepatil.digital/vyana#apartmentcomplex',
    'name': 'Vyana at The Reserve by Kolte Patil',
    'alternateName': ['Vyana Phase 1', 'Kolte Patil Vyana', 'Vyana The Reserve Pune'],
    'description': 'Vyana is the flagship Phase 1 residential enclave of The Reserve by Kolte-Patil, comprising Towers T5, T6, and T7 with 2 & 3 BHK luxury riverside residences at Vadgaon Khurd, Sinhgad Road, Pune. MahaRERA PM1261012600748.',
    'url': 'https://thereserve.koltepatil.digital/vyana',
    'image': 'https://thereserve.koltepatil.digital/images/gallery/vyana-towers.jpg',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Survey Nos. 39/41/42/43/44/45/46/59/parts, Vadgaon Khurd, Sinhgad Road',
      'addressLocality': 'Pune',
      'addressRegion': 'Maharashtra',
      'postalCode': '411041',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '18.4622871',
      'longitude': '73.8013712'
    },
    'numberOfAccommodationUnits': 487,
    'numberOfAvailableAccommodationUnits': 487,
    'petsAllowed': 'True',
    'priceRange': '₹ 85 Lakhs - ₹ 1.45 Cr'
  };

  return (
    <>
      <Script
        id="json-ld-vyana"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
