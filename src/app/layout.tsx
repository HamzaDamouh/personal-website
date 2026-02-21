import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hamza | Portfolio',
  description: 'Personal Portfolio for Hamza',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased selection:bg-[#00f5ff]/30 selection:text-[#00f5ff]`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
