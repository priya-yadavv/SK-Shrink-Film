import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader, SiteFooter, WhatsAppFloat } from './site';
import Schema from './schema';

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: { default: 'SK Heat Shrink Sleeves | PVC Heat-Shrink Sleeves in Haryana', template: '%s | SK Heat Shrink Sleeves' },
  description: 'SK Heat Shrink Sleeves manufactures plain PVC heat-shrink sleeves for packaging requirements across Bahadurgarh, Haryana, Delhi NCR and nearby industrial areas.',
  openGraph: { type: 'website', siteName: 'SK Heat Shrink Sleeves', title: 'SK Heat Shrink Sleeves | PVC Heat-Shrink Sleeves', description: 'Plain PVC heat-shrink sleeves for packaging businesses in Haryana and Delhi NCR.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Schema/><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /><WhatsAppFloat /></body></html>;
}
