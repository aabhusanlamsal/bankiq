import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BankIQ — AI Data Analyst Platform',
  description:
    'Production-grade AI-powered banking data analysis platform. Convert natural language queries into safe, optimized SQL and visualize results in real time.',
  keywords: ['banking', 'SQL', 'AI analyst', 'data visualization', 'Power BI'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

