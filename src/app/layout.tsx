import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

// Font Configuration
// Inter - Interface font (loaded via Vercel font optimization)
const geistSans = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

// Playfair Display - Editorial serif for display text (available on Google Fonts)
const perfectlyNineties = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-perfectly-nineties',
  display: 'swap',
  weight: '400',
});

export const metadata: Metadata = {
  title: {
    default: 'Digital Content Vault',
    template: '%s | Digital Content Vault',
  },
  description: 'QR-enabled digital publishing platform. Connect physical publications to digital content.',
  keywords: ['digital publishing', 'QR codes', 'content vault', 'publisher tools'],
  authors: [{ name: 'Digital Content Vault' }],
  creator: 'Digital Content Vault',
  publisher: 'Digital Content Vault',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://app.digitalcontentvault.com',
    siteName: 'Digital Content Vault',
    title: 'Digital Content Vault',
    description: 'QR-enabled digital publishing platform',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Digital Content Vault',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Content Vault',
    description: 'QR-enabled digital publishing platform',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" class={`${geistSans.variable} ${perfectlyNineties.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-canvas font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}