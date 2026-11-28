import { Montserrat } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://nk-technology.vercel.app'),
  title: {
    default: 'NK Technologies — Software Development & IT Solutions | Nehal Kharadi',
    template: '%s | NK Technologies',
  },
  description:
    'NK Technologies delivers practical, modern digital solutions: custom ERP systems, CRM platforms, website development, Laravel & Next.js engineering led by Founder & Full Stack Developer Nehal Kharadi.',
  keywords: [
    'NK Technologies',
    'Nehal Kharadi',
    'Website Development',
    'Custom ERP Development',
    'CRM Development',
    'Laravel Development',
    'Next.js Development',
    'Mobile App Development',
    'Software Development Company India',
  ],
  authors: [{ name: 'Nehal Kharadi', url: 'https://nk-technology.vercel.app' }],
  creator: 'Nehal Kharadi',
  publisher: 'NK Technologies',
  icons: {
    icon: '/assets/images/nk-gradient-transparent.png',
    apple: '/assets/images/nk-gradient-transparent.png',
  },
  openGraph: {
    title: 'NK Technologies — Software Development & IT Solutions',
    description:
      'Building digital solutions that move businesses forward. Custom ERPs, CRMs, Web Development & Laravel engineering.',
    url: 'https://nk-technology.vercel.app',
    siteName: 'NK Technologies',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} bg-[#050505] text-[#f5f5f2] scroll-smooth`}>
      <body className="min-h-screen bg-[var(--color-ink)] text-[var(--color-paper)] antialiased relative selection:bg-[var(--color-signal)] selection:text-[#050505] grain">
        <Preloader />
        <SmoothScroll>
          <div className="arch-grid" aria-hidden="true" />
          <CustomCursor />
          <Navbar />
          <main id="main" className="relative z-10">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
