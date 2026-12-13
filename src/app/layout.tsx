import type { Metadata } from 'next';
import { EB_Garamond, Montserrat } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { site } from '@/data/site';
import './globals.css';

const garamond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-garamond',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: false }, // Remove if this becomes the official site
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${garamond.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint so no-JS styles never flash for JS users */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      </head>
      <body>
        <a className="absolute -top-24 left-4 z-20 bg-white px-5 py-3 font-sans text-base font-semibold text-ink focus:top-4" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
