import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { MeasurementStickyTrigger } from '../components/MeasurementStickyTrigger';
import { AnalyticsScripts } from '../components/Analytics';
import { SITE_CONFIG } from '../src/config/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-jakarta',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0c0a09' },
    { media: '(prefers-color-scheme: light)', color: '#0c0a09' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-visual',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://sartor.pk'),
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SARTOR Atelier',
  },
  title: {
    default: "Pakistani Bespoke Tailor Lahore & Bridal Couture | SARTOR",
    template: "%s",
  },
  description: "Master bespoke Pakistani tailor in Model Town, Lahore. Custom Zardozi bridal lehengas, sarees, suits & sherwanis. 28-pt sizing & 3–5 day DHL Express.",
  applicationName: "SARTOR Bespoke Atelier",
  authors: [{ name: "Abdul Ghaffar, Master Tailor" }],
  generator: "Next.js",
  keywords: [
    "pakistani tailor",
    "bespoke tailors lahore",
    "tailor model town",
    "lehenga tailoring near me",
    "saree tailor near me",
    "custom bridal lehenga",
    "zardozi hand embroidery",
    "diaspora pakistani tailoring",
    "pakistani couture uk usa",
  ],
  creator: "SARTOR Bespoke Atelier",
  publisher: "SARTOR",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: 'https://sartor.pk/',
    types: {
      'application/rss+xml': [
        {
          url: 'https://sartor.pk/rss.xml',
          title: 'SARTOR Lahore Atelier & Fashion-Tech Journal',
        },
      ],
    },
  },
  openGraph: {
    title: "Pakistani Bespoke Tailor Lahore & Bridal Couture | SARTOR",
    description: "Master bespoke Pakistani tailor in Model Town, Lahore. Custom Zardozi bridal lehengas, sarees, suits & sherwanis. 28-pt sizing & 3–5 day DHL Express.",
    url: 'https://sartor.pk/',
    siteName: 'SARTOR Bespoke Atelier Lahore',
    locale: 'en_PK',
    type: 'website',
    images: [
      {
        url: 'https://sartor.pk/images/how-to-choose-a-good-tailor-in-lahore.jpg',
        width: 1200,
        height: 630,
        alt: "SARTOR Bespoke Women's Tailoring Atelier Lahore",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Pakistani Bespoke Tailor Lahore & Bridal Couture | SARTOR",
    description: "Master bespoke Pakistani tailor in Model Town, Lahore. Custom Zardozi bridal lehengas, sarees, suits & sherwanis. 28-pt sizing & 3–5 day DHL Express.",
    images: ['https://sartor.pk/images/how-to-choose-a-good-tailor-in-lahore.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ClothingStore'],
  name: 'SARTOR Bespoke Tailoring Atelier',
  image: 'https://sartor.pk/images/how-to-choose-a-good-tailor-in-lahore.jpg',
  '@id': 'https://sartor.pk/#localbusiness',
  url: 'https://sartor.pk/',
  telephone: `+${SITE_CONFIG.whatsapp.number}`,
  email: 'contact@sartor.pk',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop F-9, Moon Tower, Block 30-M, International Market, Model Town',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54700',
    addressCountry: 'PK',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 31.4828,
    longitude: 74.3184,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '11:00',
      closes: '20:00',
    },
  ],
  areaServed: [
    { '@type': 'Country', name: 'Pakistan' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  sameAs: [
    'https://maps.app.goo.gl/7JKsRY1k9Aw4MJC68',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <meta name="p:domain_verify" content="67ba7153f1a778a68c7c7f201463be6a"/>
        <style dangerouslySetInnerHTML={{ __html: `
          body { background-color: #0c0a09; color: #f5f5f4; margin: 0; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
          h1, .fallback-georgia { font-family: Georgia, Cambria, 'Times New Roman', Times, serif; font-display: swap; }
        `}} />
        {/* Google Fonts Preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Resource Hints: Preconnect to Critical Origins to Shave Mobile Handshake Latency */}
        <link rel="preconnect" href="https://sartor.pk" />
        <link rel="dns-prefetch" href="https://sartor.pk" />
        
        {/* Supabase API & CDN Storage Origin */}
        <link rel="preconnect" href="https://yrbsfbkjokmsdfppukeh.supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://yrbsfbkjokmsdfppukeh.supabase.co" />

        {/* Vercel Speed Insights & Analytics */}
        <link rel="preconnect" href="https://vitals.vercel-insights.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://vitals.vercel-insights.com" />

        {/* Google Tag Manager & Google Analytics */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className={`${cormorant.variable} ${jakarta.variable} bg-stone-950 text-stone-100 font-sans antialiased selection:bg-amber-800 selection:text-white min-h-screen flex flex-col`}>
        {children}
        <MeasurementStickyTrigger />
        <Analytics />
        <SpeedInsights />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
