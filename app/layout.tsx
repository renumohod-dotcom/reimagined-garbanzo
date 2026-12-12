import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Renu Mohod | Women’s Wear Portfolio',
  description: 'A personal portfolio and curated showcase of women’s clothing by Renu Mohod.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
