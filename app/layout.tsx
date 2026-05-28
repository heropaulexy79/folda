import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Shortlet | Premium Apartments in Lagos",
  description: "Experience luxury and comfort in our curated short-term rental apartments across Lekki, Ikoyi, Victoria Island, and Ikeja.",
  keywords: "shortlet, apartments, lagos, rental, luxury, lekki, ikoyi, vi, ikeja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen flex flex-col bg-cream selection:bg-gold/30">
        {children}
      </body>
    </html>
  );
}
