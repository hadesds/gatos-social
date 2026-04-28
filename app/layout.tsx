import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CatGram // @whiskers_99',
  description: 'retro cat social network',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}