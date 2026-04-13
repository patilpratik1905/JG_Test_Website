import type { Metadata } from 'next';
import '@/app/globals.css';
import GlobalHeader from '@/components/layout/GlobalHeader';
import GlobalFooter from '@/components/layout/GlobalFooter';
import FloatingBot from '@/components/ui/JiSHAbot/FloatingBot';

export const metadata: Metadata = {
  title: {
    default: 'Jigisha Group — India\'s Largest Industrial Supermarket',
    template: '%s | Jigisha Group',
  },
  description:
    'Jigisha Group of Companies — 19 subsidiaries, 3 million+ products, 7,500+ approved vendors. Complete industrial supply, railway services, ICBMRO, EPC, and pan-India operations.',
  keywords: [
    'Jigisha Group',
    'Industrial Supermarket',
    'Railway Services',
    'ICBMRO',
    'KAWACH',
    'OHE',
    'RDSO compliant',
    'GeM registered',
    'IREPS',
    'Indian Railways supplier',
    'Industrial supply India',
    'Metro rail services',
    'EPC contractor India',
  ],
  authors: [{ name: 'Jigisha Group of Companies' }],
  creator: 'Jigisha Infotech Pvt Ltd',
  publisher: 'Jigisha Enterprises',
  metadataBase: new URL('https://www.jigisha.co.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.jigisha.co.in',
    siteName: 'Jigisha Group',
    title: 'Jigisha Group — India\'s Largest Industrial Supermarket',
    description:
      '19 Group Companies · 3 Million+ Products · 7,500+ Vendors. Serving Indian Railways, Metro Rail, Defence, PSUs and 15+ industries with Honesty, Pride & Honour.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jigisha Group — The Industrial Universe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jigisha Group — India\'s Largest Industrial Supermarket',
    description:
      '19 Group Companies · 3M+ Products · 7,500+ Vendors. Pan-India Industrial Solutions.',
    creator: '@JigishaGroup',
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        {/* Schema.org: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Jigisha Enterprises',
              alternateName: 'Jigisha Group of Companies',
              url: 'https://www.jigisha.co.in',
              logo: 'https://www.jigisha.co.in/logo.png',
              description:
                'India\'s Largest Industrial Supermarket — 19 Group Companies, 3M+ Products, 7,500+ Vendors',
              foundingDate: '2020',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'F 904, 10th Floor, Rachna Tower, Rachna Nagar',
                addressLocality: 'Bhopal',
                addressRegion: 'Madhya Pradesh',
                postalCode: '462023',
                addressCountry: 'IN',
              },
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+91-8989167888',
                  contactType: 'customer service',
                  availableLanguage: ['Hindi', 'English', 'Gujarati'],
                  hoursAvailable: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: [
                      'Monday', 'Tuesday', 'Wednesday', 'Thursday',
                      'Friday', 'Saturday', 'Sunday',
                    ],
                    opens: '00:00',
                    closes: '23:59',
                  },
                },
              ],
              sameAs: [
                'https://www.linkedin.com/in/jigisha-enterprices-81446b395',
                'https://www.facebook.com/JigishaGroupOfCompanies',
                'https://www.instagram.com/jigisha_industrial_universe',
                'https://www.twitter.com/JigishaGroup',
              ],
            }),
          }}
        />
        {/* Schema.org: Local Business — HQ Bhopal */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Jigisha Enterprises — Group HQ',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'F 904, 10th Floor, Rachna Tower, Rachna Nagar',
                addressLocality: 'Bhopal',
                addressRegion: 'Madhya Pradesh',
                postalCode: '462023',
                addressCountry: 'IN',
              },
              telephone: '+91-755-299-4135',
              email: 'info@jigisha.co.in',
              url: 'https://www.jigisha.co.in',
              openingHours: 'Mo-Su 00:00-23:59',
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <GlobalHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <GlobalFooter />
        <FloatingBot />
      </body>
    </html>
  );
}
