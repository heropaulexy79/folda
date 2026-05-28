import type { Metadata } from "next";
import "./globals.css";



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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col bg-cream selection:bg-gold/30 font-sans">
        {children}
      </body>
    </html>
  );
}
