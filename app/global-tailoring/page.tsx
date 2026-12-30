import React from 'react';
import type { Metadata } from 'next';
import { GlobalTailoringLandingPage } from '../../src/components/pages/GlobalTailoringLandingPage';

export const metadata: Metadata = {
  title:
    'Global Bespoke Tailoring | Custom Wool Coats, Blazers & Maxi Dresses | Sartor',
  description:
    'Order custom-tailored wool coats, blazers, and maxi dresses made to your exact measurements. 50/50 milestone process with pre-dispatch video verification and express shipping to US, UK, Canada & Australia.',
  alternates: {
    canonical: 'https://sartor.pk/global-tailoring',
  },
  openGraph: {
    title:
      'Global Bespoke Tailoring | Custom Wool Coats, Blazers & Maxi Dresses | Sartor',
    description:
      'Order custom-tailored wool coats, blazers, and maxi dresses made to your exact measurements. 50/50 milestone process with pre-dispatch video verification and express shipping to US, UK, Canada & Australia.',
    url: 'https://sartor.pk/global-tailoring',
    siteName: 'SARTOR Master Atelier Lahore',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://sartor.pk/images/global-double-breasted-wool-coat.jpg',
        width: 960,
        height: 1280,
        alt: 'Bespoke double-breasted wool coat tailored by Sartor atelier',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Global Bespoke Tailoring | Custom Wool Coats, Blazers & Maxi Dresses | Sartor',
    description:
      'Order custom-tailored wool coats, blazers, and maxi dresses made to your exact measurements. 50/50 milestone process with pre-dispatch video verification and express shipping to US, UK, Canada & Australia.',
    images: ['https://sartor.pk/images/global-double-breasted-wool-coat.jpg'],
  },
};

const GLOBAL_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://www.sartor.pk/global-tailoring#breadcrumb',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.sartor.pk/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Global Tailoring',
      item: 'https://www.sartor.pk/global-tailoring',
    },
  ],
};

export default function GlobalTailoringPage() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <script
        id="primary-breadcrumb-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(GLOBAL_BREADCRUMB_SCHEMA),
        }}
      />
      <GlobalTailoringLandingPage />
    </main>
  );
}
