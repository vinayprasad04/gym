import './globals.css';
import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import { Providers } from './providers';
import { site, socialLinks } from '@/lib/site';

const display = Anton({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

const description = `${site.name} — rated one of the best gyms in ${site.locality} and Budh Vihar, ${site.city}. Bodybuilding, weightlifting and 1-on-1 personal training with certified coaches. Membership ₹${site.monthlyFee}/month, one day free trial. Open Mon–Sat, 5:30 AM – 11 PM.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Best Gym in ${site.locality}, ${site.city}`,
  description,
  keywords: [
    `best gym in krishan vihar`,
    `best gym in krishan vihar and budh vihar`,
    `muscle build unisex gym`,
    `muscle build unisex gym delhi`,
    `muscle build gym`,
    `muscle gym`,
    `gym in krishan vihar`,
    `gym near budh vihar`,
    `unisex gym delhi`,
    `personal trainer krishan vihar`,
    `bodybuilding gym delhi`,
    `weightlifting gym delhi`,
    `gym with free trial delhi`,
  ],
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    title: `${site.name} | Best Gym in ${site.locality}, ${site.city}`,
    description,
    images: [{ url: '/images/hero-deadlift.jpg', width: 1600, height: 1067, alt: `Training at ${site.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Best Gym in ${site.locality}, ${site.city}`,
    description,
    images: ['/images/hero-deadlift.jpg'],
  },
  robots: { index: true, follow: true },
};

// Structured data for Google's local results. Keep the hours and address in
// sync with lib/site.ts when they change.
const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HealthClub',
  '@id': `${site.url}/#gym`,
  name: site.name,
  alternateName: ['Muscle Build Gym', 'Muscle Gym Krishan Vihar'],
  description,
  url: site.url,
  telephone: `+${site.phone}`,
  image: `${site.url}/images/hero-deadlift.jpg`,
  logo: `${site.url}/brand/logo-square-profile.png`,
  priceRange: `₹${site.monthlyFee}/month`,
  foundingDate: '2015-10-10',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'E-2, TN Public School Rd, near Laxmi Dairy, Krishan Vihar',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi',
    postalCode: '110086',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 28.7064581, longitude: 77.0648172 },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '05:30',
      closes: '23:00',
    },
  ],
  sameAs: socialLinks.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
