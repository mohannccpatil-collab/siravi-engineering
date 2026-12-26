import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Siravi Engineering | Stainless Steel Kitchens & Wardrobes',
  description: 'Siravi Engineering designs, supplies and installs premium stainless steel kitchens and wardrobe solutions for homes in Bengaluru.',
  icons: { icon: '/siravi-mark.svg' },
  openGraph: { title: 'Siravi Engineering | Precision in Steel', description: 'Stainless steel kitchens and wardrobe systems, designed, supplied and installed in Bengaluru.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
