import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';
import { schoolInfo } from '@/data/schoolData';

// Load fonts
const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: `${schoolInfo.name} | ${schoolInfo.location.ward}, ${schoolInfo.location.district}`,
  description: schoolInfo.description.short,
  keywords: [
    'Himal Academy',
    'School in Dang',
    'Tulsipur School',
    'Private School Nepal',
    'Residential School',
    '+2 Science',
    '+2 Management',
    '+2 Law',
    'ECD Dang',
    'Secondary School',
  ],
  authors: [{ name: schoolInfo.name }],
  openGraph: {
    title: schoolInfo.name,
    description: schoolInfo.description.short,
    type: 'website',
    locale: 'en_US',
    siteName: schoolInfo.name,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-[family-name:var(--font-inter)] antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
