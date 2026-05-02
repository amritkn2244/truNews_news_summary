// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import NextTopLoader from 'nextjs-toploader';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "truNews | AI-Powered Summaries",
  description: "Your personalized, AI-driven news dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark"> 
      {/* Added "dark" class and changed bg-slate-50 to a deep dark hex to match your Navbar */}
      <body className={`${inter.className} bg-[#0a0a0b] text-slate-200 antialiased selection:bg-blue-500/30`}>
      <NextTopLoader color="#2563eb" showSpinner={false} shadow="0 0 10px #2563eb,0 0 5px #2563eb" />
        
        {/* Navbar stays outside the main container for global persistence */}
        <Navbar />
        
        {/* Changed padding and width to match your Navbar's 1280px (max-w-7xl) constraint.
            Added min-h-screen to ensure the dark background covers the whole page even if news is empty.
        */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
          {children}
        </main>

      </body>
    </html>
  );
}