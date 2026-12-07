import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.usaspending.us'),
  title: "USA Spending — See Where America's Money Goes",
  description:
    'Explore U.S. federal government spending with interactive charts, live counters, state maps, agency outlays, and top contractor analytics.',
  keywords: [
    'USA spending',
    'us government spending',
    'federal spending clock',
    'where does my tax money go',
    'defense spending',
    'medicare budget',
    'top defense contractors',
    'state federal funding',
  ],
  authors: [{ name: 'USA Spending Data Project' }],
  alternates: {
    canonical: 'https://www.usaspending.us',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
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
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  verification: {
    google: 'BjEe0IX0Cm89CYnoYPpnL1BzBcjm_Ylp1WGNL5SWLxQ',
    yandex: 'c10c080b970b1180',
    other: {
      'msvalidate.01': '2A730A2FAF8DA672C0BDBCC548BEB4FA',
    },
  },
  openGraph: {
    title: "USA Spending — See Where America's Money Goes",
    description:
      'Explore U.S. federal government spending with interactive charts, live counters, state maps, agency outlays, and top contractor analytics.',
    type: 'website',
    url: 'https://www.usaspending.us',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* All ad units removed 2026-12-07 at the owner's request
            (AdSense review preparation): AdUnit slots, Bauval unit and the
            ADS_ENABLED switch are gone. ads.txt carries pub-1947021380591070.
            google-adsense-account meta added 2026-12-07 with
            ca-pub-9602707669345879, AdSense script added same evening with
            ca-pub-2792598457581530 — NOTE: three different pub IDs are now
            on the site (ads.txt, meta, script); all three must be the same
            account for AdSense. Align once the owner confirms which one
            is live. */}
        <meta name="google-adsense-account" content="ca-pub-9602707669345879" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2792598457581530" crossOrigin="anonymous"></script>
        <meta name="google-site-verification" content="BjEe0IX0Cm89CYnoYPpnL1BzBcjm_Ylp1WGNL5SWLxQ" />
        <meta name="msvalidate.01" content="2A730A2FAF8DA672C0BDBCC548BEB4FA" />
        <meta name="yandex-verification" content="c10c080b970b1180" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-radial-gradient min-h-screen flex flex-col antialiased selection:bg-blue-500 selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZQ3G5KRTP2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-ZQ3G5KRTP2');
          `}
        </Script>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
