import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mon Portfolio Cozy ☕',
  description: 'Portfolio cozy avec Next.js - Créativité · Passion · Café',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
