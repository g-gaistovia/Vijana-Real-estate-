import type { Metadata } from 'next';
import { Inter, Space_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from './lib/language-context';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Vijana Real Estate | Verified Plots, Farms & Homes in Tanzania',
  description:
    'Vijana Real Estate connects buyers in Tanzania and abroad with verified plots, farms, houses and investment land. Book a site visit and own land with confidence.',
  keywords: [
    'Vijana Real Estate',
    'viwanja Tanzania',
    'plots for sale Dar es Salaam',
    'land for sale Bagamoyo',
    'real estate Tanzania',
    'site visit Tanzania land',
  ],
  openGraph: {
    title: 'Vijana Real Estate | Own Land With Confidence',
    description:
      'Verified plots, farms, houses and investment properties across Tanzania. Book a free site visit today.',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}>
      <body>
        <LanguageProvider>
          {children}
          <WhatsAppFloatingButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
