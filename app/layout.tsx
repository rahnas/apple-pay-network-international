import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Mystery Box — $99',
  description: 'One box. Endless possibilities. A curated collection of rare, premium items — unknown until the moment it opens.',
  openGraph: {
    title: 'The Mystery Box — $99',
    description: 'A curated collection of rare, premium items — unknown until the moment it opens.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
