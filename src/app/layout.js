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
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata = {
  title: 'NK Technologies | Websites, Custom ERP, CRM & Software Engineering',
  description:
    'NK Technologies designs and develops custom software, ERP platforms, CRM systems, and high-performance websites engineered around real business operations.',
  icons: {
    icon: '/assets/images/nk-gradient-transparent.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} bg-[#050505] text-[#f5f5f2]`}>
      <body className="min-h-screen bg-[var(--color-ink)] text-[var(--color-paper)] antialiased relative selection:bg-[var(--color-signal)] selection:text-[var(--color-ink)] grain">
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
